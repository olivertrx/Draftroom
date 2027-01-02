'use client'
import {assetUrl,pagesBootstrap} from '../lib/client-api'
import {useState,useEffect,useRef,useMemo,type ReactNode} from 'react';
import {Bell,BellRing,ArrowLeftRight,ArrowUpDown,Trophy,CalendarDays,Check,ChevronDown,ChevronLeft,ChevronRight,Clock3,Columns2,History,Info,LayoutList,Palette,RefreshCw,Search,TriangleAlert,Undo2,UsersRound,X,ClipboardPaste,ShieldCheck,CloudOff,Plus,ChevronUp,ClipboardList} from 'lucide-react';
import {useDraft} from './state';
import {health} from '../lib/alerts';
import {Turf} from './pitch';
import {MatchDetails,PitchMatch,PitchTime,matchText,useMatchday} from './matchday'
import {playerMatches,roundMatches,roundPlayerPerformance,playerForecastComparison} from '../lib/matchday'
import {SquadStatus} from './squad-status';
import {RoundArchive} from './round-archive';
import {AppearanceOptions,useAppearance} from './appearance';
import {KuromiMark,PageFlowers} from './coquette-decoration';
import {ForecastAccuracy,LeaderChase,WaiverQueue} from './draft-extras';
import {PlayerForecast} from './player-forecast';
import {FixtureTable} from './fixture-table';
import {PlayerPortrait} from './player-portrait';
import {compareSquads} from '../lib/squad-status';
import {positions,forecast,games,norm,validate,replace,best,activeWeek,type Player,type Plan,type Trade} from '../lib/football';
import {entryID,leagueID,market,recommendations,effect} from '../lib/league';
import {Modal} from './modal'
import {planAnalysis} from '../lib/plan-analysis'
import {SwapRoom} from './swaps'
import {LeaguePage} from './league';
const tabs=['Mitt lag','Waivers','Sammenlign','Bytteplan','Liga'];
const flowerViews=['team','waivers','compare','plan','league'] as const;
const roundFlowers=['sweep','drift','garden','sweep','garden'] as const;
const footerFlowers=['garden','sweep','drift','garden','drift'] as const;
const icons=[FieldIcon,ArrowLeftRight,Columns2,ClipboardList,Trophy];

