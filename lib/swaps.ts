import {forecast,games,validate,lineup,type Data,type Player} from './football.ts'
import {entryID,freshLeague,type League,type Side} from './league.ts'

type Pool=Record<number,Player>
type Values=Record<number,number>
export const risky=(p:Player)=>p.status!=='a'||(p.chance??100)<100
const round=(n:number)=>Math.round(n*10)/10
const sum=(xs:number[],fn:(id:number)=>number)=>xs.reduce((n,id)=>n+fn(id),0)
export function swapDeadline(data:Data,l:League,week:number){
 const w=data.weeks.find(w=>w.id===week)
 return l.tradeMode==='y'?w?.waiver:w?.trade
}
export function unavailable(data:Data,l:League,now:number){
 if(!freshLeague(l,data,now)||now-Date.parse(data.date)>=86400000)return 'Eierlisten eller spillertallene må oppdateres før vi kan foreslå spillerbytter.'
 if(l.tradeMode==='n')return 'Ligaen har slått av bytter mellom lag.'
 if(l.tradeMode!=='y'||!l.tradeable)return 'Vi mangler bekreftede bytteregler eller spillerstatus fra ligaen. Oppdater dataene før du vurderer tilbud.'
 const owned=l.sides.flatMap(s=>s.ids)
 const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
 if(new Set(owned).size!==owned.length||!l.sides.some(s=>s.id===entryID)||l.sides.some(s=>s.ids.length!==15||s.ids.some(i=>!pool[i])||!validate(lineup(s.ids,pool,'3-4-3'),pool)))return 'En lagoppstilling er ufullstendig. Hent ligadataene på nytt.'
 return ''
}
// Highest keeper plus the ten best outfield scores subject to the positional minimums.
// Removing the three lowest optional scores gives the same XI as testing all legal shapes.
export function xi(ids:number[],pool:Pool,v:Values){
 let keeper=0,total=0
 const values:number[][]=[[],[],[],[],[]]
 for(const id of ids){
  const pos=pool[id].pos,points=v[id]
  if(pos===1)keeper=Math.max(keeper,points)
  else {total+=points;values[pos].push(points)}
 }
 const optional:number[]=[]
 for(const pos of [2,3,4]){
  const scores=values[pos].sort((a,b)=>a-b)
  const count=pos===3?3:2
  for(let i=0;i<count;i++)optional.push(scores[i])
 }
 optional.sort((a,b)=>a-b)
 return round(total+keeper-optional[0]-optional[1]-optional[2])
}
function sets(ids:number[],pool:Pool,size:number){
 const ordered=[...ids].sort((a,b)=>pool[a].pos-pool[b].pos||a-b)
 return size===1?ordered.map(id=>[id]):ordered.flatMap((a,i)=>ordered.slice(i+1).map(b=>[a,b]))
}
function exchanged(ids:number[],give:number[],get:number[]){
 const after=ids.slice()
 for(let i=0;i<give.length;i++)after[after.indexOf(give[i])]=get[i]
 return after
}
const clamp=(n:number,cap:number)=>Math.min(cap,Math.max(-cap,n))
export const bands=['5–15','15–30','30–45','45–60','60–75','75–85']
// Subjective bands, never fitted to private trade offers. Each term is viewed from the other manager's side.
export function inclination(other:number,packageDiff:number,season:number,appeal:number,health:number){
 const parts=[Math.round(clamp(12*other,24)),Math.round(clamp(6*packageDiff,14)),Math.round(clamp(6*season,12)),Math.round(clamp(appeal,10)),Math.round(clamp(health*8,12))]
 const score=38+parts.reduce((a,b)=>a+b,0)
 const band=score<15?0:score<30?1:score<45?2:score<60?3:score<75?4:5
 return {parts,band,range:bands[band]}
}
export type Offer={
 key:string,side:Side,give:number[],get:number[],mine:number,theirs:number,season:number,premium:boolean,low:boolean,neutral:number,
 risk:boolean,chance:ReturnType<typeof inclination>,alt?:{id:number,gain:number},merit:number,verdict:string,highlight:boolean
}
export function proposals(data:Data,l:League,week:number,horizon:number,size:number,now:number){
 const empty={offers:[] as Offer[],weeks:[] as number[],values:[] as Values[]}
 if(unavailable(data,l,now)||![1,2].includes(size)||week<1||week>38||![1,3,6].includes(horizon))return empty
 const me=l.sides.find(t=>t.id===entryID)!
 const pool:Pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
 const steps=Math.min(horizon,39-week)
 const weeks=Array.from({length:steps},(_,i)=>week+i)
 const minutes:Values={}
 const values:Values[]=weeks.map(w=>{
  const matches=Object.fromEntries(data.teams.map(t=>[t.id,games(data,t.id,w)]))
  return Object.fromEntries(data.players.map(p=>{
   const prediction=forecast(p,matches[p.team])
   if(w===week)minutes[p.id]=prediction.mins
   return [p.id,prediction.points]
  }))
 })
 const allowed=new Set(l.tradeable)
 const active=(id:number)=>allowed.has(id)&&!l.free.includes(id)&&!l.locked.includes(id)&&!['u','n'].includes(pool[id].status)
 const score=(ids:number[])=>values.reduce((s,v)=>s+xi(ids,pool,v),0)
 const baseline=score(me.ids)
 const offers:Offer[]=[]
 const normal=Object.fromEntries(data.players.map(p=>[p.id,p.points/Math.max(1,p.games)]))
 const usual=xi(me.ids,pool,normal)
 const avg=(id:number)=>normal[id]
 const xp=(id:number)=>values.reduce((acc,v)=>acc+v[id],0)/steps
 const prestige=(id:number)=>{const rank=pool[id].rank??999;return rank<=10?10:rank<=30?6:rank<=75?3:0}
 const flag=(id:number)=>+risky(pool[id])
 const giving=sets(me.ids.filter(active),pool,size)
 const waivers=new Map<number,{id:number,gain:number}>()
 if(size===1){
  const free=l.free.filter(id=>pool[id]&&!risky(pool[id])&&minutes[id]>=55&&!l.locked.includes(id)&&!l.sides.some(s=>s.ids.includes(id)))
  for(const [out] of giving){
   for(const id of free){
    if(pool[id].pos!==pool[out].pos)continue
    const gain=round(score(exchanged(me.ids,[out],[id]))-baseline)
    if(gain>(waivers.get(out)?.gain??0))waivers.set(out,{id,gain})
   }
  }
 }
 for(const side of l.sides){
  if(side.id===entryID)continue
  const theirBase=score(side.ids)
  const asking=sets(side.ids.filter(active),pool,size)
  for(const give of giving)for(const get of asking){
   if(pool[give[0]].pos!==pool[get[0]].pos||size===2&&pool[give[1]].pos!==pool[get[1]].pos)continue
   const after=exchanged(me.ids,give,get)
   const mine=round(score(after)-baseline)
   const neutral=round((xi(after,pool,normal)-usual)*steps)
   const theirs=round(score(exchanged(side.ids,get,give))-theirBase)
   const diff=(fn:(id:number)=>number)=>sum(give,fn)-sum(get,fn)
   const season=round(-diff(avg)),appeal=diff(prestige)
   const chance=inclination(theirs/steps,diff(xp),-season,appeal,-diff(flag))
   const cornerstone=(id:number)=>pool[id].games>=8&&normal[id]>=6
   const premium=appeal>=6||neutral< -0.75*steps||give.some(cornerstone)&&!get.some(cornerstone)
   const low=get.some(id=>minutes[id]<45)
   const risk=get.some(id=>flag(id))
   const alt=size===1?waivers.get(give[0]):undefined
   const betterFree=alt&&alt.gain>=mine
   const small=mine<0.5*steps
   const verdict=mine<0?'Behold':mine===0?'Ingen gevinst':risk?'Sjekk flagget':low?'Lite spilletid':betterFree?'Vurder waiver':premium?'Høy risiko':small?'Liten gevinst':chance.band<2?'Vanskelig å få':theirs>0?'Begge tjener':neutral<0?'Formavhengig':'Verdt å spørre'
   const highlight=verdict==='Begge tjener'||verdict==='Verdt å spørre'||verdict==='Formavhengig'
   // Favor proposals with a meaningful upside, a reason to accept, and no obvious waiver substitute.
   const merit=(highlight?100:0)+(highlight&&neutral>=0?2:0)+(mine>0?20:0)+mine*(mine>0?[0.08,0.22,0.38,0.52,0.68,0.8][chance.band]:1)+Math.min(2,Math.max(-2,theirs/steps))-(premium?3:0)-(risk||low?3:0)-(betterFree?2:0)
   offers.push({key:side.id+'-'+give.join('.')+'-'+get.join('.'),side,give,get,mine,theirs,season,premium,low,neutral,risk,chance,alt,merit,verdict,highlight})
  }
 }
 return {offers:offers.sort((a,b)=>b.merit-a.merit||b.mine-a.mine||b.theirs-a.theirs),weeks,values}
}
export function simulateOffer(o:Offer,l:League,pool:Pool,values:Values[]){
 const ours=l.sides.find(s=>s.id===entryID)!.ids
 const oursNew=exchanged(ours,o.give,o.get),theirNew=exchanged(o.side.ids,o.get,o.give)
 return values.map(v=>{
  const mine=xi(ours,pool,v),theirs=xi(o.side.ids,pool,v)
  return {mine,theirs,mineNew:xi(oursNew,pool,v),theirNew:xi(theirNew,pool,v)}
 })
}
