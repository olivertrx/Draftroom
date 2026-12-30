import {forecast,games,type Data,type Week} from './football.ts'

export type RoundForecast={replayed?:boolean,round:number,deadline:string,captured:string,ratings:Record<number,number>}
export type ScoreReview={replayed?:boolean,round:number,actual:number|null,final:boolean,forecast:number|null,captured:string|null}
const round=(x:number)=>Math.round(x*10)/10

export function snapshotRatings(data:Data,week:Week,now:number):RoundForecast|null{
 const deadline=Date.parse(week.deadline),captured=Date.parse(data.date)
 if(data.partial||data.manual||week.finished||!Number.isFinite(captured)||captured>now||!(now<deadline&&deadline-now<=8*86400000)||now-captured>60000)return null
 const fixtures=Object.fromEntries(data.teams.map(t=>[t.id,games(data,t.id,week.id)]))
 if(!Object.values(fixtures).some(x=>x.length))return null
 const ratings=Object.fromEntries(data.players.map(p=>[p.id,forecast(p,fixtures[p.team]??[]).points]))
 return {round:week.id,deadline:week.deadline,captured:data.date,ratings}
}
function firstXI(selection:any):number[]|null{
 if(!Array.isArray(selection?.picks))return null
 const picked=selection.picks.filter((p:any)=>Number.isInteger(p.position)&&p.position>=1&&p.position<=11)
 return picked.length===11&&picked.every((p:any)=>Number.isInteger(p.element))&&new Set(picked.map((p:any)=>p.position)).size===11&&new Set(picked.map((p:any)=>p.element)).size===11?picked.map((p:any)=>p.element as number):null
}
export function scoreReview(week:Week,selection:any,live:any,history:any,snapshot:RoundForecast|null,entry:number):ScoreReview{
 const xi=firstXI(selection)
 const valid=snapshot?.round===week.id&&snapshot.deadline===week.deadline&&Date.parse(snapshot.captured)<Date.parse(week.deadline)
 // Completed FPL picks include automatic substitutes. Reconstruct the
 // submitted starters for the forecast only. Final points always come from FPL.
 const submitted=xi?.slice()
 if(submitted&&week.finished&&Array.isArray(selection?.subs)){
  for(const sub of selection.subs){
   const index=submitted.indexOf(sub.element_in)
   if(sub.event===week.id&&index>=0&&Number.isInteger(sub.element_out)&&!submitted.includes(sub.element_out))
    submitted[index]=sub.element_out
  }
 }
 const estimates=valid&&submitted?submitted.map(id=>snapshot.ratings[id]):null
 const predicted=estimates?.every(Number.isFinite)?round(estimates.reduce((a,b)=>a+b,0)):null
 const liveValues=xi?.map(id=>live?.elements?.[id]?.stats?.total_points)
 const finalPoints=week.finished&&Array.isArray(history?.history)?history.history.find((x:any)=>x.entry===entry&&x.event===week.id)?.points:null
 const final=Number.isInteger(finalPoints)
 const actual=final?finalPoints:liveValues?.every(Number.isInteger)?liveValues.reduce((a,b)=>a+b,0):null
 return {round:week.id,actual,final,forecast:predicted,captured:predicted===null?null:snapshot!.captured,
  ...(predicted!==null&&snapshot?.replayed?{replayed:true}:{})}
}
