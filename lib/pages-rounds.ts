import {validate,type Data,type Week} from './football.ts'
import {readMatchday,type Matchday} from './matchday.ts'
import {makeRoundArchive,type RoundArchive} from './round-archive.ts'
import type {RoundForecast} from './score-review.ts'

export type RoundRecord = RoundArchive & {deadline:string,day:Matchday,clubs:Record<number,number>}
export type RoundFile = {entryID:number,season:string,rounds:Record<number,RoundRecord>}

export function validRound(record:RoundRecord|undefined,week:Week,data:Data):record is RoundRecord{
 if(!record || record.round!==week.id || record.report?.round!==week.id ||
    record.day?.round!==week.id || record.deadline!==week.deadline ||
    !Number.isFinite(record.day.fetched) || record.day.fetched<Date.parse(week.deadline) ||
    !Array.isArray(record.day.matches) || !record.day.matches.length ||
    !Array.isArray(record.lineup) || !record.lineup.every((p,i)=>p?.position===i+1 && Number.isInteger(p.points) &&
      record.day.totals?.[p.id]===p.points))return false
 const clubs=new Set(data.teams.map(t=>t.id))
 if(record.lineup.some(p=>!clubs.has(record.clubs?.[p.id])))return false
 if(record.day.matches.some(m=>!m?.players || !clubs.has(m.home) || !clubs.has(m.away) ||
    m.home===m.away || (record.report.final && m.phase!=='done' && m.phase!=='postponed')))return false
 return Number.isInteger(record.report.actual) &&
  validate(record.lineup.map(p=>p.id),Object.fromEntries(data.players.map(p=>[p.id,p])))
}

// The scoreboard, XI, bench and match data are a single versioned-by-round unit.
// Keep only these 15 players in the archive, never the API's full entry response.
export function packRound(data:Data,week:Week,entry:number,selection:any,live:any,history:any,
 forecast:RoundForecast|null,at:number):RoundRecord{
 const meta=selection?.entry_history
 if((meta?.event!=null && meta.event!==week.id) || (meta?.entry!=null && meta.entry!==entry) ||
    selection?.subs?.some((s:any)=>s.event!==week.id))throw Error('Feil lag eller runde')
 const day=readMatchday(week.id,live,at)
 const result=makeRoundArchive(week,selection,live,history,entry,forecast)
 const squad=new Set(result.lineup.map(p=>p.id))
 const retain=<T>(values:Record<number,T>)=>Object.fromEntries(Object.entries(values).filter(([id])=>squad.has(+id)))
 day.totals=retain(day.totals)
 for(const m of day.matches)m.players=retain(m.players)
 const clubs=Object.fromEntries(data.players.filter(p=>squad.has(p.id)).map(p=>[p.id,p.team]))
 const record={...result,deadline:week.deadline,day,clubs}
 if(!validRound(record,week,data))throw Error('Ufullstendig laguttak eller kampdata')
 return record
}

// Freeze the club alongside the lineup. When backfilling after a transfer,
// resolve a changed club from the player's actual opponent in that fixture.
export async function matchClubs(record:RoundRecord,lookup:(id:number)=>Promise<any>){
 const clubs={...record.clubs}
 for(const {id} of record.lineup){
  const game=record.day.matches.find(m=>m.players[id]&&m.home!==clubs[id]&&m.away!==clubs[id])
  if(!game)continue
  const summary=await lookup(id)
  const row=summary?.history?.find((h:any)=>h.element===id&&h.event===record.round&&h.fixture===game.id)
  if(row?.opponent_team===game.home)clubs[id]=game.away
  else if(row?.opponent_team===game.away)clubs[id]=game.home
  else throw Error('Klubb kan ikke bekreftes for denne kampen')
 }
 return {...record,clubs}
}

export function mergeRounds(saved:RoundFile,incoming:RoundFile,data:Data):RoundFile{
 if(incoming?.entryID!==saved.entryID || incoming.season!==saved.season || !incoming.rounds)return saved
 const rounds={...saved.rounds}
 for(const week of data.weeks){
  const next=incoming.rounds[week.id],old=rounds[week.id]
  if(!validRound(next,week,data))continue
  if(old?.deadline===week.deadline && (old.day.fetched>next.day.fetched || old.report.final&&!next.report.final))continue
  rounds[week.id]=next
 }
 return {...saved,rounds}
}
