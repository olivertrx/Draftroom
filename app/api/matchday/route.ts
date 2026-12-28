import {matchClock,readMatchday,type Matchday} from '../../../lib/matchday.ts'
import {eventLive} from '../../../lib/event-live.ts'
export const dynamic='force-dynamic'
const cache=new Map<number,{until:number,body:Matchday}>()
const headers={'Cache-Control':'private, no-store'}

async function clocks(date:string):Promise<any[]>{
 try{
  const r=await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates='+date,{
   headers:{Accept:'application/json'},signal:AbortSignal.timeout(6000)
  })
  if(!r.ok)return []
  const board=await r.json() as {events?:any[]}
  return Array.isArray(board?.events)?board.events:[]
 }catch{return []}
}
export async function GET(request:Request){
 const round=Number(new URL(request.url).searchParams.get('r'))
 if(!Number.isInteger(round)||round<1||round>38)return Response.json({error:'Ugyldig runde'},{status:400,headers})
 const saved=cache.get(round)
 if(saved&&saved.until>Date.now())return Response.json(saved.body,{headers})
 try{
  const {raw,at}=await eventLive(round)
  const body=readMatchday(round,raw,at)
  const playing=body.matches.filter(m=>m.phase==='live'&&m.date)
  const dates=new Set(playing.map(m=>new Date(m.date!).toISOString().slice(0,10).replaceAll('-','')))
  const events=(await Promise.all([...dates].slice(0,2).map(clocks))).flat()
  for(const m of playing)m.clock=matchClock(m,events)??m.clock
  cache.set(round,{body,until:at+12000})
  return Response.json(body,{headers})
 }catch{return Response.json({error:'Kampdata mangler'},{status:503,headers})}
}
