'use client'
import {apiFetch} from '../lib/client-api'
import {useMemo,useState} from 'react'
import {ChevronDown,Target,ListOrdered,ChartNoAxesColumn} from 'lucide-react'
import {leagueProjections} from '../lib/league-projections'
import {entryID,equalSet,type League} from '../lib/league'
import {scoreAccuracy,tenth,waiverAlternatives} from '../lib/draft-tools'
import {planAnalysis} from '../lib/plan-analysis'
import type {Data,Player} from '../lib/football'

const num=(n:number)=>n.toFixed(1).replace('.',',')
const signed=(n:number)=>(n>0?'+':'')+num(n)
const color=(n:number)=>n>0?'positive':n<0?'red':''
const range=(w:number)=>'R'+w+(w<38?'–'+Math.min(w+2,38):'')

export function WaiverQueue({data,pool,ids,outIds,free,week,allowed,waiverPassed,inspect}:{
 data:Data,pool:Record<number,Player>,ids:number[],outIds:number[],free:Player[],week:number,allowed:boolean,waiverPassed:boolean,inspect:(inc:number,out:number)=>void
}){
 const [expanded,setExpanded]=useState(false),[choice,setChoice]=useState(0)
 const out=outIds.includes(choice)?choice:0
 const options=useMemo(()=>expanded&&out&&allowed?waiverAlternatives(data,pool,ids,out,free,week):[],[expanded,out,allowed,data,pool,ids,free,week])
 const coverage=Array.from({length:Math.min(3,39-week)},(_,i)=>week+i).every(r=>data.fixtures.some(f=>f.week===r))
 return <details className="draftExtra" onToggle={e=>setExpanded(e.currentTarget.open)}>
  <summary><ListOrdered size={17} aria-hidden="true"/><strong>{waiverPassed?'Ledige alternativer':'Waiver-kø med plan B'}</strong><small>{range(week)}</small><ChevronDown size={16} aria-hidden="true"/></summary>
  <div className="draftExtraBody">{!allowed?<p>Trenger oppdaterte spiller- og ligadata. Hvis runden er stengt, velg neste runde.</p>:!coverage?<p>Venter på kampdata for hele perioden.</p>:<>
   <label className="queueSelect">Spiller ut<select value={out||''} onChange={e=>setChoice(+e.currentTarget.value)}><option value="">Velg spiller</option>{outIds.map(id=><option key={id} value={id}>{pool[id].name}</option>)}</select></label>
   {out!==0&&(!options.length?<p>Ingen bekreftet ledige med bedre poenganslag og minst 55 forventede minutter i første runde. Behold spilleren foreløpig.</p>:<ol className="queueRows">{options.map((p,i)=><li key={p.id}><button onClick={()=>inspect(p.id,out)}><span><small>{i===0?'Førstevalg':i===1?'Plan B':'Plan C'}</small><strong>{pool[p.id].name}</strong></span><b className="positive">{signed(p.gain)} p.</b></button></li>)}</ol>)}
   <p>{waiverPassed?'Alternativene vises etter waiverfristen.':'Hvis førstevalget blir tatt, prøv neste alternativ for samme spiller.'} Rangert etter hva byttet gir beste ellever over {range(week)}. Ingenting sendes til FPL.</p>
  </>}</div>
 </details>
}

