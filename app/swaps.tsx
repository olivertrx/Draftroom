'use client'
import {useEffect,useMemo,useState,type ReactNode} from 'react'
import {ArrowLeftRight,ArrowRight,Bookmark,Check,ChevronDown,ChevronRight,Clock3,Copy,Info,RefreshCw,Search,ShieldCheck,TriangleAlert,X} from 'lucide-react'
import {forecast,games,norm,type Player,type Data} from '../lib/football'
import {entryID,leagueID,type League} from '../lib/league'
import {proposals,risky,simulateOffer,swapDeadline,unavailable,type Offer} from '../lib/swaps'
import {health} from '../lib/alerts'
import {Modal} from './modal'

type Props={
 data:Data,league:League,week:number,now:number,pool:Record<number,Player>,custom:boolean,
 name:(p:Player,note?:string)=>ReactNode,stamp:(s:string)=>string,
 refresh:()=>void,busy:boolean,start:{from?:number,to?:number}
}
const number=(n:number)=>n.toFixed(1).replace('.',',')
const sign=(v:number)=>(v>0.04?'+':'')+number(Math.abs(v)<.05?0:v)
const count=(n:number)=>n.toLocaleString('nb-NO')
const tone=(n:number)=>n>0.04?'positive':n< -0.04?'red':''
const keepKey='draftrommet:behold:26'
const saves='draftrommet:tilbud:26'
function Selector({label,value,pick,children}:{label:string,value:number|string,pick:(s:string)=>void,children:ReactNode}){
 return <label className="offerLabel">{label}<span className="select"><select value={value} onChange={e=>pick(e.target.value)} aria-label={label}>{children}</select><ChevronDown size={15}/></span></label>
}
function Logic(){
 return <div className="tradeLogic">
  <p><b>Sjanse for ja</b> er en skjønnsmessig vurdering av hvor godt byttet passer for det andre laget. Vi kjenner verken avslåtte tilbud eller managerens preferanser. Intervallene er usikre og er ikke testet mot faktiske svar.</p>
  <p>Vi starter på 38 av 100 for et jevnt tilbud. For motparten gir endring per runde i beste ellever inntil ±24, og forskjellen i spillernes forventede poeng inntil ±14. Sesongpoeng per klubbkamp teller inntil ±12, FPLs draftrangering inntil ±10 og flagg inntil ±12.</p>
  <p>Vi ganger poengforskjellene med henholdsvis 12, 6 og 6 og avrunder. Topp 10, 30 og 75 på draftrangeringen gir 10, 6 og 3. Hvert flagg trekker 8 fra spillerens verdi. Forskjellene summeres før grensene brukes. Grensene for prosentintervallene er 15, 30, 45, 60 og 75.</p>
  <p><b>Beste forslag</b> prioriterer en forventet gevinst på minst 0,5 poeng per runde og en anslått sjanse på minst 30 %. Flagg, få minutter, en sterkere waiver eller høy risiko på sikt trekker ned. Hvis du gir fra deg en spiller som har minst seks poeng per klubbkamp over minst åtte kamper uten å få en tilsvarende spiller tilbake, markerer vi ekstra risiko. Vi sammenligner begge lags beste lovlige ellever på nytt hver runde.</p>
  <p><b>Datakilder</b> · <a href={'https://draft.premierleague.com/api/league/'+leagueID+'/element-status'} target="_blank" rel="noreferrer">Eierskap</a> · <a href="https://draft.premierleague.com/api/bootstrap-static" target="_blank" rel="noreferrer">Spillertall</a> · <a href="https://www.premierleague.com/en/news/1245445/fpl-draft-what-you-need-to-know" target="_blank" rel="noreferrer">Regler for bytter</a></p>
 </div>
}
export function SwapRoom({data,league,week,now,pool,custom,name,stamp,refresh,busy,start}:Props){
 const [from,offer]=useState(start.from||0),[club,pickClub]=useState(0),[target,find]=useState(start.to||0)
 const [q,search]=useState(''),[size,setSize]=useState(1),[h,setH]=useState(3),[by,sort]=useState('best')
 const [focus,choose]=useState(''),[limit,show]=useState(8),[saved,setSaved]=useState<string[]>([]),[only,restrict]=useState(false)
 const [keep,protect]=useState<number[]>([]),[guard,lock]=useState(false)
 useEffect(()=>{try{const list=JSON.parse(localStorage.getItem(keepKey)||'[]');if(Array.isArray(list))protect(list)}catch{}},[])
 function updateKeep(list:number[]){
  protect(list);try{localStorage.setItem(keepKey,JSON.stringify(list))}catch{}
 }
 const [method,explain]=useState(false)
 const [copied,copy]=useState('')
 useEffect(()=>{try{const stars=JSON.parse(localStorage.getItem(saves)||'[]');if(Array.isArray(stars))setSaved(stars)}catch{}},[])
 useEffect(()=>{show(8)},[q,from,target,club,size,h,by,only,keep])
 useEffect(()=>{copy('')},[focus])
 const stop=unavailable(data,league,now)
 const ttl=swapDeadline(data,league,week)
 const past=!!ttl&&now>=Date.parse(ttl)
 const deadline=ttl?stamp(ttl):'Ikke satt'
 const horizon=Math.min(h,data.partial?3:6)
 const model=useMemo(()=>proposals(data,league,week,horizon,size,now),[data,league,week,horizon,size,stop])
 const {offers,weeks,values}=model
 const range='R'+week+(weeks.length>1?'–'+weeks.at(-1):'')
 const others=league.sides.filter(s=>s.id!==entryID)
 const me=league.sides.find(s=>s.id===entryID)!
 const held=me.ids.filter(id=>keep.includes(id))
 const selected=offers.find(o=>o.key===focus)
 const accessible=useMemo(()=>new Set(offers.flatMap(o=>o.give)),[offers])
 const options=useMemo(()=>{
  const matches=new Set(data.players.filter(p=>norm(p.name+' '+p.first+' '+p.last).includes(norm(q.trim()))).map(p=>p.id))
  const list=offers.filter(o=>!o.give.some(id=>keep.includes(id))&&(!only||saved.includes(o.key))&&(!from||o.give.includes(from))&&(!club||club===o.side.id)&&(!target||o.get.includes(target))&&(!q||o.get.some(i=>matches.has(i)))&&(by!=='both'||o.mine>0&&o.theirs>0))
  return by==='mine'?list.sort((a,b)=>b.mine-a.mine):by==='chance'?list.sort((a,b)=>b.chance.band-a.chance.band||b.mine-a.mine):list
 },[offers,only,from,club,target,by,q,saved,data,keep])
 function toggle(key:string){
  const next=saved.includes(key)?saved.filter(k=>k!==key):[...saved,key]
  setSaved(next);try{localStorage.setItem(saves,JSON.stringify(next))}catch{}
 }
 function reset(){offer(0);pickClub(0);find(0);search('');restrict(false);sort('best')}
 function playerNames(ids:number[]){return ids.map(id=>pool[id].name).join(' og ')}
 function pitch(o:Offer){
  const line=(ids:number[])=>ids.map(id=>pool[id].name+' ('+data.teams.find(t=>t.id===pool[id].team)?.short+')').join(' og ')
  return 'Hei! Kunne du vært interessert i å få '+line(o.give)+' fra meg i bytte mot '+line(o.get)+'?'
 }
 async function copyText(o:Offer){
  try{await navigator.clipboard.writeText(pitch(o));copy('ok')}catch{copy('manual')}
 }
 function star(o:Offer){
  const on=saved.includes(o.key)
  return <button className="swapStar" aria-label={(on?'Fjern fra lagrede':'Lagre forslag')+' · '+playerNames(o.get)} aria-pressed={on} onClick={()=>toggle(o.key)}><Bookmark size={18} fill={on?'currentColor':'none'}/></button>
 }
 function score(label:string,value:number){return <span><small>{label}</small><strong className={tone(value)}>{sign(value)} p.</strong></span>}
 function columns(o:Offer){
  return <div className="swapPair">{[o.give,o.get].map((set,i)=><div key={i}><small>{i?'Du får':'Du tilbyr'}</small>{set.map(id=><div key={id}>{name(pool[id])}</div>)}</div>)}<ArrowLeftRight size={18}/></div>
 }
 function totals(o:Offer){
  return <div className="swapTotals">{score('Din ellever',o.mine)}{score('Deres ellever',o.theirs)}<span><small>Anslag for ja</small><strong className="chance">{o.chance.range} %</strong></span></div>
 }
 function detail(o:Offer){
  const rounds=simulateOffer(o,league,pool,values)
  const swing=o.mine-o.theirs
  const intro=o.mine<=0?'Behold spillerne dine. Byttet gir ingen beregnet gevinst i elleveren.':o.risk?'Sjekk spillerstatus før du spør. Du får minst én flagget spiller.':o.low?'Vær forsiktig. Minst én av spillerne du får er anslått til under 45 minutter i første runde.':o.alt&&o.alt.gain>=o.mine?'Prøv waiver først. Du kan få minst like stor beregnet gevinst med en ledig spiller.':o.premium?'Vurder hva du gir fra deg. Sesongtallene eller draftrangeringen trekker ned.':o.chance.band<2?'Gevinsten ser mest attraktiv ut for deg. Et ja virker lite sannsynlig.':o.verdict==='Formavhengig'?'Den ferske formen og kampprogrammet taler for byttet, men sesongsnittet taler for å beholde.':o.highlight?'Et aktuelt tilbud å diskutere.':'Gevinsten er liten sammenlignet med usikkerheten.'
  const factors=['Deres ellever','Spillerprognose','Sesongtall','Draftrangering','Spillerflagg']
  return <Modal title={'Bytte med '+o.side.name} close={()=>choose('')}>
   <div className="swapDetail">
    {columns(o)}{totals(o)}
    <h3>{o.verdict} · {range}</h3>
    <p>{intro} {swing< -0.05?'Du taper '+number(-swing)+' poeng relativt til dette laget.':swing>0.05?'Du styrker deg med '+number(swing)+' poeng relativt til dette laget i prognosen.':''}</p>
    <p>Med sesongpoeng per klubbkamp i stedet for form og kampoppsett blir din gevinst <b className={tone(o.neutral)}>{sign(o.neutral)} p.</b> {o.mine>0&&o.neutral<=0&&o.verdict!=='Formavhengig'?'Den positive effekten er avhengig av de kortsiktige anslagene.':''}</p>
    {o.alt&&<p className="altBox">Ledig alternativ · <b>{pool[o.alt.id].name}</b> inn for {playerNames(o.give)} gir anslagsvis <b>{sign(o.alt.gain)} p.</b> hvis du får spilleren.</p>}
    <h3>Hvorfor kan de si {o.theirs>0?'ja':'nei'}?</h3>
    <p>{o.theirs>0?'Deres beste ellever styrkes med '+number(o.theirs)+' poeng.':o.theirs<0?'De gir fra seg '+number(-o.theirs)+' forventede poeng i elleveren.':'Elleveren deres får ingen beregnet poenggevinst.'} {o.season===0?'Sesongtallene er jevne.':'Du tilbyr spillere med til sammen '+number(Math.abs(o.season))+(o.season>0?' færre':' flere')+' poeng per klubbkamp enn du ber om.'}</p>
    <div className="swapFactors">{o.chance.parts.map((n,i)=><span key={i}>{factors[i]} <b className={tone(n)}>{n>0?'+':''}{n}</b></span>)}</div>
    <small>Skjønnsmessig anslag · 38 i utgangspunktet. Vi kjenner ikke managerens preferanser.</small>
    <details><summary>Hvordan er prosenten beregnet?</summary><Logic/></details>
    <h3>Simulert startellever</h3>
    <div className="simTable"><div><small>Runde</small><small>Du · før → etter</small><small>Din endring</small><small>Deres</small></div>
     {rounds.map((r,i)=><div key={i}><b>R{weeks[i]}</b><span>{number(r.mine)} → {number(r.mineNew)}</span><b className={tone(r.mineNew-r.mine)}>{sign(r.mineNew-r.mine)}</b><b className={tone(r.theirNew-r.theirs)}>{sign(r.theirNew-r.theirs)}</b></div>)}
    </div>
    <h3>Spillerne i byttet</h3>
    {[...o.give,...o.get].map(id=>{
     const p=pool[id],next=forecast(p,games(data,p.team,week))
     return <div className="swapPlayer" key={id}>
      <div>{name(p,o.give.includes(id)?'Du tilbyr':'Du får')}<b>{number(values.reduce((a,v)=>a+v[id],0))} forv. p.</b></div>
      <small>Form {number(p.form)} · {p.points} sesongpoeng · {next.mins} forv. min i R{week}</small>
      {risky(p)&&<small className="yellow">{health(p)} · {p.news}</small>}
      <div className="swapGames">{weeks.map(w=><span key={w}>{games(data,p.team,w).map(g=><span className={'diff'+g.diff} key={g.opp.id}>{g.opp.short} {g.home?'H':'B'}</span>)}{!games(data,p.team,w).length&&'Fri'}</span>)}</div>
     </div>
    })}
    {!past&&<><h3>Meldingsforslag</h3><p className="swapPitch">{pitch(o)}</p><small>{copied==='manual'?'Marker teksten og kopier den manuelt.':'Ingenting sendes automatisk.'}</small></>}
    <div className="swapFooter">{star(o)}{!past?<button className="btn primary" onClick={()=>copyText(o)}>{copied==='ok'?<Check size={16}/>:<Copy size={16}/>}{copied==='ok'?'Kopiert':'Kopier forslag'}</button>:<span>Fristen er passert</span>}</div>
   </div>
  </Modal>
 }
 if(stop)return <div className="empty"><TriangleAlert size={26}/><h3>Spillerbytter er satt på pause</h3><p>{stop}</p><button className="btn secondary" disabled={busy} onClick={refresh}><RefreshCw size={16}/>Oppdater liga</button></div>
 return <div className="swaps">
  <div className="swapTitle"><div><h3>Hvem vil du bytte?</h3><p>Bruker de faktiske troppene i ligaen. {custom?'Manuelle endringer og simuleringer er utelatt.':'Simuleringer holdes utenfor.'}</p></div>
   <div className="swapClock"><Clock3 size={16}/>{past?'Frist passert':'Byttefrist'} · {deadline}</div></div>
  {past&&<p className="banner">Fristen er passert. Du kan sammenligne bytter eller velge en senere runde.</p>}
  <div className="swapSettings">
   <div className="swapSwitch">{[1,2].map(n=><button key={n} aria-pressed={size===n} onClick={()=>setSize(n)}>{n} mot {n}</button>)}</div>
   <div className="swapSwitch">{[1,3,6].filter(n=>n===1||n===3&&week<38||n===6&&week<=35&&!data.partial).map(n=><button key={n} aria-pressed={Math.min(horizon,39-week)===Math.min(n,39-week)} onClick={()=>setH(n)}>{Math.min(n,39-week)} {n===1?'runde':'runder'}</button>)}</div>
  </div>
  <div className="swapFilters">
   <Selector label="Jeg tilbyr" value={from} pick={v=>offer(+v)}><option value={0}>Hele laget</option>{me.ids.map(id=><option key={id} disabled={!accessible.has(id)} value={id}>{pool[id].name}{held.includes(id)?' (behold)':!accessible.has(id)?' (sperret)':''}</option>)}</Selector>
   <label className="offerLabel">Jeg vil ha<span className="search"><Search size={16}/><input aria-label="Spilleren du vil ha" placeholder="Søk på navn" value={target?pool[target]?.name||'':q} onChange={e=>{find(0);search(e.target.value)}}/>{!!(target||q)&&<button aria-label="Tøm spillersøk" onClick={()=>{find(0);search('')}}><X size={16}/></button>}</span></label>
   <Selector label="Fra lag" value={club} pick={v=>pickClub(+v)}><option value={0}>Alle lag</option>{others.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</Selector>
   <Selector label="Vis" value={by} pick={sort}><option value="best">Beste forslag</option><option value="both">Begge tjener</option><option value="chance">Størst sjanse for ja</option><option value="mine">Min største gevinst</option></Selector>
  </div>
  <div className="swapHelp"><Info size={17}/><span>Prosenten er et grovt anslag uten historikk om managerens svar. Poengene viser endring i beste ellever for {range}. <button onClick={()=>explain(true)}>Slik beregnes det</button></span></div>
  <div className="swapCount"><b>{count(options.length)} {size===1?(options.length===1?'bytte':'bytter'):(options.length===1?'dobbeltbytte':'dobbeltbytter')}</b><div className="swapTools"><button onClick={()=>lock(true)}><ShieldCheck size={16}/>Behold ({held.length})</button><button aria-pressed={only} onClick={()=>restrict(!only)}><Bookmark size={15}/>Lagrede ({offers.filter(o=>saved.includes(o.key)&&!o.give.some(i=>keep.includes(i))).length})</button></div></div>
  {!!held.length&&<button className="heldSummary" onClick={()=>lock(true)}>Holdes utenfor · {playerNames(held)} <ChevronRight size={14}/></button>}
  <div className="swapGrid">{options.slice(0,limit).map(o=><article className={'swapCard'+(o.highlight?' swapGood':'')} key={o.key}>
   <div className="swapTop"><span>{o.side.rank}. {o.side.name}</span>{star(o)}</div>
   <button className="swapOpen" onClick={()=>choose(o.key)} aria-label={'Vurder '+playerNames(o.give)+' mot '+playerNames(o.get)}>
    {columns(o)}{totals(o)}
    <span className="swapVerdict"><b className={o.verdict==='Formavhengig'?'yellow':o.highlight?'positive':o.mine<0?'red':''}>{o.verdict}</b><span>Se vurdering <ChevronRight size={16}/></span></span>
   </button>
  </article>)}</div>
  {!options.length&&<div className="empty"><ArrowLeftRight/><h3>{only?'Ingen lagrede treff':'Ingen bytter passer utvalget'}</h3><p>{only?'Bokmerk et forslag for å lagre det på denne enheten.':'Velg spillere i samme posisjon, eller prøv et annet filter.'}</p><button className="btn secondary" onClick={reset}>Nullstill filtre</button></div>}
  {options.length>limit&&<button className="btn secondary moreBtn" onClick={()=>show(limit+12)}>Vis flere ({count(options.length-limit)})</button>}
  {guard&&<Modal title="Spillere jeg vil beholde" close={()=>lock(false)}>
   <p>Skjul alle tilbud der du gir fra deg en valgt spiller. Valget lagres på denne enheten.</p>
   <div className="keepList">{me.ids.map(id=><button key={id} onClick={()=>updateKeep(held.includes(id)?held.filter(i=>i!==id):[...held,id])} aria-pressed={held.includes(id)}>{name(pool[id])}<span>{held.includes(id)&&<Check size={16}/>}</span></button>)}</div>
   <div className="swapFooter"><button className="textButton" onClick={()=>updateKeep([])}>Fjern alle valg</button><button className="btn primary" onClick={()=>lock(false)}>Ferdig ({held.length})</button></div>
  </Modal>}
  {method&&<Modal title="Slik vurderes byttene" close={()=>explain(false)}><Logic/></Modal>}
  {selected&&detail(selected)}
 </div>
}
