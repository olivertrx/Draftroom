import {activeWeek,type Data,type Player} from './football.ts'
import {entryID,type League} from './league.ts'
export type Notice={kind:'Lag'|'Liga'|'Frist'|'Runde',title:string,body:string,at:string,read:boolean}
export const flagged=(p:Player)=>p.status!=='a'||(p.chance??100)<100
export function health(p:Player){
 const state=({i:'Skade',s:'Suspendert',d:'Usikker',u:'Utilgjengelig',a:'Tilgjengelig'} as Record<string,string>)[p.status]||'Endret status'
 return state+(p.chance!=null&&p.chance<100?' · '+p.chance+' % anslått spillsjanse':'')
}
export const followWeek=(selected:number,old:number,current:number)=>selected===old||selected<current?current:selected
export function changes(old:League,next:League,a:Data,b:Data){
 const notes:Notice[]=[]
 function add(kind:Notice['kind'],title:string,body:string){notes.push({kind,title,body,at:next.asOf,read:false})}
 const pool=new Map(b.players.map(p=>[p.id,p])), name=(id:number)=>pool.get(id)?.name||'#'+id
 const current=activeWeek(b,Date.parse(next.asOf))
 for(const id of next.squad){
  const p=pool.get(id),prev=a.players.find(x=>x.id===id)
  if(p&&prev&&(flagged(p)||flagged(prev))&&(p.status!==prev.status||p.chance!==prev.chance||p.news!==prev.news))
   add('Lag',p.name+' · '+health(p),p.news||'Spillerstatusen i FPL er endret.')
 }
 const mine=next.sides.find(t=>t.id===entryID)!,last=old.sides.find(t=>t.id===entryID)!
 if(mine.priority!==last.priority)add('Liga','Ny waiverprioritet','Du gikk fra plass '+last.priority+' til '+mine.priority+'.')
 if(mine.rank!==last.rank)add('Liga','Ny tabellplass','Fra '+last.rank+'. til '+mine.rank+'. plass · '+mine.points+' poeng')
 for(const w of b.weeks.slice(current-1,current+1)){
  const prev=a.weeks[w.id-1]
  for(const key of ['waiver','deadline'] as const)if(prev&&w[key]!==prev[key]&&Date.parse(w[key])>Date.parse(next.asOf))
   add('Frist',(key==='waiver'?'Waiverfristen':'Lagfristen')+' er flyttet','Runde '+w.id+' · '+new Date(w[key]).toLocaleString('nb-NO',{timeZone:'Europe/Oslo',dateStyle:'short',timeStyle:'short'}))
 }
 if(!a.partial&&!b.partial){
  const teams=new Set(next.squad.map(id=>pool.get(id)?.team))
  for(const f of a.fixtures.filter(f=>f.week>=current&&f.week<=current+1&&(teams.has(f.home)||teams.has(f.away)))){
   const g=b.fixtures.find(g=>g.home===f.home&&g.away===f.away)
   if(g?.week!==f.week)add('Lag','Endret kampprogram',b.teams.find(x=>x.id===f.home)?.short+' – '+b.teams.find(x=>x.id===f.away)?.short+' · '+(g?'flyttet fra runde '+f.week+' til '+g.week:'ute av runde '+f.week))
  }
 }
 const covered=new Set<string>()
 if(old.deals[0]?.id&&next.deals[0]?.id){
  for(const d of next.deals.filter(d=>d.id!>old.deals[0].id!)){
   const side=next.sides.find(s=>s.id===d.team)
   if(!side)continue
   add('Liga',side.name+' · R'+d.week,'Inn '+name(d.in)+' · Ut '+name(d.out))
   covered.add(d.team+'+'+d.in);covered.add(d.team+'-'+d.out)
  }
 }
 for(const side of next.sides){
  const before=old.sides.find(s=>s.id===side.id)
  if(!before)continue
  const ins=side.ids.filter(i=>!before.ids.includes(i)&&!covered.has(side.id+'+'+i))
  const outs=before.ids.filter(i=>!side.ids.includes(i)&&!covered.has(side.id+'-'+i))
  if(ins.length||outs.length)add('Liga',side.name+' endret troppen',[ins.length?'Inn '+ins.map(name).join(', '):'',outs.length?'Ut '+outs.map(name).join(', '):''].filter(Boolean).join(' · '))
 }
 return notes
}
