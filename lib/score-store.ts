import {liveStats} from './event-live.ts'
import {env} from 'cloudflare:workers'
import {fetchDraft, type LiveData} from './fetch-data.ts'
import {snapshotRatings,scoreReview,type RoundForecast} from './score-review.ts'
import {entryID,configured} from './league.ts'

export async function refreshScoreReview(data:LiveData,now=Date.now()){
 if(!configured)return {result:null,prepared:null};
 const next=data.weeks.find(w=>Date.parse(w.deadline)>now)
 const forecast=next&&snapshotRatings(data,next,now)
 // Always finish the durable write before reporting a prepared round.
 let prepared:null|{round:number,captured:string}=null
 if(forecast){
  await env.DB.prepare('INSERT INTO round_forecasts(round,deadline,captured,ratings) VALUES(?,?,?,?) ON CONFLICT(round) DO UPDATE SET deadline=excluded.deadline,captured=excluded.captured,ratings=excluded.ratings WHERE round_forecasts.captured<excluded.captured')
    .bind(forecast.round,forecast.deadline,forecast.captured,JSON.stringify(forecast.ratings)).run()
  const saved=await env.DB.prepare('SELECT round,captured FROM round_forecasts WHERE round=?').bind(forecast.round).first<{round:number,captured:string}>()
  prepared=saved??null
 }
 const recent=data.weeks.filter(w=>Date.parse(w.deadline)<=now).slice(-1)[0]
 if(!recent)return {result:null,prepared}
 const query=env.DB.prepare('SELECT round,deadline,captured,ratings FROM round_forecasts WHERE round=?').bind(recent.id).first<{round:number,deadline:string,captured:string,ratings:string}>()
 const [stored,selection,live,history]=await Promise.all([
  query,fetchDraft('entry/'+entryID+'/event/'+recent.id),recent.finished?Promise.resolve(null):liveStats(recent.id),
  recent.finished?fetchDraft('entry/'+entryID+'/history'):Promise.resolve(null)
 ])
 const record:RoundForecast|null=stored?{...stored,ratings:JSON.parse(stored.ratings)}:null
 return {result:scoreReview(recent,selection,live,history,record,entryID),prepared}
}
