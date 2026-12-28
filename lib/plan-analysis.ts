import {best,forecast,games,validate,type Data,type Player,type Trade} from './football.ts'

const round=(n:number)=>Math.round((n+Number.EPSILON)*10)/10

export function planAnalysis(data:Data,base:number[],trades:Trade[],week:number){
 const pool:Record<number,Player>=Object.fromEntries(data.players.map(p=>[p.id,p]))
 if(week<1||week>38||!validate(base,pool))return null
 const squads=[base]
 for(const {out,inc} of trades){
  const last=squads.at(-1)!
  if(!last.includes(out)||last.includes(inc)||!pool[inc]||pool[out].pos!==pool[inc].pos)return null
  squads.push(last.map(id=>id===out?inc:id))
 }
 const weeks=Array.from({length:Math.min(3,39-week)},(_,i)=>{
  const w=week+i
  const scores=Object.fromEntries([...new Set(squads.flat())].map(id=>[id,forecast(pool[id],games(data,pool[id].team,w)).points]))
  const xis=squads.map(squad=>best(squad,pool,id=>scores[id]).slice(0,11))
  return {week:w,xis,totals:xis.map(xi=>round(xi.reduce((s,id)=>s+scores[id],0)))}
 })
 const totals=squads.map((_,i)=>round(weeks.reduce((s,r)=>s+r.totals[i],0)))
 const steps=trades.map((trade,i)=>({...trade,marginal:round(totals[i+1]-totals[i]),overall:round(totals[i+1]-totals[0])}))
 const exposures=weeks.flatMap(({week,xis})=>{
  const before=xis[0],after=xis.at(-1)!
  return data.teams.flatMap(team=>{
   if(!games(data,team.id,week).length)return []
   const players=after.filter(id=>pool[id].team===team.id)
   const prior=before.filter(id=>pool[id].team===team.id).length
   return players.length>=2?[{week,team,players,prior}]:[]
  })
 })
 return {weeks,totals,steps,exposures}
}
