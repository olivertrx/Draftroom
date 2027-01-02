'use client'
import {apiFetch,assetUrl,pagesBootstrap} from '../lib/client-api'
import type {RoundArchive} from '../lib/round-archive'
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {Timer} from 'lucide-react'
import {countdown,primaryMatch,playerForecastComparison,type Matchday,type MatchFrame} from '../lib/matchday'
import type {Team} from '../lib/football'

type RoundData=RoundArchive & {day:Matchday,clubs?:Record<number,number>,stale?:boolean}
export function useMatchday(round:number,final:boolean,refresh:number){
 const [result,setResult]=useState<RoundData|null>(null)
 const [failed,setFailed]=useState(0)
 useEffect(()=>{
  if(!round)return
  let stopped=false,loading=false,timer=0
  const abort=new AbortController()
  async function load(){
   if(stopped||loading||document.hidden)return
   clearTimeout(timer)
   loading=true
   const began=Date.now()
   let delay=30000
   try{
    const opts={cache:'no-store' as const,signal:AbortSignal.any([abort.signal,AbortSignal.timeout(16000)])}
    // Pages packages both halves together. The server edition has a separate
    // live clock endpoint. Commit either pair in a single state update.
    const [r,live]=await Promise.all([
     apiFetch('/api/round-archive?r='+round,opts),
     pagesBootstrap()?null:apiFetch('/api/matchday?r='+round,opts)
    ])
    if(!r.ok)throw Error()
    const row=await r.json() as RoundData
    const day=live?.ok?await live.json() as Matchday:row.day
    if(row.round!==round||row.report?.round!==round||!Array.isArray(row.lineup)||
      row.lineup.length!==15||row.lineup.some((p,i)=>p.position!==i+1)||
      day?.round!==round||!day.matches?.length||!Number.isFinite(day.fetched))throw Error()
    if(stopped)return
    setResult(previous=>previous?.round===round&&previous.day.fetched>day.fetched?previous:{...row,day})
    setFailed(row.stale?round:0)
    if(row.report.final&&day.matches.every(m=>m.phase==='done'||m.phase==='postponed'))return
    if(day.matches.some(m=>m.phase==='live'))delay=Math.max(1000,30000-(Date.now()-began))
    else{
     const next=day.matches.filter(m=>m.phase==='scheduled'&&m.date).map(m=>Date.parse(m.date!)-Date.now())
     delay=next.length?Math.min(300000,Math.max(15000,Math.min(...next))):120000
    }
   }catch{if(!stopped)setFailed(round)}
   finally{loading=false}
   if(!stopped)timer=window.setTimeout(load,delay)
  }
  function resume(){if(!document.hidden)void load()}
  document.addEventListener('visibilitychange',resume)
  window.addEventListener('online',resume)
  void load()
  return ()=>{
   stopped=true;abort.abort();clearTimeout(timer)
   document.removeEventListener('visibilitychange',resume)
   window.removeEventListener('online',resume)
  }
 },[round,final,refresh])
 const archive=result?.round===round?result:null
 return {archive,day:archive?.day??null,failed:round>0&&failed===round}
}

