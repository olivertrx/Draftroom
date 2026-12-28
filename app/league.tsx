'use client'
import {PageFlowers} from './coquette-decoration'
import {useMemo,useState,type ReactNode} from 'react'
import {ArrowLeftRight,ChevronRight,Clock3,History,Info,Trophy,UsersRound} from 'lucide-react'
import {entryID,type League} from '../lib/league'
import {best,positions,type Data,type Player} from '../lib/football'
import {leagueProjections,projectedGap} from '../lib/league-projections'
type Props={
 league:League,week:number,data:Data,nextWeek:number|null,projectionSaved:boolean,pool:Record<number,Player>,xp:(id:number)=>number,
 identity:(p:Player,info?:string)=>ReactNode,fixture:(p:Player)=>string,
 inspect:(p:Player)=>void,openWaivers:()=>void,stamp:string
}
export function LeaguePage({league,week,data,nextWeek,projectionSaved,pool,xp,identity,fixture,inspect,openWaivers,stamp}:Props){
 const [selected,pick]=useState(entryID)
 const [panel,choose]=useState('team')
 const me=league.sides.find(t=>t.id===entryID)!
 const side=league.sides.find(t=>t.id===selected)||me
 const legal=best(side.ids,pool,xp).slice(0,11)
 const estimate=legal.reduce((s,id)=>s+xp(id),0).toFixed(1).replace('.',',')
 const projections=useMemo(()=>nextWeek===null?{}:leagueProjections(data,pool,league.sides,nextWeek),[data,pool,league.sides,nextWeek])
 const leader=league.sides[0]
 const gap=projectedGap(me,leader,projections)
 const point=(n:number)=>n.toFixed(1).replace('.',',')
 const team=(id:number)=>league.sides.find(t=>t.id===id)?.name
 return <section className="leaguePage">
  <div className="card leagueHero flowerSurface"><PageFlowers design="sweep" region="section"/><div className="leagueName"><Trophy size={24}/><div><small>{league.classic?'Klassisk poengliga':'Duelliga'} · {league.sides.length} lag</small><h2>{league.name}</h2></div></div>
   <div className="leagueStats"><div><b>{me.rank}.</b><span>Din plass</span></div><div><b>{me.points}</b><span>Poeng</span></div><div><b>{league.sides[0].points-me.points}</b><span>Til toppen</span></div><div><b>{me.priority??'–'}</b><span>Waivervalg</span></div></div>
  </div>
  <div className="leagueGrid">
   <div className="card ladder">
    {gap&&nextWeek!==null&&<section className="leagueChase" aria-label="Anslått avstand til dagens ligaleder">
    <div><h3>Mot 1. plass etter R{nextWeek}</h3><small>{leader.name} · {point(gap.own)} mot {point(gap.first)} forv. p.</small></div>
    <div><strong>{gap.after===0?'Likt':point(Math.abs(gap.after))+(gap.after>0?' p. bak':' p. foran')}</strong><small className={gap.swing>0?'positive':gap.swing<0?'red':''}>{gap.swing===0?'Uendret luke':(gap.swing>0?'Tar inn ':'Taper ')+point(Math.abs(gap.swing))+' p.'}</small></div>
   </section>}
    <div className="ladderHead"><h2>Ligatabell</h2>{nextWeek!==null&&<details className="ladderHelp"><summary aria-label="Om forventede ligapoeng"><Info size={17}/></summary><p>Forv. R{nextWeek} viser anslaget for beste gyldige ellever i hver FPL-tropp. Det er ikke bekreftede laguttak, og planlagte bytter er ikke med.{projectionSaved?' Anslagene bygger på sist tilgjengelige data.':''}</p></details>}</div>
    <div className="ladderRow head"><span>#</span><span>Lag</span><span>R{league.week}</span><span>Totalt</span><span>Waiver</span><span className="ladderForecast" title={nextWeek===null?undefined:`Forventede poeng i runde ${nextWeek}`}>{nextWeek===null?'Forv.':<>Forv. <span>R{nextWeek}</span></>}</span><span/></div>
    {league.sides.map(s=><button className={'ladderRow '+(s.id===selected?'chosen':'')} key={s.id} aria-pressed={selected===s.id} onClick={()=>{pick(s.id);choose('team');if(window.innerWidth<=880)document.querySelector('.clubPanel')?.scrollIntoView({block:'start'})}}>
     <b>{s.rank}</b><span className="sideName">{s.name}{s.id===entryID&&<em>Du</em>}</span><span>{s.event??'–'}</span><b>{s.points}</b><span>{s.priority??'–'}</span><strong className="ladderForecast" aria-label={projections[s.id]===undefined?'Anslag ikke tilgjengelig':projections[s.id].toFixed(1).replace('.',',')+' forventede poeng i runde '+nextWeek}>{projections[s.id]===undefined?'–':projections[s.id].toFixed(1).replace('.',',')}</strong><ChevronRight size={16}/>
    </button>)}
    <p className="leagueNote"><Clock3 size={15}/>{stamp}. Poeng og rekkefølge kan endres under runden.{projectionSaved&&nextWeek!==null?' Anslag fra sist tilgjengelige data.':''}</p>
    <button className="waiverLink" onClick={openWaivers}><ArrowLeftRight size={18}/>Se ledige spillere<ChevronRight size={17}/></button>
   </div>
   <div className="card clubPanel">
    <div className="segments"><button aria-pressed={panel==='team'} onClick={()=>choose('team')}><UsersRound size={17}/>Tropp</button><button aria-pressed={panel==='moves'} onClick={()=>choose('moves')}><History size={17}/>Siste bytter</button></div>
    {panel==='team'?<>
    <div className="teamHead"><h2>{side.name}</h2><span>{estimate} forv. p.</span></div>
    <p className="sideDescription">Beregnet beste ellever for runde {week}. Velg en spiller for å {side.id===entryID?'finne alternativer.':'sammenligne med din tropp.'}</p>
    {[1,2,3,4].map(k=><div key={k} className="squadList"><h3>{positions[k]}</h3>
     {side.ids.filter(id=>pool[id].pos===k).sort((a,b)=>xp(b)-xp(a)).map(id=><button key={id} onClick={()=>inspect(pool[id])}>{identity(pool[id],fixture(pool[id]))}<small>{legal.includes(id)?'Start':'Benk'}</small><b>{xp(id).toFixed(1).replace('.',',')}</b><ChevronRight size={15}/></button>)}
    </div>)}
    </>:<><h2 className="movesTitle">Gjennomførte bytter</h2><p className="sideDescription">De siste 30 godkjente overgangene fra FPLs transaksjonsliste.</p>
      {league.deals.length===0&&<p>Ingen transaksjoner hentet.</p>}
      {league.deals.map((d,i)=><div key={i} className="dealRow"><small>{team(d.team)} · R{d.week} · {d.kind==='w'?'Waiver':'Overgang'}</small><div><span className="positive">Inn</span> {pool[d.in].name}<span>Ut</span> {pool[d.out].name}</div></div>)}
    </>}
   </div>
  </div>
 </section>
}
