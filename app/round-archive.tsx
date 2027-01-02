'use client'
import type {ReactNode} from 'react'
import {Info,ShieldCheck,ChevronRight} from 'lucide-react'
import {assetUrl} from '../lib/client-api'
import {matchdayReview,playerMatches,type Matchday} from '../lib/matchday'
import {validate,type Player,type Team} from '../lib/football'
import {entryID} from '../lib/league'
import type {RoundArchive as Archived} from '../lib/round-archive'

type Props={
 week:number,name:string,pool:Record<number,Player>,teams:Record<number,Team>,
 result:Archived & {day:Matchday}|null,stale:boolean,retry:()=>void,
 view:'pitch'|'list'|'fixtures',controls:ReactNode,pick:(id:number)=>void,
 renderPitch:(ids:number[])=>ReactNode,profile:ReactNode
}
const time=(s:string|number)=>new Date(s).toLocaleTimeString('nb-NO',{timeZone:'Europe/Oslo',hour:'2-digit',minute:'2-digit'})
const date=(s:string|number)=>new Date(s).toLocaleDateString('nb-NO',{timeZone:'Europe/Oslo',day:'numeric',month:'short'})
const number=(n:number)=>n.toFixed(1).replace('.',',')
function Schedule({day,teams,stale}:{day:Matchday,teams:Record<number,Team>,stale:boolean}){
 const badge=(club:Team)=><img src={assetUrl('/badges/'+club.code+'.png')} alt="" width={21} height={21}/>
 return <div className="roundGames" aria-label={'Kamper i runde '+day.round}>
  {day.matches.slice().sort((a,b)=>(Date.parse(a.date??'')||Infinity)-(Date.parse(b.date??'')||Infinity)).map(m=>{
   const home=teams[m.home],away=teams[m.away],live=m.phase==='live'
   const score=m.homeScore!==null&&m.awayScore!==null?m.homeScore+'–'+m.awayScore:'–'
   return <div className="roundGame" key={m.id}>
    <span title={home.name}>{home.short}{badge(home)}</span>
    <div><strong>{m.phase==='scheduled'&&m.date?time(m.date):score}</strong>
    <small className={live&&!stale?'positive':''}>{live?(stale?'Sist hentet':m.clock??'Live'):m.phase==='done'?'Slutt':m.phase==='postponed'?'Utsatt':m.date?date(m.date):'Ikke satt'}</small></div>
    <span title={away.name}>{badge(away)}{away.short}</span>
   </div>
  })}
 </div>
}

export function RoundArchive({week,name,pool,teams,result,stale,retry,view,controls,pick,renderPitch,profile}:Props){
 const ids=result?.lineup.map(p=>p.id)??[]
 const link=<a className="archiveLink" href={'https://draft.premierleague.com/en/entry/'+entryID+'/event/'+week} target="_blank" rel="noreferrer">Se runde {week} i FPL Draft</a>
 if(!result||result.round!==week||result.day.round!==week||result.report.round!==week||!validate(ids,pool)){
  return <section className="card archiveMsg" role="status">
   {stale||result?<><p>Vi venter på et bekreftet laguttak for runde {week}. Sjekker igjen automatisk.</p>
    <button className="textButton" onClick={retry}>Prøv igjen</button> {link}</>:<>Henter {name} for runde {week} …</>}
  </section>
 }
 const {day,lineup}=result
 const {actual,final,forecast,captured}=matchdayReview(result.report,ids,day)
 const lockedForecast=forecast!==null&&!result.report.replayed&&captured?forecast:null
 const games=<Schedule day={day} teams={teams} stale={stale}/>
 const list=<div className="roundList">
  {[{name:'Startellever',rows:lineup.slice(0,11)},{name:'Benk',rows:lineup.slice(11)}].map(group=>
   <section key={group.name}><h3><span>{group.name}</span><small>Min.</small><small>Poeng</small></h3>
    {group.rows.map(p=>{
     const player=pool[p.id]
     const matches=playerMatches(day.matches,player)
     const played=matches.filter(m=>m.phase==='done'||m.phase==='live')
     const minutes=played.map(m=>m.players[p.id]?.minutes)
     return <button key={p.id} onClick={()=>pick(p.id)}>
      <span>{player.name}</span>
      <span>{minutes.length&&minutes.every(n=>n!=null)?minutes.reduce<number>((sum,n)=>sum+(n??0),0):'–'}</span>
      <b>{played.length||final?day.totals[p.id]??p.points??'–':'–'}</b>
      <ChevronRight size={15} aria-hidden="true"/>
     </button>
    })}
   </section>)}
 </div>
 return <section className="layout roundArchive" aria-label={'FPL-laget for runde '+week}>
  <div className="card board" id="board">
   <div className="boardHeader archiveScore">
    <div>
     <h2><ShieldCheck size={17} aria-hidden="true"/>{name} · R{week}</h2>
     <small>{final?'FPL-laget · Sluttresultat':(stale?'Sist hentet ':'FPL-laget · Oppdatert ')+time(day.fetched)}</small>
    </div>
    <div className="roundTotal" aria-label={'Poeng i runde '+week}>
     <div className="roundMetric roundExpected" aria-label={'Forventede poeng: '+(lockedForecast===null?'ikke lagret':number(lockedForecast))}>
      <small>Forventet</small><strong>{lockedForecast===null?'–':number(lockedForecast)+' p'}</strong>
     </div>
     <div className="roundMetric roundActual" aria-label={(final?'Faktiske poeng: ':'Poeng hittil: ')+(actual??'–')}>
      <small>{final?'Faktisk':'Hittil'}</small><strong>{actual===null?'–':actual+' p'}</strong>
     </div>
     <details className="infoNote"><summary aria-label="Om rundepoengene"><Info size={17}/></summary>
      <div className="infoNoteBody">
       <p>{final?'FPLs endelige poengsum inkluderer automatiske benkebytter.':'Foreløpige poeng for startelleveren. FPL kan justere bonus og gjøre automatiske benkebytter.'}</p>
       {forecast!==null&&captured&&<p>Startelleveren er anslått til {number(forecast)} poeng med data fra {date(captured)} kl. {time(captured)}.{result.report.replayed&&' Anslaget er beregnet i ettertid.'}</p>}
       {lockedForecast===null&&<p>Ingen bekreftet prognose lagret før lagfristen.</p>}
       <p>Kampdata hentet {date(day.fetched)} kl. {time(day.fetched)}.</p>
      </div>
     </details>
    </div>
   </div>
   <div className="boardBar">{controls}</div>
   {stale&&!final&&<div role="status" className="matchWarning">Viser sist hentede kampdata. <button className="textButton" onClick={retry}>Oppdater</button></div>}
   {view==='pitch'?renderPitch(ids):view==='list'?list:games}
  </div>
  <aside>
   <div className="sideProfile">{profile}</div>
   <div className="card roundAside"><h2>{view==='fixtures'?'Spillerpoeng':'Kamper'} · R{week}</h2>{view==='fixtures'?list:games}</div>
   {link}
  </aside>
 </section>
}
