import {CalendarDays,ShieldCheck,ChevronDown} from 'lucide-react'
import type {Player} from '../lib/football'
import type {League} from '../lib/league'
import {compareSquads} from '../lib/squad-status'

export function SquadStatus({league,feed,fresh,busy,pool,planIds,week}:{
 league:League,feed:'saved'|'live'|'error',fresh:boolean,busy:boolean,
 pool:Record<number,Player>,planIds:number[],week:number
}){
 const {owned,official,onlyFpl,onlyPlan,lineupMatches}=compareSquads(league,planIds,week)
 const live=feed==='live'&&fresh
 const timestamp=new Intl.DateTimeFormat('nb-NO',{timeZone:'Europe/Oslo',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(league.asOf))
 const lineupLabel=lineupMatches===false?'Annet laguttak':lineupMatches===true?'Samme laguttak':'Ubekreftet laguttak'
 const names=(ids:number[])=>ids.map(id=>pool[id]?.name??('Spiller '+id)).join(', ')
 const list=(ids:number[])=><ul>{ids.map(id=><li key={id}>{pool[id]?.name??('Spiller '+id)}</li>)}</ul>
 const selection=(ids:number[])=><><h3>Startellever</h3>{list(ids.slice(0,11))}<h3>Benk</h3>{list(ids.slice(11))}</>
 return <section className="squadSources" aria-label="FPL-laget sammenlignet med planen">
  <details className="card squadSource">
   <summary><ShieldCheck size={16} aria-hidden="true"/><span className="squadSourceText"><strong>FPL-tropp</strong><span className={live?'':'squadWarning'}>{live?'Hentet':'Lagret kopi'} <time dateTime={league.asOf}>{timestamp}</time>{busy?' · Oppdaterer …':''}</span></span><ChevronDown size={16} aria-hidden="true"/></summary>
   <div className="squadSourceBody">
    <p>{onlyFpl.length?<><strong>Bare i FPL:</strong> {names(onlyFpl)}</>:<>Samme spillere som i planen.</>}</p>
    {official?<><p>Laguttak FPL viste for runde {league.week}.</p>{selection(official)}</>:<><p>Startellever og benk er ikke bekreftet.</p>{list(owned)}</>}
   </div>
  </details>
  <details className="card squadSource squadPlan">
   <summary><CalendarDays size={16} aria-hidden="true"/><span className="squadSourceText"><strong>Bytteplan · R{week}</strong><span>Simulering · {onlyPlan.length?onlyPlan.length+' nye i planen':lineupLabel}</span></span><ChevronDown size={16} aria-hidden="true"/></summary>
   <div className="squadSourceBody">
    <p>Sendes ikke til FPL.</p>
    {onlyPlan.length>0&&<p><strong>Bare i planen:</strong> {names(onlyPlan)}</p>}
    {selection(planIds)}
   </div>
  </details>
 </section>
}
