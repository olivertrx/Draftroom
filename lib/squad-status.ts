import {entryID,equalSet,type League} from './league.ts'

export function compareSquads(league:League,planIds:number[],week:number){
 const owned=league.sides.find(side=>side.id===entryID)?.ids??[]
 const picks=league.officialPicks
 // The planner's reconciled order is not an official FPL starting XI.
 const official=picks&&picks.length===15&&new Set(picks).size===15&&equalSet(picks,owned)?picks:undefined
 const onlyFpl=owned.filter(id=>!planIds.includes(id))
 const onlyPlan=planIds.filter(id=>!owned.includes(id))
 const matchedWeek=week===league.week&&official
 const lineupMatches=matchedWeek?equalSet(official.slice(0,11),planIds.slice(0,11))&&official.slice(11).every((id,i)=>id===planIds[11+i]):null
 return {owned,official,onlyFpl,onlyPlan,lineupMatches}
}
