import {scoreReview,type RoundForecast} from './score-review.ts'
import type {Week} from './football.ts'

// Only real pre-deadline projections, and only for players in the confirmed lineup.
export function lockedPlayerRatings(week:Week,lineup:{id:number}[],forecast:RoundForecast|null|undefined){
 if(!forecast||forecast.replayed||forecast.round!==week.id||forecast.deadline!==week.deadline||
  !Number.isFinite(Date.parse(forecast.captured))||Date.parse(forecast.captured)>=Date.parse(week.deadline)||!forecast.ratings)return null
 const ratings:Record<number,number>={}
 for(const {id} of lineup){
  const value=forecast.ratings[id]
  if(typeof value==='number'&&Number.isFinite(value)&&value>=0)ratings[id]=value
 }
 return Object.keys(ratings).length?{captured:forecast.captured,ratings}:null
}

export function makeRoundArchive(week:Week,selection:any,live:any,history:any,entry:number,forecast:RoundForecast|null=null){
 const picks=Array.isArray(selection?.picks)?selection.picks.filter((p:any)=>Number.isInteger(p.position)&&p.position>=1&&p.position<=15&&Number.isInteger(p.element)&&p.element>0):[]
 const verified=picks.length===15&&new Set(picks.map((p:any)=>p.position)).size===15&&new Set(picks.map((p:any)=>p.element)).size===15
 const report=scoreReview(week,verified?{picks,subs:selection.subs}:null,live,history,forecast,entry)
 const lineup:{id:number,position:number,points:number|null}[]=verified?picks.slice().sort((a:any,b:any)=>a.position-b.position).map((p:any)=>{
  const score=live?.elements?.[p.element]?.stats?.total_points
  return {id:p.element,position:p.position,points:Number.isInteger(score)?score:null}
 }):[]
 const playerForecast=lockedPlayerRatings(week,lineup,forecast)
 return {round:week.id,report,lineup,...(playerForecast?{playerForecast}:{})}
}
export type RoundArchive=ReturnType<typeof makeRoundArchive>
