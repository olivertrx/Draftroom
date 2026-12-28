import {env} from 'cloudflare:workers'
import {fetchDraft} from '../../../lib/fetch-data'
import {entryID,configured} from '../../../lib/league'
import {scoreReview,type ScoreReview,type RoundForecast} from '../../../lib/score-review'
import {scoreAccuracy} from '../../../lib/draft-tools'
export const dynamic='force-dynamic'
let cached:{at:number,body:Awaited<ReturnType<typeof load>>}|undefined

async function load(){
 const [draft,history,stored]=await Promise.all([
  fetchDraft('bootstrap-static'),fetchDraft('entry/'+entryID+'/history'),
  env.DB.prepare('SELECT round, deadline, captured, ratings FROM round_forecasts WHERE deadline <= ? ORDER BY round DESC LIMIT 9')
   .bind(new Date().toISOString()).all<Omit<RoundForecast,'ratings'>&{ratings:string}>()
 ])
 if(!Array.isArray(draft?.events?.data)||!Array.isArray(history?.history))throw Error('FPL-data mangler')
 const finished=stored.results.flatMap(row=>{
  const official=draft.events.data.find((w:any)=>w.id===row.round&&w.finished===true)
  if(!official||Date.parse(row.deadline)!==Date.parse(official.deadline_time)||!(Date.parse(row.captured)<Date.parse(official.deadline_time)))return []
  if(!history.history.some((h:any)=>h.entry===entryID&&h.event===row.round&&Number.isInteger(h.points)))return []
  try{return [{...row,ratings:JSON.parse(row.ratings)} as RoundForecast]}catch{return []}
 }).slice(0,8)
 const reviews:ScoreReview[]=await Promise.all(finished.map(async row=>scoreReview(
  {id:row.round,deadline:row.deadline,waiver:'',finished:true},
  await fetchDraft('entry/'+entryID+'/event/'+row.round),null,history,row,entryID
 )))
 const stats=scoreAccuracy(reviews)
 return {...stats,missing:finished.length-stats.rows.length}
}

export async function GET(){
 if(!configured)return Response.json({error:"Konfigurer Draft-ID"}, {status:503});
 const headers={'Cache-Control':'private, no-store'}
 try{
  if(!cached||Date.now()-cached.at>5*60_000)cached={at:Date.now(),body:await load()}
  return Response.json(cached.body,{headers})
 }catch{return Response.json({error:'Kunne ikke hente prognosetreff akkurat nå.'},{status:503,headers})}
}
