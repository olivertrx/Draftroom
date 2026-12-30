import {eventLive} from '../lib/event-live.ts'
import {readMatchday} from '../lib/matchday.ts'
import {packRound,validRound,matchClubs} from '../lib/pages-rounds.ts'
import {snapshotRatings} from '../lib/score-review.ts'
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
const entryID=208937,leagueID=40270
process.env.NEXT_PUBLIC_DRAFT_ENTRY_ID=String(entryID)
process.env.NEXT_PUBLIC_DRAFT_LEAGUE_ID=String(leagueID)
const {fetchData,fetchDraft}=await import('../lib/fetch-data.ts')
mkdirSync('pages-feed',{recursive:true})
const file=name=>'pages-feed/'+name+'.json'
const read=(name,fallback)=>existsSync(file(name))?JSON.parse(readFileSync(file(name),'utf8')):fallback
const write=(name,data)=>writeFileSync(file(name),JSON.stringify(data))
const previous=read('data',JSON.parse(readFileSync('lib/snapshot.json','utf8')))
const data=await fetchData(previous)
if(data.partial||!data.players?.length||data.weeks?.length!==38||data.league?.id!==leagueID||data.league.squad?.length!==15||!data.league.sides.some(s=>s.id===entryID&&s.name==='Selvmaal'))throw Error('FPL data not verified; keep previous snapshot.')
const league=data.league
delete data.league
delete data.roundReview
delete data.prepared
const now=Date.now()
const season=data.weeks[0].deadline.slice(0,4)
const archive=read('rounds',{entryID,season,rounds:{}})
if(archive.entryID!==entryID||archive.season!==season)throw Error('Wrong team or season')
const forecasts=read('forecasts',{})
const closed=data.weeks.filter(w=>Date.parse(w.deadline)<=now)
const next=data.weeks.find(w=>Date.parse(w.deadline)>now)
const forecast=next&&snapshotRatings(data,next,now)
if(forecast)forecasts[next.id]=forecast

// Fetch missed rounds as well as the one in progress. Settle the final XI
// (including automatic substitutes) even after the next deadline passes.
const pending=closed.filter(w=>!w.finished||!validRound(archive.rounds[w.id],w,data)||!archive.rounds[w.id].report.final)
const history=pending.some(w=>w.finished)?await fetchDraft('entry/'+entryID+'/history'):null
for(const week of pending.reverse()){
 const round=week.id
 try{
  const [selection,{raw,at}]=await Promise.all([fetchDraft('entry/'+entryID+'/event/'+round),eventLive(round)])
  const packed=packRound(data,week,entryID,selection,raw,history,forecasts[round]??null,at)
  const record=await matchClubs(packed,id=>fetchDraft('element-summary/'+id))
  const last=archive.rounds[round]
  if(last&&(last.day.fetched>at||last.report.final&&!record.report.final))continue
  archive.rounds[round]=record
  if(round===closed.at(-1)?.id)write('matchday-'+round,readMatchday(round,raw,at))
 }catch(error){console.warn('Keeping previous round',round,error.message)}
}
if(next){
 try{
  const {raw,at}=await eventLive(next.id)
  write('matchday-'+next.id,readMatchday(next.id,raw,at))
 }catch(error){console.warn('Upcoming fixtures unavailable',next.id,error.message)}
}
for(const w of closed)if(archive.rounds[w.id]?.report.final)delete forecasts[w.id]
write('default-lag',{league,entryID,asOf:league.asOf})
write('data',data)
write('forecasts',forecasts)
write('rounds',archive)
