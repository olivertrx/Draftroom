import {best,forecast,games,validate,type Data,type Player} from './football.ts'
import type {Side} from './league.ts'

export function leagueProjections(data:Data,pool:Record<number,Player>,sides:Side[],week:number){
 const totals:Record<number,number>={}
 if(!data.fixtures.some(f=>f.week===week))return totals
 const fixtures=Object.fromEntries(data.teams.map(t=>[t.id,games(data,t.id,week)]))
 const points=new Map<number,number>()
 const xp=(id:number)=>{
  if(!points.has(id))points.set(id,forecast(pool[id],fixtures[pool[id].team]??[]).points)
  return points.get(id)!
 }
 for(const s of sides){
  if(s.ids.length!==15||new Set(s.ids).size!==15||s.ids.some(id=>!pool[id]))continue
  const xi=best(s.ids,pool,xp)
  if(!validate(xi,pool))continue
  totals[s.id]=Math.round(xi.slice(0,11).reduce((sum,id)=>sum+xp(id),0)*10)/10
 }
 return totals
}

export function projectedGap(me:Pick<Side,'id'|'points'>,leader:Pick<Side,'id'|'points'>,totals:Record<number,number>){
 const own=totals[me.id],first=totals[leader.id]
 if(me.id===leader.id||!Number.isFinite(own)||!Number.isFinite(first))return null
 const round=(n:number)=>Math.round(n*10)/10
 const swing=round(own-first)
 return {own,first,swing,after:round(leader.points-me.points-swing)}
}
