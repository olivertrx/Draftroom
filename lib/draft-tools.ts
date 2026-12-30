import {best,forecast,games,replace,validate,type Data,type Player} from './football.ts'
import type {ScoreReview} from './score-review.ts'

export const tenth=(n:number)=>Math.round(n*10)/10

export function scoreAccuracy(reviews:ScoreReview[]){
 const rows=reviews.flatMap(r=>r.final&&r.actual!==null&&r.forecast!==null&&Number.isFinite(r.actual)&&Number.isFinite(r.forecast)
  ?[{round:r.round,actual:r.actual,forecast:r.forecast,error:tenth(r.actual-r.forecast),...(r.replayed?{replayed:true}:{})}]:[])
 return {
  rows,
  meanError:rows.length?tenth(rows.reduce((s,r)=>s+Math.abs(r.error),0)/rows.length):null,
  bias:rows.length?tenth(rows.reduce((s,r)=>s+r.error,0)/rows.length):null
 }
}

export function waiverAlternatives(data:Data,pool:Record<number,Player>,squad:number[],out:number,free:Player[],week:number){
 const target=pool[out]
 if(!target||!squad.includes(out)||!validate(squad,pool))return []
 const rounds=Array.from({length:Math.min(3,39-week)},(_,i)=>week+i)
 if(!rounds.length||rounds.some(r=>!data.fixtures.some(f=>f.week===r)))return []
 const candidates=free.filter(p=>p.pos===target.pos&&!squad.includes(p.id)&&p.status==='a'&&(p.chance??100)===100)
 const pointLists=rounds.map(w=>{
  const fixtures=new Map(data.teams.map(t=>[t.id,games(data,t.id,w)]))
  const points=new Map([...squad.map(id=>pool[id]),...candidates].map(p=>[p.id,forecast(p,fixtures.get(p.team)??[])]))
  return points
 })
 const sum=(ids:number[])=>pointLists.reduce((total,m)=>{
  const xp=(id:number)=>m.get(id)!.points
  return total+best(ids,pool,xp).slice(0,11).reduce((s,id)=>s+xp(id),0)
 },0)
 const base=sum(squad)
 return candidates.filter(p=>pointLists[0].get(p.id)!.mins>=55).map(p=>({
  id:p.id,gain:tenth(sum(replace(squad,out,p.id))-base),minutes:pointLists[0].get(p.id)!.mins
 })).filter(p=>p.gain>0).sort((a,b)=>b.gain-a.gain||b.minutes-a.minutes||a.id-b.id).slice(0,3)
}
