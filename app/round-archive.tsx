'use client'
import {apiFetch} from '../lib/client-api'
import {useEffect,useState,type ReactNode} from 'react'
import {History} from 'lucide-react'
import {RoundReview} from './round-review'
import {matchdayReview,type Matchday} from '../lib/matchday'
import type {Player} from '../lib/football'
import {entryID} from '../lib/league'
import type {RoundArchive as Archived} from '../lib/round-archive'
export function RoundArchive({week,pool,upcoming,goUpcoming,renderPitch,day,stale}:{day:Matchday|null,stale:boolean,renderPitch:(ids:number[])=>ReactNode,week:number,pool:Record<number,Player>,upcoming:number,goUpcoming:()=>void}){
 const [result,setResult]=useState<Archived|null>(null),[state,setState]=useState<'loading'|'error'|'done'>('loading'),[retry,again]=useState(0)
 useEffect(()=>{
  const c=new AbortController()
  const timer=window.setTimeout(()=>{c.abort();setState('error')},13000)
  apiFetch('/api/round-archive?r='+week,{cache:'no-store',signal:c.signal}).then(async r=>{
   if(!r.ok)throw Error()
   const a=await r.json() as Archived
   if(a.round!==week||!Array.isArray(a.lineup))throw Error()
   if(!c.signal.aborted){setResult(a);setState('done')}
  }).catch(()=>{if(!c.signal.aborted)setState('error')}).finally(()=>window.clearTimeout(timer))
  return ()=>{window.clearTimeout(timer);c.abort()}
 },[week,retry])
 return <section className="roundArchive" aria-label={'Historikk for runde '+week}>
  <div className="card archiveHead"><div><h2><History size={18} aria-hidden="true"/>Rundehistorikk</h2><small>FPL Draft · R{week} · Kun visning</small></div>{upcoming>week&&<button className="btn secondary" onClick={goUpcoming}>Til runde {upcoming}</button>}</div>
  {state==='loading'&&<p className="card archiveMsg" role="status">Henter laguttaket for runde {week} …</p>}
  {state==='error'&&<div className="card archiveMsg"><p>Kunne ikke hente laguttaket for denne runden.</p><button className="textButton" onClick={()=>{setState('loading');again(n=>n+1)}}>Prøv igjen</button></div>}
  {result&&<>
   <RoundReview report={matchdayReview(result.report,result.lineup.map(p=>p.id),day)} stale={stale}/>
   {renderPitch(result.lineup.map(p=>p.id))}
   <div className="card archiveRoster">
    <h3>Laguttaket fra FPL</h3>
    {!result.lineup.length?<p>FPL har ikke returnert et komplett laguttak for denne runden.</p>:<table><thead><tr><th scope="col">Spiller</th><th scope="col">Poeng</th></tr></thead>
     {[{name:'Startellever',rows:result.lineup.slice(0,11)},{name:'Benk',rows:result.lineup.slice(11)}].map(group=><tbody key={group.name}>
      <tr><th colSpan={2} className="archiveGroup">{group.name}</th></tr>
      {group.rows.map(p=><tr key={p.id}><th scope="row">{pool[p.id]?.name??'Spiller '+p.id}</th><td>{day?.totals[p.id]??p.points??'–'}</td></tr>)}
     </tbody>)}</table>}
    {result.lineup.length>0&&<p>Poeng for hver spiller vises separat. FPLs rundetotal inkluderer eventuelle automatiske benkebytter.</p>}
   </div>
  </>}
  <a className="archiveLink" href={'https://draft.premierleague.com/en/entry/'+entryID+'/event/'+week} target="_blank" rel="noreferrer">Se runde {week} i FPL Draft</a>
 </section>
}
