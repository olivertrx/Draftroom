import {pagesIdentity} from './client-api.ts'
import {initial,validate,lineup,best,replace,forecast,games,type Plan,type Data,type Player} from './football.ts'
// Deployment values are injected at build time, never committed.
export const entryID=Number(pagesIdentity()?.entryID || process.env.NEXT_PUBLIC_DRAFT_ENTRY_ID || 1000000001)
export const leagueID=Number(pagesIdentity()?.leagueID || process.env.NEXT_PUBLIC_DRAFT_LEAGUE_ID || 1000000000)
export const configured=Number.isSafeInteger(entryID)&&Number.isSafeInteger(leagueID)&&entryID>0&&leagueID>0&&entryID!==1000000001&&leagueID!==1000000000
export type Side={id:number,name:string,rank:number,last:number,points:number,event:number,priority:number,ids:number[]}
export type League={demo?:boolean,tradeMode?:string,tradeable?:number[],id:number,name:string,week:number,classic:boolean,asOf:string,sides:Side[],squad:number[],ordered:boolean,officialPicks?:number[],free:number[],locked:number[],deals:{id?:number,in:number,out:number,week:number,team:number,kind:string}[]}
type PlayerMap=Record<number,Player>
export const equalSet=(a:number[],b:number[])=>a.length===b.length&&a.every(id=>b.includes(id))
export function reconciled(old:number[],owned:number[],pool:PlayerMap){
 const next=owned.filter(i=>!old.includes(i))
 const ids=old.map(i=>{
  if(owned.includes(i))return i
  const n=next.findIndex(id=>pool[id]?.pos===pool[i]?.pos)
  return n<0?-1:next.splice(n,1)[0]
 })
 if(!validate(ids,pool)||!equalSet(ids,owned))throw Error('Ugyldig tropp')
 return ids
}
export function parseLeague(details:any,ownership:any,selection:any,transactions:any,week:number,data:Data,asOf:string):League{
 if(details?.league?.id!==leagueID||!details.league_entries?.some((e:any)=>e.entry_id===entryID)||!Array.isArray(ownership?.element_status))throw Error('Feil liga')
 const pool:PlayerMap=Object.fromEntries(data.players.map(p=>[p.id,p]))
 const tradeable:number[]=[],seen=new Set<number>(),free:number[]=[],locked:number[]=[]
 const squads=new Map<number,number[]>(details.league_entries.map((e:any)=>[e.entry_id,[]]))
 for(const item of ownership.element_status){
  const id=item.element;
  if(!Number.isInteger(id)||seen.has(id))throw Error('Tvetydig eierstatus')
  seen.add(id)
  if(item.owner!==null){
   if(!squads.has(item.owner)||!pool[id])throw Error('Ukjent eier eller spiller')
   squads.get(item.owner)!.push(id)
   if(item.in_accepted_trade===false&&item.status==="o")tradeable.push(id)
  }else if(pool[id]&&item.status==='a'&&item.in_accepted_trade===false)free.push(id)
  else if(pool[id])locked.push(id)
 }
 if(seen.size<data.players.length*.95)throw Error('Ufullstendig eierliste')
 const sides:Side[]=details.league_entries.map((e:any)=>{
  const rank=details.standings.find((s:any)=>s.league_entry===e.id)
  const ids=squads.get(e.entry_id)!
  if(!rank||ids.length!==15||!validate(lineup(ids,pool,'3-4-3'),pool))throw Error('Ufullstendig lag')
  return {id:e.entry_id,name:e.entry_name,rank:rank.rank,last:rank.last_rank,points:rank.total,event:rank.event_total,priority:e.waiver_pick,ids:ids.sort((a,b)=>pool[a].pos-pool[b].pos||a-b)}
 }).sort((a:Side,b:Side)=>a.rank-b.rank)
 const owned=squads.get(entryID)!
 const picks:number[]=(selection?.picks||[]).slice().sort((a:any,b:any)=>a.position-b.position).map((p:any)=>p.element)
 const ordered=validate(picks,pool)
 const squad=reconciled(ordered?picks:initial,owned,pool)
 const deals=(transactions?.transactions||[]).filter((r:any)=>r.result==='a'&&squads.has(r.entry)&&pool[r.element_in]&&pool[r.element_out]).sort((a:any,b:any)=>b.id-a.id).slice(0,30).map((r:any)=>({id:r.id,in:r.element_in,out:r.element_out,team:r.entry,week:r.event,kind:r.kind}))
 return {tradeMode:details.league.trades,tradeable,id:leagueID,name:details.league.name,week,classic:details.league.scoring==='c',asOf,sides,squad,ordered,officialPicks:ordered&&equalSet(picks,owned)?picks:undefined,free,locked,deals}
}
export function freshLeague(l:League,data:Data,now:number){
 if(l.demo)return false
 const then=Date.parse(l.asOf)
 return then<=now+300000&&now-then<3*3600000&&!data.weeks.some(w=>[w.deadline,w.waiver].some(d=>Date.parse(d)>then&&Date.parse(d)<=now))
}
export function market(l:League,data:Data,plan:Plan,week:number,now:number){
 const fresh=freshLeague(l,data,now)
 const owners=new Map(l.sides.flatMap(side=>side.ids.map(id=>[id,side] as const)))
 const open=new Set(l.free),locked=new Set(l.locked)
 const mode=(id:number)=>{
  const team=owners.get(id)
  if(team)return team.id===entryID?'mine':'taken'
  if(locked.has(id))return 'locked'
  const manual=plan.ownership[id]
  if(manual?.week===week&&manual.mode==='taken')return 'taken'
  if(fresh&&open.has(id))return 'free'
  if(manual?.week===week&&manual.mode==='free'&&manual.checkedAt&&manual.checkedAt>=Date.parse(l.asOf)&&now-manual.checkedAt<10800000&&!data.weeks.some(w=>Date.parse(w.waiver)>manual.checkedAt!&&Date.parse(w.waiver)<=now))return 'free'
  return 'unknown'
 }
 const eligible=(p:Player)=>!!p&&!plan.base.includes(p.id)&&mode(p.id)==='free'&&!['u','n'].includes(p.status)
 return {fresh,owners,mode,eligible}
}
export function attach(p:Plan,l:League,data:Data,current:number):Plan{
 if(p.custom)return p
 const pool=Object.fromEntries(data.players.map(q=>[q.id,q]))
 if(!p.linked&&!equalSet(p.base,initial)&&!equalSet(p.base,l.squad))return {...p,custom:true}
 if(equalSet(p.base,l.squad)&&(!l.ordered||p.base.every((id,i)=>id===l.squad[i])))return p.linked?p:{...p,linked:true}
 const base=l.squad,rounds={...p.rounds}
 for(const [w,old] of Object.entries(p.rounds)){
  if(+w<current)continue
  const trades=old.trades.filter(t=>base.includes(t.out)&&!base.includes(t.inc))
  const next=trades.reduce((ids,t)=>replace(ids,t.out,t.inc),base)
  rounds[+w]={ids:reconciled(old.ids,next,pool),trades}
 }
 return {...p,linked:true,base,rounds}
}
// Compare optimized legal XIs on each side of a single waiver. Each suggestion
// is evaluated independently against the same current squad.
export function recommendations(data:Data,ids:number[],candidates:Player[],week:number,skip:number[]){
 const pool:PlayerMap=Object.fromEntries(data.players.map(p=>[p.id,p]))
 const horizon=Math.min(3,39-week)
 const projections=Array.from({length:horizon},(_,i)=>{
  const matches=Object.fromEntries(data.teams.map(t=>[t.id,games(data,t.id,week+i)]))
  const points=Object.fromEntries(data.players.map(p=>[p.id,forecast(p,matches[p.team]).points]))
  return (id:number)=>points[id]
 })
 const sum=(id:number)=>projections.reduce((n,fn)=>n+fn(id),0)
 const eleven=(list:number[])=>projections.reduce((acc,fn)=>acc+best(list,pool,fn).slice(0,11).reduce((n,id)=>n+fn(id),0),0)
 const before=eleven(ids)
 const options=[]
 for(const pos of [1,2,3,4]){
  const give=ids.filter(id=>pool[id].pos===pos&&!skip.includes(id)).sort((a,b)=>sum(a)-sum(b))[0]
  if(!give)continue
  const incoming=candidates.filter(p=>p.pos===pos&&p.status==='a'&&(p.chance??100)===100&&forecast(p,games(data,p.team,week)).mins>=55).sort((a,b)=>sum(b.id)-sum(a.id)).slice(0,12)
  for(const p of incoming){
   const gain=+(eleven(replace(ids,give,p.id))-before).toFixed(1)
   if(gain>0&&sum(p.id)>sum(give))options.push({inc:p.id,out:give,gain,total:sum(p.id)})
  }
 }
 return options.sort((a,b)=>b.gain-a.gain||b.total-a.total).filter((r,i,arr)=>arr.findIndex(other=>other.out===r.out)===i).slice(0,3)
}

export function effect(data:Data,before:number[],after:number[],week:number){
 const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
 if(!validate(before,pool)||!validate(after,pool))return []
 return Array.from({length:Math.min(3,39-week)},(_,i)=>{
  const w=week+i
  const projected=Object.fromEntries([...new Set([...before,...after])].map(id=>[id,forecast(pool[id],games(data,pool[id].team,w)).points]))
  const xp=(id:number)=>projected[id]
  const score=(s:number[])=>best(s,pool,xp).slice(0,11).reduce((a,id)=>a+xp(id),0)
  const original=score(before),estimated=score(after)
  return {w,original,estimated,gain:+(estimated-original).toFixed(1)}
 })
}
