import type {Data, Player} from './football.ts'
import type {ScoreReview} from './score-review.ts'

type Performance = {points:number, minutes:number|null}
export type MatchFrame = {
 id:number, home:number, away:number, date:string|null,
 phase:'scheduled'|'live'|'done'|'postponed', clock:string|null,
 homeScore:number|null, awayScore:number|null, players:Record<number,Performance>
}
export type Matchday = {round:number, fetched:number, matches:MatchFrame[], totals:Record<number,number>}

// These 2026/27 club IDs were matched against the two providers' fixture lists.
// The ordered pair AND the kickoff must match. ESPN only supplies the clock.
const espnClub:Record<number,number>={
 1:359,2:362,3:349,4:337,5:331,6:363,7:388,8:384,9:368,10:370,
 11:306,12:373,13:357,14:364,15:382,16:360,17:361,18:393,19:367,20:366
}
export function matchClock(f:MatchFrame,events:any[]):string|null{
 if(!f.date||f.phase!=='live')return null
 const match=events.find(e=>{
  const sides=e?.competitions?.[0]?.competitors
  return Date.parse(e?.date)===Date.parse(f.date!)&&Array.isArray(sides)&&
   sides.some(s=>s.homeAway==='home'&&Number(s.team?.id)===espnClub[f.home])&&
   sides.some(s=>s.homeAway==='away'&&Number(s.team?.id)===espnClub[f.away])
 })
 const status=match?.status,type=status?.type
 if(type?.state!=='in')return null
 if(type.shortDetail==='HT'||/HALF_?TIME/.test(type.name))return 'Pause'
 if(/SUSPENDED|DELAYED|INTERRUPTED/.test(type.name))return 'Stans'
 const clock=String(status.displayClock??'').replace(/[′'’\s]/g,'')
 return /^\d{1,2}(?:\+\d{1,2})?$/.test(clock)?clock+'′':null
}

const integer=(n:unknown)=>Number.isInteger(n)?n as number:null
const score=(n:unknown)=>integer(n)!==null&&Number(n)>=0?Number(n):null
export function readMatchday(round:number,live:any,now=Date.now()):Matchday{
 if(!Array.isArray(live?.fixtures)||!live.fixtures.length)throw Error('Mangler kamper')
 const matches:MatchFrame[]=live.fixtures.map((f:any)=>{
  if(f.event!==round||!Number.isInteger(f.id)||!espnClub[f.team_h]||!espnClub[f.team_a]||f.team_h===f.team_a)
   throw Error('Feil kamp eller runde')
  const date=Number.isFinite(Date.parse(f.kickoff_time))?f.kickoff_time:null
  if(date&&(!/^202[67]-/.test(date)||date<'2026-07'||date>'2027-07'))throw Error('Feil sesong')
  const phase=f.finished||f.finished_provisional?'done':f.postponed?'postponed':f.started?'live':'scheduled'
  return {id:f.id,home:f.team_h,away:f.team_a,date,phase,
   homeScore:score(f.team_h_score),awayScore:score(f.team_a_score),players:{},
   clock:phase==='live'&&integer(f.minutes)&&f.minutes>0?f.minutes+'′':null}
 })
 const index=new Map(matches.map(f=>[f.id,f]))
 if(index.size!==matches.length)throw Error('Duplikat i terminlisten')
 // Draft explain is a list of [stat rows, fixture ID] pairs. Never copy a
 // round total into a match, including when a second game has not started.
 const totals:Record<number,number>={}
 for(const [key,value] of Object.entries(live.elements??{})){
  const player=Number(key), entries=(value as any)?.explain
  if(!Number.isInteger(player)||player<1)continue
  const total=integer((value as any)?.stats?.total_points)
  if(total!==null)totals[player]=total
  if(!Array.isArray(entries))continue
  for(const pair of entries){
   if(!Array.isArray(pair))continue
   const [stats,id]=pair,game=index.get(id)
   if(!game||!Array.isArray(stats)||!stats.length||!stats.every(s=>Number.isInteger(s?.points)))continue
   game.players[player]={points:stats.reduce((sum,s)=>sum+s.points,0),minutes:integer(stats.find(s=>s.stat==='minutes')?.value)}
  }
 }
 for(const f of matches){
  if(f.phase!=='live'||f.clock)continue
  // This is a lower bound from that fixture, not a player's personal timer.
  const played=Math.max(0,...Object.values(f.players).map(p=>p.minutes??0))
  if(played>0)f.clock='≈'+played+'′'
 }
 return {round,fetched:now,matches,totals}
}

// Keep the summary in sync with the pitch until FPL settles automatic substitutions.
export function matchdayReview(report:ScoreReview,ids:number[],day:Matchday|null):ScoreReview{
 if(!day||report.final||report.round!==day.round||ids.length!==15)return report
 const points=ids.slice(0,11).map(id=>day.totals[id])
 if(!points.every(Number.isInteger))return report
 return {...report,actual:points.reduce((a,b)=>a+b,0)}
}

export function countdown(date:string|null,now:number){
 if(!date||!Number.isFinite(Date.parse(date)))return 'Ikke satt'
 const seconds=Math.ceil((Date.parse(date)-now)/1000)
 if(seconds<=0)return 'Avventer'
 const hours=Math.floor(seconds/3600),minutes=Math.floor(seconds/60)%60
 if(hours>=24)return Math.floor(hours/24)+'d '+hours%24+'t'
 if(hours)return hours+'t '+minutes+'m'
 return minutes+'m '+(seconds%60).toString().padStart(2,'0')+'s'
}

export function roundMatches(data:Data,week:number,day:Matchday|null):MatchFrame[]{
 if(day?.round===week)return day.matches
 return data.fixtures.filter(f=>f.week===week).map((f,i)=>({
  id:-1-i,home:f.home,away:f.away,date:f.date,phase:'scheduled',homeScore:null,awayScore:null,clock:null,players:{}
 }))
}

export function playerMatches(frames:MatchFrame[],p:Pick<Player,'id'|'team'>){
 const tagged=frames.filter(f=>f.players[p.id])
 const changedTeam=tagged.some(f=>f.home!==p.team&&f.away!==p.team)
 const matches=changedTeam?tagged:frames.filter(f=>f.home===p.team||f.away===p.team)
 return matches.sort((a,b)=>(Date.parse(a.date||'')||Infinity)-(Date.parse(b.date||'')||Infinity))
}

export function primaryMatch(matches:MatchFrame[]){
 return matches.find(f=>f.phase==='live')??matches.find(f=>f.phase==='scheduled'&&f.date)??
  matches.find(f=>f.phase==='scheduled')??matches.at(-1)
}


// Results for the selected locked round only; never substitute season averages.
export function roundPlayerPerformance(day:Matchday,player:Pick<Player,'id'|'team'>,final:boolean){
 const matches=playerMatches(day.matches,player)
 const played=matches.filter(m=>m.phase==='done'||m.phase==='live')
 const allMinutes=played.map(m=>m.players[player.id]?.minutes)
 const minutes=played.length&&allMinutes.every(m=>m!=null)?allMinutes.reduce<number>((n,m)=>n+(m??0),0):null
 const points=(played.length||final)&&Number.isInteger(day.totals[player.id])?day.totals[player.id]:null
 return {matches,played:played.length,minutes,points}
}


// A round-level estimate can only be compared with a completed round-level
// result. Never compare one fixture of a double gameweek to the entire forecast.
export function playerForecastComparison(matches:MatchFrame[],actual:number|null|undefined,expected:number|null|undefined){
 if(typeof actual!=='number'||!Number.isFinite(actual)||typeof expected!=='number'||!Number.isFinite(expected)||
  !matches.length||!matches.every(m=>m.phase==='done'||m.phase==='postponed'))return null
 return Math.round((actual-expected)*10)/10
}