const num=(v:number)=>v.toFixed(1).replace('.',',');
const delta=(v:number)=>(v>0?'+':'')+num(v);
const date=(s:string,day=true)=>{
 if(!s)return 'Ikke satt';
 const d=new Date(s),fmt=(opts:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat('nb-NO',{timeZone:'Europe/Oslo',...opts}).format(d);
 return (day?fmt({weekday:'short'}).replace('.','')+' ':'')+fmt({day:'numeric',month:'short'})+' · '+fmt({hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
}
function deadlineStatus(value:string,now:number){
 const hours=(Date.parse(value)-now)/3600000
 return hours>0&&hours<=24?'Frist innen 24 t':null
}
function SavedCheck(){
 return <svg className="savedCheck" width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10l4 4 8-8" pathLength="1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"/></svg>
}
const status=(p:Player)=>({a:'Ingen flagg',d:'Usikker',s:'Suspendert',i:'Skadet',u:'Utilgjengelig',n:'Uaktuell'}[p.status]||'Uavklart');
const flag=(p:Player)=>p.status!=='a'||(p.chance??100)<100;
const full=(p:Player)=>p.first+' '+p.last;
function FieldIcon({size=20}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="2" y="4" width="20" height="16" rx="2.3"/><path d="M12 4v16M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/></svg>
}
function Select({value,onChange,label,children,cls=''}:{value:string|number,onChange:(v:string)=>void,label:string,children:ReactNode,cls?:string}){
 return <label className={'select '+cls}><select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}>{children}</select><ChevronDown size={16}/></label>
}
function SearchField({value,onChange,hint='Søk etter spiller eller klubb'}:{value:string,onChange:(s:string)=>void,hint?:string}){
 return <div className="search"><Search size={19}/><input placeholder={hint} aria-label={hint} value={value} onChange={e=>onChange(e.target.value)}/>{value&&<button aria-label="Tøm søk" onClick={()=>onChange('')}><X size={17}/></button>}</div>
}
function InfoNote({label,children}:{label:string,children:ReactNode}){
 return <details className="infoNote"><summary aria-label={label} title={label}><Info size={17} aria-hidden="true"/></summary><div className="infoNoteBody">{children}</div></details>
}
type Dialog='alerts'|'profile'|'points'|'appearance'|'sources'|'auto'|'paste'|'reset'|'apply'|'prefs'|'clear'|'choose'|'import'|'';
export default function Planner(){
 const {notices,markRead,league,feed,data,week,setWeek,now,busy,offline,plan,change,ready,importDraft,reload,status:sync,conflict,resolve,save}=useDraft();
 const appearance=useAppearance();
 const [kissBeat,setKissBeat]=useState(0);
 const unread=notices.filter(n=>!n.read)
 const tip=unread.find(n=>n.kind!=='Runde'||Number(n.title.match(/runde (\d+)/i)?.[1])===week)
 const warnings=data.players.filter(p=>league.squad.includes(p.id)&&flag(p))
 const current=activeWeek(data,now);
 const when=data.weeks.find(w=>w.id===week)!;
 const closed=Date.parse(when.deadline)<=now;
 const archived=week<current||closed;
 const pool:Record<number,Player>=useMemo(()=>Object.fromEntries(data.players.map(p=>[p.id,p])),[data]);
 const team=(p:Player)=>data.teams.find(t=>t.id===p.team)!;
 const matches=(p:Player,w=week)=>games(data,p.team,w);
 const stats=useMemo(()=>{const byTeam=Object.fromEntries(data.teams.map(t=>[t.id,games(data,t.id,week)]));return Object.fromEntries(data.players.map(p=>[p.id,forecast(p,byTeam[p.team])]))},[data,week]);
 const xp=(id:number)=>stats[id].points;
 const line=plan.rounds[week]||{ids:plan.base,trades:[]}, ids=line.ids, trades=line.trades;
 const start=ids.slice(0,11),bench=ids.slice(11);
 const total=(a:number[])=>a.slice(0,11).reduce((t,id)=>t+xp(id),0);
 const [tab,go]=useState(0),[view,setView]=useState<'pitch'|'list'|'fixtures'>('pitch'),[modal,open]=useState<Dialog>(''),[selected,select]=useState(411);
 const [pointPlayer,setPointPlayer]=useState(0);
 const [room,setRoom]=useState<{from?:number,to?:number}|null>(null)
 useEffect(()=>{
  if(new URLSearchParams(window.location.search).get('vis')==='spillerbytter'){setWeek(current);setRoom({});go(1)}
 },[])
 const [swap,setSwap]=useState(0),[compare,setCompare]=useState(0),[mine,setMine]=useState(0);
 const [query,search]=useState(''),[pos,setPos]=useState(0),[filter,setFilter]=useState('free'),[sort,setSort]=useState('xp'),[limit,show]=useState(35);
 const [editQ,setEditQ]=useState(''),[bulk,paste]=useState('');
 const [message,tell]=useState(''),[prev,undo]=useState<Plan|null>(null);
 const [importError,setImportError]=useState(false),fileText=useRef<HTMLTextAreaElement>(null);
 const [detail,setDetail]=useState(false);
 const lastWeek=useRef(week)
 useEffect(()=>{
  if(lastWeek.current!==week){lastWeek.current=week;if(archived)go(0);open('');setSwap(0);setCompare(0);setMine(0);undo(null);tell('');setDetail(false)}
 },[week])
 useEffect(()=>{undo(null)},[plan.base.join(',')])
 const timer=useRef<any>(null);
 const focus=pool[ids.includes(selected)?selected:ids[0]];
 const own=pool[ids.includes(mine)?mine:focus.id], other=compare?pool[compare]:undefined;
 const book=useMemo(()=>market(league,data,plan,current,now),[league,data,plan,current,now])
 const confirmed=book.mode, me=league.sides.find(t=>t.id===entryID)!
 const fromServer=feed==='live'&&book.fresh
 const squad=useMemo(()=>compareSquads(league,ids,week),[league,ids,week])
 const [matchRefresh,refreshMatches]=useState(0)
 const {archive,day,failed}=useMatchday(archived?week:0,when.finished,matchRefresh)
 const teams=useMemo(()=>Object.fromEntries(data.teams.map(t=>[t.id,t])),[data.teams])
 const roundPool=useMemo(()=>{
  if(!archive?.clubs)return pool
  const players={...pool}
  for(const {id} of archive.lineup){
   const club=archive.clubs[id]
   if(pool[id]&&teams[club])players[id]={...pool[id],team:club}
  }
  return players
 },[archive,pool,teams])
 const archiveFocus=archive?.lineup.find(p=>p.id===selected)??archive?.lineup[0]
 const frames=useMemo(()=>roundMatches(data,week,day),[data,week,day])
 function matchProps(p:Player){
  return {matches:playerMatches(frames,p),id:p.id,teams,stale:failed}
 }
 const label=busy?'Henter ligaen':(fromServer?'FPL Draft':'Lagret ligakopi')+' · '+date(league.asOf,false)
 const available=(p:Player)=>!ids.includes(p.id)&&book.eligible(p)
 const validTrade=(t:Trade)=>book.eligible(pool[t.inc])
 const free=data.players.filter(available)
 const suggestions=useMemo(()=>!closed&&book.fresh&&!trades.some(t=>!validTrade(t))&&now-Date.parse(data.date)<86400000?recommendations(data,ids,free,week,trades.map(t=>t.inc)):[],[book,week,ids,closed])
 const incomplete=data.players.filter(p=>!plan.base.includes(p.id)&&confirmed(p.id)==='unknown').length
 const ownedName=(p:Player)=>book.owners.get(p.id)?.name
 const reason=(p:Player)=>confirmed(p.id)==='mine'?'Tilhører '+me.name:confirmed(p.id)==='taken'?'Eies av '+(ownedName(p)||'et annet lag'):confirmed(p.id)==='locked'?'Låst i Draft':ids.includes(p.id)?'Allerede i planen':['u','n'].includes(p.status)?'Utilgjengelig hos FPL':confirmed(p.id)==='free'?'Ledig':'Uavklart'
 const issue=ids.map(id=>pool[id]).filter(flag);
 const low=start.map(id=>pool[id]).filter(p=>!flag(p)&&stats[p.id].mins<55).sort((a,b)=>stats[a.id].mins-stats[b.id].mins);
 const forecastIds=best(ids,pool,xp);
 const stamp=Date.parse(data.date),stale=now-stamp>86400000;
 function notify(text:string){clearTimeout(timer.current);tell(text);timer.current=setTimeout(()=>tell(''),3500)}
 function commit(next:Plan,desc?:string,canUndo=false){
  if(closed||Date.parse(when.deadline)<=Date.now())return
  if(!ready){notify('Vent mens laget åpnes');return}
  undo(canUndo?plan:null);change(next);if(desc)notify(desc);
 }
 function update(next:number[],ops=trades,desc?:string){
  if(closed)return
  if(!validate(next,pool)){notify('Ugyldig formasjon');return}
  commit({...plan,rounds:{...plan.rounds,[week]:{ids:next,trades:ops}}},desc,true)
 }
 function navigate(n:number){if(n!==0&&archived)pickWeek(current);go(n);open('');setSwap(0);setDetail(false);window.scrollTo({top:0,behavior:'instant'})}
 function pickWeek(w:number){setWeek(w);if(w<current||Date.parse(data.weeks[w-1].deadline)<=now)go(0);open('');setSwap(0);setCompare(0);setMine(0);undo(null);tell('');setDetail(false)}
 function pick(id:number){
  if(archived){select(id);setDetail(false);if(window.matchMedia('(max-width: 880px)').matches)open('profile');return}
  if(swap){if(swap!==id&&canSwap(id)){update(replace(ids,swap,id),trades,pool[swap].name+' og '+pool[id].name+' har byttet plass');select(id)}setSwap(0);return}
  setDetail(false);select(id);if(window.matchMedia('(max-width: 880px)').matches)open('profile')
 }
 function canSwap(id:number){return !!swap&&id!==swap&&validate(replace(ids,swap,id),pool)&&(bench.includes(swap)||bench.includes(id))}
 function setSwapMode(id:number){open('');if(view==='fixtures')setView('pitch');setSwap(id);if(view==='pitch'&&window.innerWidth<=880)document.getElementById('board')?.scrollIntoView({block:'start'})}
 function compareTo(p?:Player,id?:number){
  const from=id||((p&&(!mine||own.pos!==p.pos))?ids.filter(i=>pool[i].pos===p.pos&&!trades.some(t=>t.inc===i)).sort((a,b)=>xp(a)-xp(b))[0]:own.id)||ids.find(i=>pool[i].pos===p?.pos)||own.id;
  setMine(from);setCompare(p?.id||0);setEditQ('');navigate(2)
 }
 function simulate(){
  if(!other||!available(other)||own.pos!==other.pos||trades.some(t=>t.inc===own.id)||closed)return;
  const op={out:own.id,inc:other.id};update(replace(ids,op.out,op.inc),[...trades,op],'Byttet er simulert i runde '+week);
  select(op.inc);setCompare(0);setMine(0);navigate(3)
 }
 function drop(t:Trade){update(replace(ids,t.out,t.inc),trades.filter(s=>s!==t),'Simulert bytte fjernet')}
 function mark(id:number,mode:string){
  if(book.owners.has(id)||league.locked.includes(id))return;
  const ownership={...plan.ownership};if(mode==='unknown')delete ownership[id];else ownership[id]={mode:mode==='free'?'free':'taken',week:current,checkedAt:Date.now()};
  commit({...plan,ownership},pool[id].name+(mode==='free'?' er markert som ledig':mode==='taken'?' er markert som eid av andre':' har ukjent eierstatus'),true)
 }
 function baseChange(next:number[]){
  const ownership={...plan.ownership};
  for(const id of [...plan.base,...next])delete ownership[id];
  commit({...plan,custom:true,base:next,ownership,rounds:{}},'Troppen er oppdatert',true);select(next.includes(411)?411:next[0]);setCompare(0);setMine(0);navigate(0)
 }
 function match(p:Player,q:string){return norm(p.name+' '+full(p)+' '+team(p).short+' '+team(p).name).includes(norm(q))}
 function badge(t:ReturnType<typeof team>,size=21){return <img src={assetUrl('/badges/'+t.code+'.png')} alt={t.name} width={size} height={size} className="crest"/>}
 function kit(p:Player){return <img className="kit" src={assetUrl('/shirts/'+team(p).code+(p.pos===1?'_1':'')+'.webp')} alt=""/>}
 function name(p:Player,info?:string){
  return <span className="identity">{kit(p)}<span><strong>{p.name} {flag(p)&&<TriangleAlert size={14} className={p.status==='d'?'yellow':'red'}/>}</strong><small>{info||team(p).short+' · '+positions[p.pos]}</small></span></span>
 }
 function fixture(p:Player,w=week){
  const g=matches(p,w);
  return g.length?g.map(f=>f.opp.short+' ('+(f.home?'H':'B')+')').join(' · '):'Kampfri'
 }
 function calendar(p:Player){
  const fixtures=games(data,p.team,week)
  return <div className="matches selectedMatches"><div className="weekMatch">
   {fixtures.length?fixtures.map(f=><div className={'game diff'+f.diff} key={f.opp.id} title={(f.home?'Hjemme mot ':'Borte mot ')+f.opp.name+' · '+date(f.date)+' · Vanskelighet '+f.diff+'/5'}>
    {badge(f.opp,23)}<span>{f.opp.name} <em>({f.home?'H':'B'})</em></span></div>):<div className="game">Fri</div>}
  </div></div>
 }
 function ownerSelect(p:Player){
  if(book.owners.has(p.id)||league.locked.includes(p.id)||book.fresh&&league.free.includes(p.id)&&plan.ownership[p.id]?.mode!=='taken'){
   const mode=confirmed(p.id)
   return <span title={reason(p)} className={'ownerBadge '+mode}>{mode==='free'?<Check size={14}/>:null}{ownedName(p)||(mode==='locked'?'Låst':'Ledig')}</span>
  }
  return <Select cls={'owner '+confirmed(p.id)} label={'Eierstatus for '+p.name} value={confirmed(p.id)} onChange={v=>mark(p.id,v)}><option value="unknown">Uavklart</option><option value="free">Ledig</option><option value="taken">Eid av andre</option></Select>
 }
 function pitch(eleven:number[],reserves:number[]){
  return <>
   <div className="pitch matchPitch"><Turf/>{[1,2,3,4].map(k=>{
    const row=eleven.filter(id=>pool[id].pos===k)
    return <div className={'pitchRow pos'+k+' count'+row.length} key={k}>{row.map(id=>node(id))}</div>
   })}</div>
   <div className="bench"><div className="benchHeading">Benk</div><div className="reserves">{reserves.map((id,i)=>node(id,i))}</div></div>
  </>
 }
 function node(id:number,benchIndex?:number){
  const p=roundPool[id],active=archived?archiveFocus?.id===id:(swap||focus.id)===id, possible=!archived&&canSwap(id);
  const props=matchProps(p),desc=matchText(props)||fixture(p,week)
  return <div className="playerTile" key={id}><button aria-label={p.name+', '+desc+(!archived&&flag(p)?', '+status(p):'')+(benchIndex!==undefined?', benk':'')} title={full(p)+' · '+team(p).name+' · '+desc} onClick={()=>pick(id)} aria-pressed={active} disabled={!archived&&!!swap&&!possible&&!active} className={'player '+(active?'active ':'')+(possible?'possible ':'')+(benchIndex!==undefined?'reserve ':'')}>
   <span className="jersey">{kit(p)}{!archived&&flag(p)&&<span className={'flag '+(p.status==='d'?'doubt':'')}><span>!</span></span>}{!archived&&trades.some(t=>t.inc===id)&&<span className="in"><ArrowLeftRight size={12}/></span>}{possible&&<span className="switch"><ArrowUpDown size={15}/></span>}</span>
   <span className="tag"><strong>{p.name}</strong><PitchMatch {...props} club={p.team} partial={!!data.partial||!frames.length} week={week} expected={archived?archive?.playerForecast?.ratings[id]:xp(id)} locked={archived} roundActual={day?.totals[id]} forecastStale={!archived&&(stale||offline||!!data.partial)}/></span>
   {benchIndex!==undefined&&<span className="benchNo">{benchIndex===0?'K':benchIndex}</span>}
  </button>
  <button type="button" className="playerInfo" aria-label={`${archived?'Poeng og kampinfo':'Forventede poeng'} for ${p.name}, runde ${week}`} aria-haspopup="dialog" onClick={()=>{setPointPlayer(id);open('points')}}><Info size={16} aria-hidden="true"/></button>
  </div>
 }
 function profile(p:Player){
  const prediction=stats[p.id], cup=prediction.cup;
  return <article className="card profile">
   <div className="portrait">
    <div className="profileText"><div className="club">{badge(team(p),24)}{team(p).name}<span>·</span>{positions[p.pos]}</div>
    <div className={'titleName '+(p.name.length>10?'long':'')}><span>{p.first===p.name?'':p.first.split(' ')[0]}</span><h2>{p.name}</h2></div>
    <div className={'fitness '+(flag(p)?p.status==='d'?'warn':'hurt':'')}>{flag(p)?<TriangleAlert size={15}/>:<Check size={15} strokeWidth={3}/>}{status(p)}{p.status==='d'&&p.chance!==null?' · '+p.chance+' %':''}</div></div>
    <PlayerPortrait key={p.code} code={p.code} name={full(p)} fallback={<div className="bigshirt">{kit(p)}</div>}/>
   </div>
   <div className="profileInner">
    <MatchDetails {...matchProps(p)} week={week}/>
    <div className="stats"><div><span>Form</span><b>{num(p.form)}</b></div><div><span>Forv. min </span><b>{stats[p.id].mins}</b></div><div><span>Forv. poeng R{week}</span><b className="accent">{num(xp(p.id))}</b></div></div>
    <div className="subHead"><h3>Kamper i runde {week}</h3><button aria-label="Forklaring av kampfarger og prognoser" onClick={()=>open('sources')}><Info size={16}/></button></div>
    {calendar(p)}
    {cup&&<aside className="cupSignal" aria-label="Cupsignal">
     <div><strong>Cupsignal</strong><span>{prediction.cupMinutes?'+'+prediction.cupMinutes+' min i anslaget':'Ingen endring i anslaget'}</span></div>
     <p>{cup.competition} mot {cup.opponent} · {new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'short',timeZone:'Europe/Oslo'}).format(new Date(cup.date))}</p>
     <p>{cup.started?'Startet':'Innbytter'}{cup.minutes!==null?' · '+cup.minutes+' min':''}{cup.goals!==null&&cup.goals>0?' · '+cup.goals+' mål':''}{cup.assists!==null&&cup.assists>0?' · '+cup.assists+' assist':''}</p>
     <small>{cup.lowerDivision?'Motstand utenfor Premier League vektes ned. ':''}Dette er ikke PL-poeng eller bekreftet laguttak. <a href={cup.source} target="_blank" rel="noreferrer">Kamprapport</a></small>
    </aside>}
    {flag(p)&&p.news&&<div className="news">{p.news}</div>}
    <button className="textButton detail" onClick={()=>setDetail(!detail)} aria-expanded={detail}>{detail?'Skjul statistikk':'Vis mer statistikk'}{detail?<ChevronUp size={16}/>:<ChevronDown size={16}/>}</button>
    {detail&&<div className="more"><strong>{full(p)}</strong><span>{p.minutes} min · {p.starts} starter · {p.points} poeng</span><span>Minutter i R{data.history.join(', R')||'–'}</span><strong>{p.recent.map(m=>m??'–').join(' · ')||'Ikke tilgjengelig'}</strong><small>Poeng og form kan endres under runden.</small></div>}
    {ids.includes(p.id)&&<div className="actions"><button className="btn secondary" onClick={()=>setSwapMode(p.id)}><ArrowUpDown size={17}/>Bytt plass</button><button className="btn primary" onClick={()=>compareTo(undefined,p.id)}><Columns2 size={17}/>Sammenlign</button></div>}
   </div>
  </article>
 }
 function roundProfile(p:Player){
  if(!archive||!day)return null
  const row=archive.lineup.find(x=>x.id===p.id)
  if(!row)return null
  const performance=roundPlayerPerformance(day,p,archive.report.final)
  const role=row.position<=11?'Startellever':row.position===12?'Reservekeeper':'Benk '+(row.position-12)
  const info=()=>{setPointPlayer(p.id);open('points')}
  return <article className="card profile" aria-label={p.name+' – spillerdetaljer runde '+week}>
   <div className="portrait">
    <div className="profileText"><div className="club">{badge(team(p),24)}{team(p).name}<span>·</span>{positions[p.pos]}</div>
     <div className={'titleName '+(p.name.length>10?'long':'')}><span>{p.first===p.name?'':p.first.split(' ')[0]}</span><h2>{p.name}</h2></div>
     <div className="fitness"><Check size={15}/>{role} · R{week}</div>
    </div>
    <PlayerPortrait key={p.code} code={p.code} name={full(p)} fallback={<div className="bigshirt">{kit(p)}</div>}/>
   </div>
   <div className="profileInner">
    <MatchDetails {...matchProps(p)} week={week}/>
    <div className="stats">
     <div><span>Kamper</span><b>{performance.played}/{performance.matches.length}</b></div>
     <div><span>Spilte min.</span><b>{performance.minutes??'–'}</b></div>
     <div><span>{archive.report.final?'Poeng':'Poeng hittil'} R{week}</span><b className="accent">{performance.points??'–'}</b></div>
    </div>
    <div className="subHead"><h3>Poeng og kampinfo</h3><button aria-label={'Forklaring av poeng i runde '+week} onClick={info}><Info size={16}/></button></div>
    <p className="roundPlayerNote">{archive.report.final?'FPLs avsluttede runde.':failed?'Viser sist hentede kampdata.':performance.played?'Foreløpige poeng fra FPL Draft.':'Venter på første kamp i runden.'} Laguttaket er låst.</p>
    <button className="textButton detail" onClick={()=>setDetail(!detail)} aria-expanded={detail}>{detail?'Skjul statistikk':'Vis mer statistikk'}{detail?<ChevronUp size={16}/>:<ChevronDown size={16}/>}</button>
    {detail&&<div className="more"><strong>{full(p)}</strong><small>Sesongstatistikk per siste oppdatering (ikke historisk rundedata)</small><span>{p.minutes} min · {p.starts} starter · {p.points} poeng</span><span>Form nå: {num(p.form)}</span></div>}
   </div>
  </article>
 }
 function roundPoints(p:Player){
  if(!archive||!day)return null
  const performance=roundPlayerPerformance(day,p,archive.report.final)
  const expected=archive.playerForecast?.ratings[p.id]
  const diff=playerForecastComparison(performance.matches,performance.points,expected)
  return <Modal title={p.name+' · Runde '+week} close={()=>open('')}>
   <section className="forecastSheet" aria-label="Poengforklaring for valgt runde">
    <div className="forecastHero"><span>{archive.report.final?'Faktiske poeng':'Poeng hittil'}</span><strong>{performance.points===null?'–':performance.points+' p.'}</strong></div>
    {typeof expected==='number'&&<div className="forecastHero"><span>FP før fristen{diff!==null?' · Avvik '+delta(diff)+' p.':''}</span><strong>{num(expected)} p.</strong></div>}
    <MatchDetails {...matchProps(p)} week={week}/>
    <p className="forecastNote">{archive.report.final?'Poengene er fra FPLs avsluttede runde.':'Poengene er foreløpige. Bonus og poeng kan korrigeres frem til runden er ferdig.'} FP, hvis vist, ble lagret før fristen. Avviket sammenligner faktiske rundepoeng med anslaget først etter at alle spillerens kamper i runden er ferdige.</p>
    <p className="forecastNote">Detaljert poengfordeling: <a href={'https://draft.premierleague.com/en/entry/'+entryID+'/event/'+week} target="_blank" rel="noreferrer">Se runde {week} i FPL Draft</a>.</p>
   </section>
  </Modal>
 }
 function column(p:Player){
  return <div className="compareOverview"><div>{kit(p)}</div><h2>{p.name}</h2><span>{team(p).name} · {positions[p.pos]}</span><small>{full(p)}</small></div>
 }
 const availRows=data.players.filter(p=>!plan.base.includes(p.id)&&(!pos||p.pos===pos)&&match(p,query)&&(
  filter==='all'||filter==='check'&&confirmed(p.id)==='unknown'||filter==='locked'&&confirmed(p.id)==='locked'||
  filter==='fit'&&available(p)&&!flag(p)||filter==='free'&&available(p)||filter==='taken'&&confirmed(p.id)==='taken')).sort((a,b)=>sort==='form'?b.form-a.form:sort==='min'?stats[b.id].mins-stats[a.id].mins:sort==='points'?b.points-a.points:xp(b.id)-xp(a.id));
 const names=bulk.split(/[\n,;]+/).map(s=>s.trim()).filter(Boolean);
 const resolved=names.map(n=>{const a=data.players.filter(p=>!plan.base.includes(p.id)&&!book.owners.has(p.id)&&!league.locked.includes(p.id)&&[p.name,full(p),p.name+' '+team(p).short].some(s=>norm(s)===norm(n)));return a.length===1?a[0]:null});
 function impact(before:number[],after:number[]){
  const rows=effect(data,before,after,week)
  if(!rows.length)return null
  const deltaAll=rows.reduce((a,r)=>a+r.gain,0)
  return <div className="impact">
    <div className="impactHead"><h3>Beste ellever</h3><b className={deltaAll>=0?'positive':'red'}>{delta(deltaAll)} p. totalt</b></div>
    <p>Anslag med optimal formasjon før og etter {tab===3?'hele bytteplanen':'byttet'}.</p>
    <div className="weeks">{rows.map(r=><div key={r.w}><small>Runde {r.w}</small><strong className={r.gain>0?'positive':r.gain<0?'red':''}>{delta(r.gain)} p.</strong><small>{num(r.original)} til {num(r.estimated)}</small></div>)}</div>
  </div>
 }
 const analysis=useMemo(()=>tab===3&&!trades.some(t=>!validTrade(t))?planAnalysis(data,plan.base,trades,week):null,[tab,data,plan.base,trades,week,book])
 const candidates=data.players.filter(p=>p.pos===own.pos&&available(p)).sort((a,b)=>xp(b.id)-xp(a.id));
 function goWaivers(pos=0){setRoom(null);show(35);setFilter(book.fresh||free.some(p=>!pos||p.pos===pos)?'free':'check');setPos(pos);search('');navigate(1)}
 function chooseImport(){setImportError(false);open('import')}
 function loadJson(s:string){if(!importDraft(s)){setImportError(true);return}open('');notify('Draft-data er lastet inn på denne enheten')}
 function refresh(){refreshMatches(i=>i+1);reload().then(ok=>notify(ok==='all'?'Liga og spillerdata er oppdatert':ok==='players'?'Spillertall oppdatert. Beholder lagret liga.':'Viser sist hentede FPL-data. Du kan importere data under Kilder.'));void save()}
 function listRow(id:number,i:number){const p=pool[id];return <button key={id} disabled={!!swap&&!canSwap(id)&&id!==swap} className={'listRow '+((swap||focus.id)===id?'chosen':'')} onClick={()=>pick(id)}>{name(p,i>=11?'Benk '+(i===11?'K':i-11)+' · '+team(p).short:'')}<span>{fixture(p,week)}</span><span>{num(p.form)}</span><span>{stats[id].mins}</span><strong>{num(xp(id))}</strong></button>}
 function boardViews(){return (
     <div className="seg boardViews" role="group" aria-label="Lagvisning">
      <button aria-pressed={view==='pitch'} onClick={()=>{setView('pitch');setSwap(0)}}><FieldIcon size={17}/><span>Bane</span></button>
      <button aria-pressed={view==='list'} onClick={()=>{setView('list');setSwap(0)}}><LayoutList size={17}/><span>Liste</span></button>
      <button aria-pressed={view==='fixtures'} onClick={()=>{setView('fixtures');setSwap(0)}}><CalendarDays size={17}/><span>Kamper</span></button>
     </div>
 )}
 return <PitchTime initial={now}>
 <header><div className="wrap bar">
  <button className="brand" onClick={()=>{setKissBeat(i=>i+1);navigate(0)}}><KuromiMark key={kissBeat} className="coquetteMark"/><svg className="defaultMark" width="38" height="34" viewBox="0 0 46 36" fill="currentColor" aria-hidden="true"><path d="M12 2H30C53 2 46 34 24 34H4L9 14H20L17 24H25C33 24 37 12 28 12H9Z"/><path d="M3 2h6L6 12H0z"/></svg><span className="brandWord">Draftrommet</span></button>
  <nav aria-label="Draftrommet">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={t} className={tab===i?'on':''} aria-current={tab===i?'page':undefined} onClick={()=>i===1?goWaivers():navigate(i)}><Icon size={19}/>{t}{i===3&&!archived&&!!trades.length&&<b>{trades.length}</b>}</button>})}</nav>
  <div className="right"><button className="appearanceTrigger" aria-label="Farger og stil" aria-haspopup="dialog" onClick={()=>open('appearance')}><Palette size={19} aria-hidden="true"/></button><button className="bell" aria-label={'Varsler, '+unread.length+' uleste'} onClick={()=>open('alerts')}>{unread.length?<BellRing size={20}/>:<Bell size={20}/>}{!!unread.length?<b>{unread.length}</b>:!!warnings.length&&<i/>}</button><button className="sync"  onClick={()=>open('prefs')}>{sync==='Lagret'?<SavedCheck/>:<CloudOff size={17}/>}<span>{sync}</span></button><button className="avatar" aria-label="Mine innstillinger" onClick={()=>open('prefs')}>DR</button></div>
 </div></header>
 <main className="wrap" data-flower-view={flowerViews[tab]}>
  {league.demo&&<div className="banner">Demodata – ikke bekreftet FPL-lag. Venter på oppdaterte ligadata.</div>}
  <div className="lineTop flowerSurface">
   <PageFlowers design={roundFlowers[tab]??'sweep'} region="round"/>
   <div className="round"><div className="roundPicker">
    <h1>Runde <span>{week}</span></h1><ChevronDown size={18} aria-hidden="true"/>
    <select value={week} aria-label="Velg runde" onChange={e=>pickWeek(Number(e.currentTarget.value))}>
     {data.weeks.map(w=><option key={w.id} value={w.id}>Runde {w.id}{w.finished?' · Ferdig':Date.parse(w.deadline)<=now?' · Pågår':w.id===current?' · Planlegg':''}</option>)}
    </select>
   </div><div className="arrows"><button aria-label="Forrige runde" disabled={week<=1} onClick={()=>pickWeek(week-1)}><ChevronLeft size={19}/></button><button aria-label="Neste runde" disabled={week>=38} onClick={()=>pickWeek(week+1)}><ChevronRight size={19}/></button></div></div>
   {archived?<div className="dates roundStatus">
    <span>{archive?.report.final?'Ferdigspilt':!day?'FPL Draft':day.matches.some(m=>m.phase==='live')&&!failed?'Live':'Pågår'}
     {day&&!archive?.report.final&&<> · {day.matches.filter(m=>m.phase==='done').length} av {day.matches.length} kamper ferdige</>}</span>
    {current>week&&<button className="textButton nextPlan" onClick={()=>pickWeek(current)}>Planlegg R{current}<ChevronRight size={16}/></button>}
   </div>:<div className="dates"><div className="deadline"><Clock3 size={18}/><div><small>Waiverfrist</small><strong>{date(when.waiver)}</strong>{deadlineStatus(when.waiver,now)&&<em className="deadlineSoon">Frist innen 24 t</em>}</div></div>
    <div className="deadline"><CalendarDays size={18}/><div><small>Lagfrist</small><strong>{date(when.deadline)}</strong>{deadlineStatus(when.deadline,now)&&<em className="deadlineSoon">Frist innen 24 t</em>}</div></div></div>}
   <div className="tools"><button className="btn secondary" title="Spillerdata fra FPL Draft" disabled={busy} onClick={refresh} aria-label="Oppdater data"><RefreshCw size={17} className={busy?'spin':''}/><span>Oppdater data</span></button></div>
  </div>
  {archived?<RoundArchive key={week} week={week} name={me.name} pool={roundPool} teams={teams} result={archive} stale={failed}
   retry={()=>refreshMatches(n=>n+1)} view={view} controls={boardViews()} pick={pick}
   renderPitch={lineup=>pitch(lineup.slice(0,11),lineup.slice(11))}
   profile={archiveFocus&&roundPool[archiveFocus.id]?roundProfile(roundPool[archiveFocus.id]):null}/>:<>
  {week===current&&tip&&modal!=='alerts'&&<button className="newsTip" aria-live="polite" onClick={()=>open('alerts')}><BellRing size={18}/><span>{tip.title} · {tip.body}</span><b>{unread.length>1?'+'+(unread.length-1):'Vis'}</b></button>}
  {stale&&<div className="banner"><TriangleAlert size={18}/><span>Viser lagrede data fra {date(data.date,false)}. <button className="textButton" onClick={chooseImport}>Importer fra FPL</button></span></div>}
  {plan.custom&&<div className="banner"><UsersRound size={17}/>Manuell tropp er aktiv. <button className="textButton" onClick={()=>open('reset')}>Bruk FPL-troppen</button></div>}
  {!book.fresh&&(tab===1||tab===2||tab===3)&&<div className="banner"><TriangleAlert size={17}/><span>Eierlisten er utløpt. Oppdater data før du velger waivers.</span></div>}
  {trades.some(t=>!validTrade(t))&&<div className="banner"><TriangleAlert size={18}/>En spiller i bytteplanen er ikke bekreftet ledig.</div>}
  {tab===3&&<SquadStatus league={league} feed={feed} fresh={book.fresh} busy={busy} pool={pool} planIds={ids} week={week}/>}
  {tab===0&&<div className="layout">
   <section className="card board" id="board">
    <div className="boardHeader">
     <div className="boardContext planContext">
      <span><strong>Planlagt lag · R{week}</strong>{!stale&&!trades.some(t=>!validTrade(t))&&<span className="boardXp"> · <b>{num(total(ids))} forv. p.</b></span>}</span>
      <InfoNote label="Om planen og FPL-laget">
       <p>Klokken teller ned til klubbens avspark. FP er forventede poeng for valgt runde, ikke faktiske poeng. FP* betyr at prognosen bygger på lagrede eller ufullstendige data. Når kampen starter, vises hjemmelaget først, kampminutt og spillerens poeng i akkurat den kampen. Trykk på spilleren for å se alle kampene i runden.</p>
       <p>FPL publiserer laguttaket etter fristen. Frem til da ser du planen for runde {week}. Endringene dine lagres her og sendes ikke til FPL.</p>
       {!!squad.onlyFpl.length&&<p>Bare i FPL: {squad.onlyFpl.map(id=>pool[id]?.name||id).join(', ')}.</p>}
       {!!squad.onlyPlan.length&&<p>Bare i planen: {squad.onlyPlan.map(id=>pool[id]?.name||id).join(', ')}.</p>}
      </InfoNote>
     </div>
    </div>
    <div className="boardBar">
     {boardViews()}
     {view!=='fixtures'&&<div className="boardActions">
      <button className="btn auto" disabled={trades.some(t=>!validTrade(t))} onClick={()=>open('auto')}>Foreslå ellever</button>
     </div>}
    </div>
    {swap!==0&&<div className="swapMsg"><ArrowUpDown size={18}/><span>Velg hvem som skal bytte plass med <b>{pool[swap].name}</b></span><button onClick={()=>setSwap(0)}>Avbryt</button></div>}
    {view==='fixtures'?<FixtureTable data={data} pool={pool} week={week} start={start} bench={bench} onPlayer={pick}/>:
     view==='pitch'?pitch(start,bench):<div className="list"><div className="listRow rowTitles"><span>Spiller</span><span>Kamp</span><span>Form</span><span title="Forventede minutter">Min.*</span><span title="Forventede poeng">P.*</span></div>{start.map(listRow)}<h3>Benk</h3>{bench.map((id,i)=>listRow(id,i+11))}<small>* Prognose for valgt runde</small></div>}
   </section>
   <aside><div className="sideProfile">{profile(focus)}</div>
    <article className="card health">
      <button className="miniLeague" onClick={()=>navigate(4)}><Trophy size={18}/><strong>{me.name}</strong><span>{me.rank}. plass · {me.points} p.</span><ChevronRight size={16}/></button>
     <div className="healthHead"><h2>Lagstatus</h2><span className="number">{issue.length+low.length}</span></div>
     {issue.map(p=><button key={p.id} className="alertRow" onClick={()=>pick(p.id)}><span className={'alertIcon '+(p.status==='d'?'caution':'')}><TriangleAlert size={19}/></span><span><strong>{p.name}</strong><small>{status(p)}{p.chance!==null?' · '+p.chance+' % spillsjanse':''}</small></span><ChevronRight size={17}/></button>)}
     {low.map(p=><button key={p.id} className="alertRow" onClick={()=>pick(p.id)}><span className="alertIcon caution"><Clock3 size={19}/></span><span><strong>{p.name}</strong><small>{stats[p.id].mins} forventede minutter</small></span><ChevronRight size={17}/></button>)}
     {!(issue.length+low.length)&&<p>Ingen flagg eller lav forventet spilletid.</p>}
     <button className="estimate" disabled={trades.some(t=>!validTrade(t))} onClick={()=>open('auto')}>Forventede poeng <b>{num(total(ids))}</b></button>
    </article>
   </aside>
  </div>}
  {tab===0&&<ForecastAccuracy key={week}/>}
  {tab===1&&<section className="card pagePanel">
   <div className="heading flowerSurface"><PageFlowers design="garden" region="section"/><div><h2>Waivers</h2><p>{me.name} har {me.priority}. prioritet av {league.sides.length} lag. {label}.</p></div>
    {book.fresh?<button className="btn secondary" onClick={()=>navigate(4)}><Trophy size={17}/>Vis liga</button>:<button className="btn secondary" onClick={()=>{paste('');open('paste')}}><ClipboardPaste size={17}/>Lim inn ledige</button>}</div>
   <div className="swapNav"><button aria-pressed={!room} onClick={()=>setRoom(null)}><UsersRound size={17}/>Waiverliste</button><button aria-pressed={!!room} onClick={()=>{if(!room)setRoom({})}}><ArrowLeftRight size={17}/>Spillerbytter</button></div>
   {room?<SwapRoom league={league} data={data} pool={pool} now={now} week={week} custom={!!plan.custom} stamp={date} refresh={refresh} busy={busy} name={name} start={room}/>:<>
   {!!suggestions.length&&<div className="shortList">
     <div className="shortHeading"><h3>Bytteforslag</h3><span className="roundRange">R{week}{week<38?'–'+Math.min(week+2,38):''}</span><InfoNote label="Slik beregnes bytteforslag"><p>Forslagene viser forventede ekstrapoeng for beste ellever og testes ett om gangen. Legg dem i Bytteplan for å se samlet effekt.</p><button className="textButton" onClick={()=>open('sources')}>Se formelen</button></InfoNote></div>
     <div className="sugGrid">{suggestions.map(t=><button className="sug" key={t.inc} onClick={()=>compareTo(pool[t.inc],t.out)}>{kit(pool[t.inc])}<span><strong>{pool[t.inc].name}</strong><small>For {pool[t.out].name}</small></span><b>{delta(t.gain)} p.</b><ChevronRight size={15}/></button>)}</div>
   </div>}
   <WaiverQueue key={week} data={data} pool={pool} ids={ids} outIds={ids.filter(id=>!trades.some(t=>t.inc===id))} free={free.filter(p=>league.free.includes(p.id)&&confirmed(p.id)==='free')} week={week} allowed={fromServer&&!stale&&!closed&&!trades.some(t=>!validTrade(t))} waiverPassed={Date.parse(when.waiver)<=now} inspect={(inc,out)=>compareTo(pool[inc],out)}/>
   <div className="segments marketTabs">{[['free','Ledige ('+free.length+')'],['fit','Uten flagg'],['taken','Eid av andre'],...(incomplete?[['check','Uavklart']]:[]),...(league.locked.length?[['locked','Låst']]:[]),['all','Alle spillere']].map(([key,title])=><button key={key} aria-pressed={filter===key} onClick={()=>{setFilter(key);show(35);search('')}}>{title}</button>)}</div>
   <div className="controls"><SearchField value={query} onChange={v=>{search(v);if(v&&filter==='check')setFilter('all');show(35)}}/><Select label="Posisjon" value={pos} onChange={v=>setPos(+v)}>{positions.map((s,i)=><option key={s} value={i}>{i===0?'Alle posisjoner':s}</option>)}</Select>{filter!=='check'&&<Select label="Sorter etter" value={sort} onChange={setSort}><option value="xp">Forv. poeng</option><option value="min">Forv. minutter</option><option value="form">Form</option><option value="points">Sesongpoeng</option></Select>}</div>
   {filter==='check'&&<p className="explain"><Info size={18}/>Status må kontrolleres på nytt. Sjekk <a href="https://draft.premierleague.com/transactions" target="_blank" rel="noreferrer">FPL Draft</a> før du merker dem som ledige.</p>}
   <p className="marketNotes">{book.fresh?league.free.length+' uten eier i ligaen. Listen «Ledige» utelater utilgjengelige spillere, egen tropp og simulerte kjøp.':'Den lagrede eierlisten er kun til orientering.'} {week!==current?'Eierskap kan endre seg før valgt runde.':''}</p>
   <div className="candidates">
    <div className="candidate rowTitles"><span>Spiller</span><span>Form</span><span>Forv. min</span><span>Forv. p.</span><span>Runde {week}</span><span>Status</span><span>Eierskap</span><span/></div>
    {availRows.slice(0,limit).map(p=><div className="candidate" key={p.id}>{name(p)}<span><small>Form</small>{num(p.form)}</span><span><small>Forv. min</small>{stats[p.id].mins}</span><span><small>Forv. p.</small>{num(xp(p.id))}</span><span><small>R{week}</small>{fixture(p)}</span><span className={flag(p)?'yellow':''} title={p.news}>{status(p)}</span>{ownerSelect(p)}<button className="btn secondary" aria-label={'Sammenlign '+p.name} onClick={()=>compareTo(p)}><Columns2 size={16}/>Sammenlign</button></div>)}
   </div>
   {!availRows.length&&<div className="empty"><UsersRound size={32}/><h3>{filter==='free'?'Ingen bekreftede ledige spillere':'Ingen treff i dette utvalget'}</h3><p>Prøv et annet søk eller se hele spillerlisten.</p><button className="btn secondary" onClick={()=>{setPos(0);search('');setFilter('all')}}>Se alle spillere</button></div>}
   {limit<availRows.length&&<button className="btn secondary moreBtn" onClick={()=>show(limit+35)}>Vis flere ({availRows.length-limit})</button>}
   </>}
  </section>}
  {tab===2&&<section className="card pagePanel">
   <div className="heading flowerSurface"><PageFlowers design="sweep" region="section"/><div><h2>Sammenlign spillere</h2><p>Velg én fra troppen og en spiller i samme posisjon. Bare bekreftet ledige spillere kan byttes inn.</p></div></div>
   <div className="picks"><label>Fra mitt lag<Select label="Fra mitt lag" value={own.id} onChange={v=>{setMine(+v);if(pool[+v].pos!==own.pos)setCompare(0)}}>{ids.map(id=><option value={id} key={id}>{pool[id].name} · {positions[pool[id].pos]}</option>)}</Select></label>
    <label>{other&&ownedName(other)?'Spiller i ligaen':'Waiver-kandidat'}<button className="btn secondary" onClick={()=>{setEditQ('');open('choose')}}>{other?other.name:'Velg spiller'}<ChevronDown size={17}/></button></label></div>
   {other?<><div className="comparison">
    <div className="versus">{column(own)}<b>VS</b>{column(other)}</div>
    <div className="metric ownerRow"><span>Min tropp</span><span>Eierskap</span>{ownerSelect(other)}</div>
    <div className="compareDecision">
     <h3>Prognose for runde {week}</h3>
    <div className="metric"><b>{stats[own.id].mins}</b><span>Forv. minutter</span><b>{stats[other.id].mins}</b></div>
    <div className="metric big"><b>{num(xp(own.id))}</b><span>Forv. poeng</span><b>{num(xp(other.id))}</b></div>
    {available(other)&&!closed&&!trades.some(t=>t.inc===own.id)&&impact(ids,replace(ids,own.id,other.id))}
    <div className="simActions"><span>Spillerforskjell R{week} <strong>{delta(xp(other.id)-xp(own.id))} p.</strong></span><button className="btn primary" disabled={!available(other)||trades.some(t=>t.inc===own.id)||closed||own.pos!==other.pos} onClick={simulate}><ArrowLeftRight size={18}/>Simuler bytte</button></div>
    {book.owners.has(other.id)&&confirmed(other.id)==='taken'&&league.squad.includes(own.id)&&<button className="btn secondary" onClick={()=>{setRoom({from:own.id,to:other.id});navigate(1)}}><ArrowLeftRight size={16}/>Vurder spillerbytte</button>}
    {(!available(other)||trades.some(t=>t.inc===own.id))&&<p>{trades.some(t=>t.inc===own.id)?'Fjern det forrige byttet for denne spilleren først.':reason(other)+'. Waiverbytte er sperret.'}</p>}
    </div>
    <details className="compareDetails"><summary>Terminliste og FPL-statistikk</summary>
    <h3><CalendarDays size={18}/>Terminliste</h3>{[week,week+1,week+2].filter(w=>w<=38).map(w=><div className="metric" key={w}>{[own,other].map((p,i)=><div key={p.id} className={'pairGame '+(i?'r':'l')}>{games(data,p.team,w).map(g=><span key={g.opp.id} className={'diff'+g.diff}>{badge(g.opp,20)}{g.opp.short} ({g.home?'H':'B'})</span>)}{!games(data,p.team,w).length&&'Kampfri'}</div>)}<span>Runde {w}</span></div>)}
    <h3><ShieldCheck size={18}/>Registrert hos FPL Draft</h3>
    {([['Form',num(own.form),num(other.form)],['Sesongpoeng',own.points,other.points],['Starter',own.starts,other.starts],['Minutter',own.minutes,other.minutes],['Status',status(own),status(other)],['Min. per kamp',own.recent.map(m=>m??'–').join(' / ')||'–',other.recent.map(m=>m??'–').join(' / ')||'–']] as any[]).map(([k,l,r])=><div className="metric" key={k}><b>{l}</b><span>{k}</span><b>{r}</b></div>)}
    {(own.news||other.news)&&<div className="metric"><small>{own.news||'–'}</small><span>FPL-melding</span><small>{other.news||'–'}</small></div>}
    <div className="metric"><b>{own.chance??'–'}{own.chance!==null?' %':''}</b><span>FPL-spillsjanse R{current}</span><b>{other.chance??'–'}{other.chance!==null?' %':''}</b></div>
    </details>
   </div></>:<div className="empty"><Columns2 size={34}/><h3>{candidates.length?'Ledige spillere i samme posisjon':'Ingen ledige er bekreftet i '+positions[own.pos].toLowerCase()}</h3>
    {candidates.length?<div className="miniList">{candidates.slice(0,7).map(p=><button key={p.id} onClick={()=>setCompare(p.id)}>{name(p)}<span>{num(xp(p.id))} forv. p.</span></button>)}</div>:<p>Velg en spiller for å sjekke tallene eller oppdater ligadataene.</p>}
    <button className="btn secondary" onClick={()=>goWaivers(own.pos)}>Åpne waivers</button></div>}
  </section>}
  {tab===3&&<section className="card pagePanel">
   <div className="heading flowerSurface"><PageFlowers design="drift" region="section"/><div><h2>Bytteplan</h2><p>Runde {week} · Ingen bytter sendes til FPL</p></div><button className="btn primary" onClick={()=>goWaivers()}><Plus size={18}/>Nytt bytte</button></div>
   {analysis&&<section className="planReport" aria-label="Effekt på startelleveren">
    <div className="planReportTitle"><div className="planHeading"><h3>Forventet effekt</h3><InfoNote label="Slik leser du poengtabellen"><p>Vi velger beste lovlige ellever i hver runde. «Ekstra» er poengene dette byttet gir oppå byttene over. Flere spillere fra samme klubb kan påvirkes av samme kamp. Det gir ikke et eget poengtrekk.</p></InfoNote></div><strong className={analysis.steps.at(-1)?.overall!>0?'positive':analysis.steps.at(-1)?.overall!<0?'red':''}><span className="scoreIn" key={analysis.steps.at(-1)?.overall??0}>{delta(analysis.steps.at(-1)?.overall??0)} p.</span></strong></div>
    <div className="planTableScroll" tabIndex={0} role="region" aria-label="Poeng før og etter hvert bytte">
     <table className="planTable"><thead><tr><th scope="col">Oppsett</th>{analysis.weeks.map(r=><th scope="col" key={r.week}>R{r.week}</th>)}<th scope="col">Totalt</th><th scope="col">Ekstra</th></tr></thead>
     <tbody><tr><th scope="row">Uten bytter</th>{analysis.weeks.map(r=><td key={r.week}>{num(r.totals[0])}</td>)}<td>{num(analysis.totals[0])}</td><td>–</td></tr>
     {analysis.steps.map((t,i)=><tr key={t.out}><th scope="row">{pool[t.inc].name} inn<small>for {pool[t.out].name}</small></th>{analysis.weeks.map(r=><td key={r.week}>{num(r.totals[i+1])}</td>)}<td>{num(analysis.totals[i+1])}</td><td className={t.marginal>0?'positive':t.marginal<0?'red':''}>{delta(t.marginal)}</td></tr>)}</tbody></table>
    </div>
    {analysis.steps.slice(1).some(t=>t.marginal<0.5*analysis.weeks.length)&&<p className="materialNote">Minst ett ekstra bytte gir under 0,5 poeng per runde.</p>}
    <details className="clubExposure" open={analysis.exposures.some(e=>e.players.length>e.prior)||undefined}><summary>Flere spillere fra samme klubb</summary>
     {analysis.exposures.length?<ul>{analysis.exposures.map(e=><li key={e.week+'-'+e.team.id}><b>R{e.week} · {e.team.name}</b><span>{e.players.map(id=>pool[id].name).join(', ')}{e.prior!==e.players.length?' ('+e.prior+' før, '+e.players.length+' nå)':''}</span></li>)}</ul>:<p>Ingen av de beregnede elleverne har flere spillere fra samme klubb.</p>}
    </details>
   </section>}
   {trades.length?<><div className="tradeList">{trades.map(t=><div key={t.out} className="trade"><div><small>Ut</small>{name(pool[t.out])}</div><ArrowLeftRight size={22}/><div><small>Inn</small>{name(pool[t.inc])}</div><button className="btn secondary" onClick={()=>drop(t)}><Undo2 size={16}/>Angre</button>{!validTrade(t)&&<div className="recheck">Kontroller eierstatus {ownerSelect(pool[t.inc])}</div>}</div>)}</div>
    <div className="actions end"><button className="btn secondary" onClick={()=>navigate(0)}>Se på banen</button><button className="btn primary" disabled={trades.some(t=>!validTrade(t))} onClick={()=>open('apply')}>Bruk som manuell tropp</button></div></>:<div className="empty"><ClipboardList size={35}/><h3>Ingen simulerte bytter ennå</h3><button className="btn secondary" onClick={()=>goWaivers()}>Finn ledige spillere</button></div>}
   <LeaderChase data={data} pool={pool} league={league} base={plan.base} analysis={analysis} week={week} current={current} trades={trades.length} estimateOnly={!fromServer||stale||!!data.partial}/>
   {!!Object.keys(plan.rounds).length&&<div className="savedWeeks"><h3>Lagrede oppsett</h3>{Object.entries(plan.rounds).map(([w,l])=><button key={w} className="btn secondary" onClick={()=>{pickWeek(+w);navigate(0)}}>Runde {w} · {l.trades.length} {l.trades.length===1?'bytte':'bytter'}</button>)}</div>}
  </section>}
  {tab===4&&<LeaguePage league={league} week={week} data={data} nextWeek={closed?null:week} projectionSaved={!fromServer||offline||stale||!!data.partial} pool={pool} xp={xp} identity={name} fixture={fixture} inspect={p=>ids.includes(p.id)?compareTo(undefined,p.id):compareTo(p)} openWaivers={()=>goWaivers()} stamp={label}/>}
  </>}
  <footer className="flowerSurface"><PageFlowers design={footerFlowers[tab]??'garden'} region="footer"/><button onClick={()=>open('sources')}><Info size={16}/>Kilder og beregninger</button><span>{data.manual?'Importert':data.partial?'Delvis oppdatert':offline?'Lagret kopi av FPL Draft':'FPL Draft'} · {date(day?new Date(day.fetched).toISOString():data.date,false)} · Norsk tid</span></footer>
 </main>
 {modal==='appearance'&&<Modal title="Farger og stil" close={()=>open('')}><AppearanceOptions {...appearance}/><div className="actions end"><button className="btn primary" onClick={()=>open('')}>Ferdig</button></div></Modal>}
 {modal==='points'&&!archived&&pool[pointPlayer]&&<PlayerForecast player={pool[pointPlayer]} data={data} week={week} now={now} saved={stale||offline} status={status(pool[pointPlayer])} close={()=>open('')}/>}
 {modal==='points'&&archived&&archive?.lineup.some(p=>p.id===pointPlayer)&&roundPool[pointPlayer]&&roundPoints(roundPool[pointPlayer])}
 {modal==='profile'&&archived&&archiveFocus&&roundPool[archiveFocus.id]&&<Modal title="Spillerdetaljer" close={()=>open('')}>{roundProfile(roundPool[archiveFocus.id])}</Modal>}
 {modal==='profile'&&!archived&&<Modal title="Spillerdetaljer" close={()=>open('')}>{profile(focus)}</Modal>}
 {modal==='auto'&&!archived&&<Modal title="Foreslått ellever" close={()=>open('')}>
  <div className="summary"><div><small>Nåværende ellever</small><b>{num(total(ids))} p.</b></div><div><small>Foreslått ellever</small><b className="positive">{num(total(forecastIds))} p.</b></div></div>
  <p>Gyldig startellever med høyest beregnet poengsum i runde {week}. Prognosen tar hensyn til form, forventet spilletid, skader og motstand.</p>
  {forecastIds.slice(0,11).some(id=>!start.includes(id))?<><div className="changes"><span className="positive">Inn</span>{forecastIds.slice(0,11).filter(id=>!start.includes(id)).map(id=>pool[id].name).join(', ')}</div><div className="changes"><span className="red">Ut</span>{start.filter(id=>!forecastIds.slice(0,11).includes(id)).map(id=>pool[id].name).join(', ')}</div></>:<p>Du har allerede den foreslåtte startelleveren.</p>}
  <div className="changes"><span>Benk</span>{forecastIds.slice(11).map(id=>pool[id].name).join(', ')}</div>
  <div className="actions end"><button className="btn secondary" onClick={()=>open('')}>Avbryt</button><button className="btn primary" onClick={()=>{update(forecastIds,trades,'Forslaget er tatt i bruk');open('');setSwap(0)}}>Bruk forslag</button></div>
 </Modal>}
 {modal==='prefs'&&<Modal title="Mitt lag" close={()=>open('')}>
  <p>{me.name} · {league.name}. {label}. Planleggeren leser ligadata og sender ingen bytter eller laguttak til FPL.</p>
  <div className="menu">{!archived&&<button onClick={()=>open('clear')}><Undo2 size={19}/>Nullstill runde {week}</button>}{!archived&&<button onClick={()=>open('reset')}><History size={19}/>Bruk gjeldende FPL-tropp</button>}<button onClick={()=>open('sources')}><Info size={19}/>Kilder og beregninger</button></div>
  <p>{sync==='Lagret'?'Planen lagres på den private siden.':sync+'. Prøv å oppdatere data når nettet er tilgjengelig.'}</p>
 </Modal>}
 {modal==='choose'&&<Modal title="Velg spiller" close={()=>open('')}>
  <SearchField value={editQ} onChange={setEditQ}/>
  <p>{!editQ?'Viser kun spillere merket som ledige. Søk på navn for å sammenligne med øvrige spillere.':'Viser spillere i samme posisjon.'}</p>
  <div className="miniList chooseList">{(()=>{const group=editQ?data.players.filter(p=>p.pos===own.pos&&!ids.includes(p.id)&&!plan.base.includes(p.id)):candidates;
   const result=group.filter(p=>match(p,editQ)).sort((a,b)=>editQ?a.name.localeCompare(b.name):xp(b.id)-xp(a.id));
   return result.length?result.map(p=><button key={p.id} onClick={()=>{setCompare(p.id);open('')}}>{name(p)}<small>{reason(p)}</small></button>):<p>Ingen spillere funnet.</p>})()}</div>
 </Modal>}
 {modal==='paste'&&<Modal title="Lim inn ledige spillere" close={()=>open('')}>
  <p>Bruk navn fra den filtrerte listen over ledige spillere i FPL Draft. Skill navnene med komma eller linjeskift. Legg til klubbkode ved like navn.</p>
  <textarea value={bulk} onChange={e=>paste(e.target.value)} rows={5} placeholder={'Rudoni\nO.Dango\nThomas COV'} aria-label="Navn på ledige spillere"/>
  {names.length>0&&<p>Fant {resolved.filter(Boolean).length} av {names.length} navn. {resolved.includes(null)&&'Sjekk '+names.filter((_,i)=>!resolved[i]).join(', ')}</p>}
  <div className="actions end"><button className="btn secondary" onClick={()=>open('')}>Avbryt</button><button className="btn primary" disabled={!resolved.some(Boolean)} onClick={()=>{let ownership={...plan.ownership};for(const p of resolved)if(p)ownership[p.id]={mode:'free',week:current,checkedAt:Date.now()};commit({...plan,ownership},'Ledige spillere oppdatert',true);setPos(0);setFilter('free');search('');open('')}}>Merk treff som ledige</button></div>
 </Modal>}
 {['clear','apply','reset'].includes(modal)&&<Modal title={modal==='clear'?'Nullstille runden?':modal==='reset'?'Gjenopprette laget?':'Oppdatere troppen?'} close={()=>open('')}>
  <p>{modal==='clear'?'Dette fjerner simuleringene og laguttaket for runde '+week+'.':modal==='reset'?'Troppen kobles til FPL og bruker siste lag fra ligaen. Lagrede rundeoppsett, manuell eierstatus og simuleringer fjernes.':'Bruk «Oppdater data» etter et ekte bytte i Draft. Dette valget setter troppen i manuell modus med simuleringen som nytt utgangspunkt for alle runder. Tidligere rundeoppsett slettes. Det sendes ingenting til FPL.'}</p>
  <div className="actions end"><button className="btn secondary" onClick={()=>open('')}>Avbryt</button><button className="btn primary" onClick={()=>{if(modal==='apply')baseChange(ids);else if(modal==='reset'){commit({base:league.squad,linked:true,rounds:{},ownership:{}},'Laget er gjenopprettet',true);select(411);setCompare(0);navigate(0)}else{let rounds={...plan.rounds};delete rounds[week];commit({...plan,rounds},'Runden er nullstilt',true);navigate(0)}open('')}}>Bekreft</button></div>
 </Modal>}
 {modal==='import'&&<Modal title="Importer spillerdata" close={()=>open('sources')}><div className="copy">
  <p>Åpne <a href="https://draft.premierleague.com/api/bootstrap-static" target="_blank" rel="noreferrer">FPL Drafts offentlige datafil</a> og lagre filen eller kopier hele teksten. Bruk en ny kopi fra inneværende sesong.</p>
  <p>Dette oppdaterer spillerne, fristene og de neste kampene på denne enheten. Prognosene bruker sesongsnittet og sist kjente vanskelighetsgrad til full oppdatering er tilgjengelig.</p>
  <label className="btn secondary upload">Velg datafil<input type="file" accept=".json,application/json,text/plain,.txt" onChange={async e=>{const f=e.target.files?.[0];if(f)try{loadJson(await f.text())}catch{setImportError(true)}}}/></label>
  <textarea ref={fileText} aria-label="FPL Draft-data" placeholder="Eller lim inn hele JSON-teksten her" rows={3}/>
  {importError&&<p className="red">Kunne ikke lese filen. Sjekk at du har hele datafilen fra FPL Draft 2026/27.</p>}
  <div className="actions end"><button className="btn secondary" onClick={()=>open('sources')}>Avbryt</button><button className="btn primary" onClick={()=>loadJson(fileText.current?.value||'')}>Les inn tekst</button></div></div></Modal>}
 {modal==='sources'&&<Modal title="Kilder og beregninger" close={()=>open('')}>
  <div className="copy">
   <h3>Kamper på banen</h3>
   <p>Nedtellingen gjelder klubbens avspark, uansett hvem som starter. Under kampen hentes stilling og spillerpoeng fra <a href={'https://draft.premierleague.com/api/event/'+week+'/live'} target="_blank" rel="noreferrer">FPL Draft</a> {pagesBootstrap()?'via GitHub. Appen ser etter nye tall hvert 30. sekund under kampen, men det kan gå en stund mellom hver publisering.':'hvert 30. sekund mens siden er åpen.'} Hjemmelaget står først. Poeng og bonus kan bli justert.</p>
   <p>Kampklokken kommer fra <a href="https://www.espn.com/soccer/scoreboard/_/league/eng.1" target="_blank" rel="noreferrer">ESPN</a> eller FPL. ≈ viser et anslag fra høyeste registrerte spilletid i kampen. «Live» betyr at minuttet mangler. Kildene kan ligge litt etter.</p>
   <h3>Registrerte opplysninger</h3>
   {offline&&<p className="yellow">Automatisk oppdatering mislyktes. Siden viser en lagret kopi.</p>}
   {data.partial&&<p className="yellow">Delvis oppdatering. Bruker sesongsnitt, anslått antall kamper og lagret kampvanskelighet. Draft oppdaterer kun de neste tre rundenes kamper.</p>}<p>Spillerlisten, form, poeng, posisjoner, skadeflagg og frister kommer fra <a target="_blank" rel="noreferrer" href="https://draft.premierleague.com/api/bootstrap-static">FPL Draft</a>. {data.manual?'Importert':'Sist hentet'} {date(data.date)} norsk tid. Tallene kan endre seg under en pågående runde.</p>
   <p><a target="_blank" rel="noreferrer" href="https://fantasy.premierleague.com/api/fixtures/">Terminlisten og kampvanskeligheten</a> er hentet fra FPL. H betyr hjemme og B betyr borte. Fargene viser FPLs vurdering av motstand fra lett til vanskelig.</p>
   <div className="key">{[1,2,3,4,5].map(i=><span key={i} className={'diff'+i}>{i}</span>)}</div>
   <p><a target="_blank" rel="noreferrer" href={'https://draft.premierleague.com/fixtures/'+week}>Kontroller fristene og kampene for runde {week}</a>. Flyttede kamper kan gi to eller ingen kamper i en runde.</p>
   <button className="btn secondary" onClick={chooseImport}><ClipboardPaste size={17}/>Importer FPL-data</button><h3>Eierskap i Draft</h3><p><a href={'https://draft.premierleague.com/en/entry/'+entryID+'/event/'+week} target="_blank" rel="noreferrer">{me.name}</a> følger siste publiserte laguttak og <a href={'https://draft.premierleague.com/api/league/'+leagueID+'/element-status'} target="_blank" rel="noreferrer">eierlisten</a> i <a href={'https://draft.premierleague.com/api/league/'+leagueID+'/details'} target="_blank" rel="noreferrer">{league.name}</a>. {label}. {archived?'Banen viser laguttaket FPL har publisert for den valgte runden.':'Lagoppstillingen er et forslag frem til FPL publiserer laguttaket.'} Oppdatering forsøkes ved åpning og hvert minutt mens siden er synlig. Manuelle troppsendringer pauser koblingen til troppen.</p>
   <p>Eierskap som er eldre enn tre timer, eller fra før siste waiver- eller lagfrist, må oppdateres før spillerne kan foreslås. En spiller må være registrert som ledig og stå uten eier. Låste spillere og spillere som inngår i en godkjent handel, holdes utenfor. Spillerstatus, spillbarhet og eierskap vurderes hver for seg. Overganger viser <a href={'https://draft.premierleague.com/api/draft/league/'+leagueID+'/transactions'} target="_blank" rel="noreferrer">gjennomførte transaksjoner</a>.</p>
   <h3>Prognoser </h3>
   <p>Forventet spilletid bygger på 75 % vektet snitt av inntil fem avsluttede runder og 25 % sesongsnitt per lagkamp. Nyeste runde får høyest vekt, fra 1 til 5. Ved manglende rundedata brukes sesongsnitt. Flere kamper i samme runde teller hver for seg.</p>
   <p>Tilgjengelige rundedata {data.history.length?data.history.map(w=><a key={w} target="_blank" rel="noreferrer" href={'https://fantasy.premierleague.com/api/event/'+w+'/live/'}>R{w} </a>):'mangler'}. <a target="_blank" rel="noreferrer" href="https://fantasy.premierleague.com/api/bootstrap-static/">FPL-koder</a> kobler spillerne på tvers av kildene.</p>
   <p><strong>Cupsignal:</strong> Ferdigspilte kamper fra <a href="https://www.fotmob.com/leagues/133/overview/efl-cup" target="_blank" rel="noreferrer">Ligacupen</a> og <a href="https://www.fotmob.com/leagues/132/overview/fa-cup" target="_blank" rel="noreferrer">FA-cupen</a> kan gi et lite, tidsbegrenset løft i forventede minutter. Minst 60 minutter fra start kreves. Motstand utenfor PL vektes ned, og skadeflagg overstyres ikke. Mål og assist teller ikke som FPL-form eller faktiske PL-poeng.</p>
   {data.cupCoverage!=='live'&&<p>Cupdekningen er foreløpig ufullstendig. Manglende cupdata tolkes ikke som manglende spilletid.</p>}
   <p>Forventede poeng kombinerer 55 % form og 45 % poeng per kamp, begge minst null. Modellen justerer for minutter i forhold til sesongsnitt (minst 60 i nevneren, maksimalt 1 som faktor) og justerer 13 % per vanskelighetsnivå fra 3.</p>
   <p>FPLs anslåtte spillsjanse for neste runde multipliseres inn i begge prognosene. Ved manglende anslag brukes 100 % uten flagg, 50 % for usikre og 0 % for øvrige flagg. For senere runder beholdes dagens anslag for spilletid og skadesituasjon, mens kampene endres. Ingen flagg gir ingen garanti for start.</p>
   <p>Bytteforslag sammenligner beste lovlige ellever før og etter hvert bytte i opptil tre runder. For hver posisjon tester vi de 12 høyest anslåtte ledige spillerne uten flagg med minst 55 forventede minutter i valgt runde mot spilleren med lavest anslag i samme posisjon. Vi viser opptil tre positive alternativer, høyst ett per posisjon. Å få spilleren avhenger av andre lags valg.</p>
   <p>Alle prognoser er egne estimater. Forslaget velger gyldig formasjon med høyest sum, uten kaptein, budsjett eller klubbgrense. Drakter, klubbmerker og portretter er fra Premier League. Portretter kan vise tidligere drakter.</p>
  </div>
 </Modal>}
 {conflict&&<Modal title="To lagrede versjoner" close={()=>resolve(false)}><p>Laget ble også endret på en annen enhet. Velg versjonen du vil beholde.</p><div className="actions"><button className="btn secondary" onClick={()=>resolve(false)}>Versjonen på siden</button><button className="btn primary" onClick={()=>resolve(true)}>Denne enheten</button></div></Modal>}
 {modal==='alerts'&&<Modal title="Varsler" close={()=>open('')}>
  <div className="inbox">
   <small>{label} · {offline||feed==='error'?'Prøver igjen automatisk':'Sjekker hvert minutt mens siden er synlig'}</small>
   {warnings.length>0&&<><h3>Flagg i FPL-troppen</h3>{warnings.map(p=><div className="newsItem cautionItem" key={p.id}><TriangleAlert size={18}/><div><strong>{p.name} · {health(p)}</strong><small>{p.news||'Sjekk spillerstatus før fristen.'}</small></div></div>)}</>}
   <div className="newsHead"><h3>Endringer {unread.length?'('+unread.length+')':''}</h3>{!!unread.length&&<button className="textButton" onClick={markRead}>Merk alle som lest</button>}</div>
   {!notices.length&&<p>Ingen nye endringer registrert på denne enheten. Se tidligere bytter under Liga.</p>}
   {notices.map((n,i)=><div key={n.at+i} className={'newsItem '+(n.read?'seen':'')}><span className="dotMark"/><div><small>{n.kind} · {date(n.at,false)}</small><strong>{n.title}</strong><span>{n.body}</span></div></div>)}
  </div>
  <div className="actions newsActions"><button className="btn secondary" onClick={()=>navigate(4)}>Vis liga</button><button className="btn primary" onClick={()=>goWaivers()}>Se waivers</button></div>
 </Modal>}
 {message&&<div className="toast" role="status" key={message}><span>{message}</span>{prev&&<button onClick={()=>{change(prev);undo(null);tell('');setCompare(0);setSwap(0)}}>Angre</button>}<button aria-label="Lukk varsel" onClick={()=>tell('')}><X size={18}/></button></div>}
 </PitchTime>
}
