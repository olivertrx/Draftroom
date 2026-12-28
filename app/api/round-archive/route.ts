import {liveStats} from '../../../lib/event-live.ts'
import {env} from 'cloudflare:workers'
import {fetchDraft} from '../../../lib/fetch-data'
import {entryID,configured} from '../../../lib/league'
import {makeRoundArchive,type RoundArchive} from '../../../lib/round-archive'
import type {RoundForecast} from '../../../lib/score-review'
export const dynamic='force-dynamic'
const cache=new Map<number,{until:number,body:RoundArchive}>()
const headers={'Cache-Control':'private, no-store'}
export async function GET(request:Request){
 if(!configured)return Response.json({error:"Konfigurer Draft-ID"}, {status:503,headers});
 const query=new URL(request.url).searchParams.get('r')
 const r=Number(query)
 if(!query||!Number.isInteger(r)||r<1||r>38)return Response.json({error:'Ugyldig runde'},{status:400,headers})
 const saved=cache.get(r)
 if(saved&&saved.until>Date.now())return Response.json(saved.body,{headers})
 const draft=await fetchDraft('bootstrap-static')
 const event=draft?.events?.data?.find((w:any)=>w.id===r)
 if(!event||!Number.isFinite(Date.parse(event.deadline_time)))return Response.json({error:'Runden kunne ikke hentes'},{status:503,headers})
 if(Date.parse(event.deadline_time)>Date.now())return Response.json({error:'Laguttaket er ikke publisert ennå'},{status:404,headers})
 const [picks,live,history,stored]=await Promise.all([
  fetchDraft('entry/'+entryID+'/event/'+r),liveStats(r),event.finished===true?fetchDraft('entry/'+entryID+'/history'):Promise.resolve(null),
  env.DB.prepare('SELECT round,deadline,captured,ratings FROM round_forecasts WHERE round=?').bind(r).first<Omit<RoundForecast,'ratings'>&{ratings:string}>().catch(()=>null)
 ])
 let forecast:RoundForecast|null=null
 if(stored)try{forecast={...stored,ratings:JSON.parse(stored.ratings)}}catch{}
 const body=makeRoundArchive({id:r,deadline:event.deadline_time,waiver:event.waivers_time,finished:event.finished===true},picks,live,history,entryID,forecast)
 if(!body.lineup.length&&body.report.actual===null)return Response.json({error:'FPL kunne ikke bekrefte lag eller poeng'},{status:503,headers})
 cache.set(r,{until:Date.now()+(body.report.final&&body.lineup.length===15&&body.lineup.every(p=>p.points!==null)?3600_000:60_000),body})
 return Response.json(body,{headers})
}