export function LeaderChase({data,pool,league,base,analysis,week,current,trades,estimateOnly}:{
 data:Data,pool:Record<number,Player>,league:League,base:number[],analysis:ReturnType<typeof planAnalysis>,week:number,current:number,trades:number,estimateOnly:boolean
}){
 const [expanded,setExpanded]=useState(false)
 const leader=league.sides.find(s=>s.id!==entryID&&s.rank===1),me=league.sides.find(s=>s.id===entryID)
 const comparable=!!leader&&!!me&&equalSet(base,me.ids)&&!!analysis
 const rows=useMemo(()=>expanded&&comparable&&analysis&&leader?analysis.weeks.flatMap(r=>{
  const x=leagueProjections(data,pool,[leader],r.week)[leader.id]
  return x===undefined?[]:[{week:r.week,before:tenth(r.totals[0]-x),after:tenth(r.totals.at(-1)!-x)}]
 }):[],[expanded,comparable,analysis,leader,data,pool])
 const before=tenth(rows.reduce((s,r)=>s+r.before,0)),after=tenth(rows.reduce((s,r)=>s+r.after,0))
 const gap=(net:number)=>{
  const g=tenth(leader!.points-me!.points-net)
  return g===0?'Likt':num(Math.abs(g))+' p. '+(g>0?'bak':'foran')
 }
 return <details className="draftExtra" onToggle={e=>setExpanded(e.currentTarget.open)}>
  <summary><Target size={17} aria-hidden="true"/><strong>Jakt på førsteplassen</strong><small>{range(week)}</small><ChevronDown size={16} aria-hidden="true"/></summary>
  <div className="draftExtraBody">{me?.rank===1?<p>Du leder ligaen.</p>:!comparable?<p>Bruk gjeldende FPL-tropp og bekreft spillerne i planen for å sammenligne med ligalederen.</p>:expanded&&rows.length!==analysis?.weeks.length?<p>Venter på kampdata for hele perioden.</p>:rows.length>0?<>
   <p>Mot {leader!.name}. Positive tall betyr at du tar innpå.</p>
   <table className="extraTable"><thead><tr><th scope="col">Runde</th><th scope="col">Uten bytter</th><th scope="col">Med plan</th></tr></thead><tbody>{rows.map(r=><tr key={r.week}><th scope="row">R{r.week}</th><td className={color(r.before)}>{signed(r.before)} p.</td><td className={color(r.after)}>{signed(r.after)} p.</td></tr>)}
    <tr><th scope="row">Totalt</th><td className={color(before)}>{signed(before)} p.</td><td className={color(after)}>{signed(after)} p.</td></tr>
    {week===current&&<tr><th scope="row">Etter R{rows.at(-1)!.week}</th><td>{gap(before)}</td><td>{gap(after)}</td></tr>}
   </tbody></table>
   <p>{!trades?'Simuler et bytte for å se forskjellen. ':''}Beste gyldige ellever hos begge. Ligalederens tropp holdes uendret.{estimateOnly?' Bruker sist tilgjengelige data.':''}</p>
  </>:null}</div>
 </details>
}

export function ForecastAccuracy(){
 const [results,setResults]=useState<(ReturnType<typeof scoreAccuracy>&{missing:number})|null>(null),[state,setState]=useState<'idle'|'loading'|'error'|'done'>('idle')
 async function read(){
  if(state==='loading'||state==='done')return
  setState('loading')
  try{
   const r=await apiFetch('/api/calibration',{cache:'no-store',signal:AbortSignal.timeout(14000)})
   const json=await r.json() as ReturnType<typeof scoreAccuracy>&{missing:number}
   if(!r.ok||!Array.isArray(json.rows))throw Error()
   setResults(json);setState('done')
  }catch{setState('error')}
 }
 return <details className="draftExtra draftAccuracy" onToggle={e=>{if(e.currentTarget.open&&state==='idle')void read()}}>
  <summary><ChartNoAxesColumn size={17} aria-hidden="true"/><strong>Treffer prognosen?</strong><ChevronDown size={16} aria-hidden="true"/></summary>
  <div className="draftExtraBody">
   {state==='loading'&&<p role="status">Henter ferdigspilte runder …</p>}
   {state==='error'&&<p>Kunne ikke hente historikken nå. <button className="textButton" onClick={()=>void read()}>Prøv igjen</button></p>}
   {results&&<>
    <p>{results.rows.length<3?`${results.rows.length} av 3 ferdigspilte runder med lagret anslag. For lite til å si hvor mye modellen vanligvis bommer.`:`Gjennomsnittlig bom: ${num(results.meanError!)} poeng over ${results.rows.length} runder. ${results.bias===0?'Ingen gjennomsnittlig skjevhet.':`Fasit var i snitt ${num(Math.abs(results.bias!))} poeng ${results.bias!>0?'høyere':'lavere'} enn anslaget.`}`}</p>
    {!!results.rows.length&&<table className="extraTable"><thead><tr><th scope="col">Runde</th><th scope="col">Anslag</th><th scope="col">Fasit</th><th scope="col">Avvik</th></tr></thead><tbody>{results.rows.map(r=><tr key={r.round}><th scope="row">R{r.round}</th><td>{num(r.forecast)}{r.replayed?'*':''}</td><td>{r.actual}</td><td>{signed(r.error)}</td></tr>)}</tbody></table>}
    <p>Siste åtte tilgjengelige runder. Anslagene bygger på spillerdata fra før lagfristen. Runder uten datagrunnlag er utelatt.{results.rows.some(row=>row.replayed)&&' * Beregnet i ettertid med data fra før fristen.'} Fasit inkluderer automatiske benkebytter.{results.missing?' Noen laguttak kunne ikke hentes.':''}</p>
   </>}
  </div>
 </details>
}