// A single clock updates just the small time labels, never the planner or its forecasts.
const Clock=createContext(0)
export function PitchTime({initial,children}:{initial:number,children:ReactNode}){
 const [now,setNow]=useState(initial)
 useEffect(()=>{
  let timer=0
  function tick(){
   clearTimeout(timer)
   if(document.hidden)return
   const stamp=Date.now()
   setNow(stamp)
   timer=window.setTimeout(tick,1000-stamp%1000)
  }
  tick()
  document.addEventListener('visibilitychange',tick)
  return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',tick)}
 },[])
 return <Clock.Provider value={now}>{children}</Clock.Provider>
}
function Until({match}:{match:Pick<MatchFrame,'phase'|'date'>}){
 const now=useContext(Clock)
 const text=match.phase==='postponed'?'Utsatt':countdown(match.date,now)
 const running=match.phase==='scheduled'&&match.date&&Date.parse(match.date)>now
 return <span className="kickoffTimer">{running&&<Timer size={13} aria-hidden="true"/>}{text}</span>
}
const timeFmt=new Intl.DateTimeFormat('nb-NO',{timeZone:'Europe/Oslo',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
const kickoff=(m:Pick<MatchFrame,'date'>)=>m.date&&Number.isFinite(Date.parse(m.date))?timeFmt.format(new Date(m.date)):'Tid ikke satt'
const playing=(m:MatchFrame)=>m.phase==='done'||m.phase==='live'
const score=(m:MatchFrame)=>m.homeScore!==null&&m.awayScore!==null?m.homeScore+'–'+m.awayScore:'–'
const time=(m:MatchFrame,stale:boolean)=>m.phase==='done'?'Slutt':stale?'Sist':m.clock??'Live'
const crest=(t:Team)=><img alt={t.short} width={16} height={16} src={assetUrl('/badges/'+t.code+'.png')}/>
type Props={matches:MatchFrame[],id:number,teams:Record<number,Team>,stale:boolean}
export function matchText({matches,id,teams,stale}:Props){
 return matches.map(m=>{
  const home=teams[m.home].name,away=teams[m.away].name
  if(!playing(m))return home+' mot '+away+', '+(m.phase==='postponed'?'utsatt':kickoff(m))
  return home+' '+score(m)+' '+away+', '+time(m,stale)+', '+(m.players[id]?m.players[id].points+' poeng':'poeng mangler')
 }).join(' · ')
}
export function PitchMatch({matches,id,teams,stale,club,partial,expected,week,forecastStale=false,locked=false,roundActual}:Props&{club:number,partial:boolean,expected?:number,week:number,forecastStale?:boolean,locked?:boolean,roundActual?:number}){
 const m=primaryMatch(matches)
 if(!m)return <span className="noMatch">{partial?'Ukjent':'Kampfri'}</span>
 const home=teams[m.home],away=teams[m.away]
 if(!playing(m))return <span className="matchUpcoming">
  <span>{m.home===club?away.short+' (H)':home.short+' (B)'}{matches.length>1?' +':''}</span>
  <span className="kickoffForecast"><Until match={m}/>{expected!==undefined&&Number.isFinite(expected)&&m.phase==='scheduled'&&<b className="pitchForecast" title={'Forventede poeng i runde '+week+(forecastStale?' (lagrede data)':'')} aria-label={'Forventede poeng i runde '+week+': '+expected.toFixed(1).replace('.',',')+(forecastStale?' (lagrede data)':'')}>FP{forecastStale?'*':''} {expected.toFixed(1).replace('.',',')}</b>}</span>
 </span>
 const delta=locked?playerForecastComparison(matches,roundActual,expected):null
 const compare=locked&&m.phase==='done'&&typeof expected==='number'&&Number.isFinite(expected)&&delta!==null
 const formatted=(n:number)=>n.toFixed(1).replace('.',',')
 const signed=(n:number)=>(n>0?'+':n<0?'−':'')+formatted(Math.abs(n))
 return <span className={'pitchResult'+(m.phase==='live'&&!stale?' isLive':'')}>
  <span className="scoreRow">{crest(home)}<b>{score(m)}</b>{crest(away)}</span>
  <span className={'pointsRow'+(m.clock?.includes('+')?' addedTime':'')+(compare?' withForecast':'')}><span>{time(m,stale)}</span><b>{matches.length>1&&compare?roundActual:m.players[id]?.points??'–'} p{matches.length>1&&compare?' R'+week:''}</b>{compare&&<span className="lockedForecast" title={'FP lagret før fristen: '+formatted(expected!)+' · Avvik '+signed(delta!)+' p.'}><span className="forecastValue">FP {formatted(expected!)}</span><span className={'forecastDelta '+(delta!>0?'above':delta!<0?'below':'even')} aria-label={'Avvik '+signed(delta!)+' poeng'}>{signed(delta!)}</span></span>}</span>
 </span>
}
export function MatchDetails({matches,id,teams,stale,week}:Props&{week:number}){
 return <section className="matchDetails" aria-label={'Kamper i runde '+week}>
  {!matches.length&&<small>Ingen kamp registrert i runde {week}.</small>}
  {matches.map(m=>{
   const perf=m.players[id],home=teams[m.home],away=teams[m.away]
   return <div className="matchDetail" key={m.id}>
    <div><small>R{week} · {playing(m)?(m.phase==='done'?'Slutt':stale?'Sist hentet':m.clock?'Live · '+m.clock:'Live'):m.phase==='postponed'?'Utsatt':kickoff(m)}</small>
     <div className="matchSides" title={home.name+' mot '+away.name}>{crest(home)} {home.short} <b>{playing(m)?score(m):'–'}</b> {away.short} {crest(away)}</div>
    </div>
    {playing(m)?<div className="matchReturn"><b>{perf?.points??'–'} poeng</b><small>{perf?.minutes!=null?perf.minutes+' min spilt':'Spilletid ukjent'}</small></div>:<Until match={m}/>}
   </div>
  })}
 </section>
}
