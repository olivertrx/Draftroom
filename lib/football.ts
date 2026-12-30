import {cupForFixture,cupMinutes,type CupMatch} from './cup-model.ts';
export type Team = {id:number, code:number, name:string, short:string};
export type Week = {trade?:string,id:number, deadline:string, waiver:string, finished:boolean};
export type Match = {week:number, home:number, away:number, h:number, a:number, date:string};
export type Player = {
 rank?:number,id:number, code:number, name:string, first:string,last:string, team:number, pos:number,
 form:number, points:number, minutes:number, starts:number, avg:number, status:string,
 news:string, chance:number|null, cup?:CupMatch, recent:(number|null)[], games:number
};
export type Data = {
 roundReview?:import('./score-review.ts').ScoreReview|null,
 partial?:boolean, manual?:boolean, cupCoverage?:'live'|'partial', date:string, players: Player[], weeks:Week[], teams:Team[], fixtures:Match[], history:number[]
};
export const min=[0,1,3,2,1], max=[0,1,5,5,3], counts=[0,2,5,5,3];
export const positions=['Alle','Keeper','Forsvar','Midtbane','Angrep'];
export const initial=[597,634,620,506,563,340,584,554,224,490,569,199,612,176,239];
export const historical: number[]=[];
export type Trade={out:number,inc:number};
export type Plan={linked?:boolean,custom?:boolean,base:number[],rounds:Record<number,{ids:number[],trades:Trade[]}>,ownership:Record<number,{week:number,mode:'free'|'taken',checkedAt?:number}>};
export const fresh=():Plan=>({base:[...initial],rounds:{},ownership:{}});
export const forms=['3-4-3','3-5-2','4-3-3','4-4-2','4-5-1','5-2-3','5-3-2','5-4-1'];
export function validate(ids:number[],pool:Record<number,Player>){
 if(ids.length!==15||new Set(ids).size!==15||ids.some(id=>!pool[id])||pool[ids[11]].pos!==1)return false;
 return [1,2,3,4].every(k=>{const byPos=(id:number)=>pool[id].pos===k;
 const n=ids.slice(0,11).filter(byPos).length;return ids.filter(byPos).length===counts[k] && n>=min[k] && n<=max[k]});
}
export function replace(ids:number[],a:number,b:number){return ids.map(id=>id===a?b:id===b?a:id)}
export function formation(ids:number[],pool:Record<number,Player>){return [2,3,4].map(k=>ids.slice(0,11).filter(id=>pool[id].pos===k).length).join('-')}
export function lineup(ids:number[],pool:Record<number,Player>,form:string,points?:(id:number)=>number){
 const n=[0,1,...form.split('-').map(Number)], all=[...ids];
 if(points) all.sort((a,b)=>points(b)-points(a));
 const start=[1,2,3,4].flatMap(pos=>all.filter(id=>pool[id].pos===pos).slice(0,n[pos]));
 const rest=all.filter(id=>!start.includes(id));
 return [...start,...rest.filter(id=>pool[id].pos===1),...rest.filter(id=>pool[id].pos!==1)];
}
export function best(ids:number[],pool:Record<number,Player>,points:(id:number)=>number){
 const total=(t:number[])=>t.slice(0,11).reduce((s,id)=>s+points(id),0);
 return forms.map(f=>lineup(ids,pool,f,points)).sort((a,b)=>total(b)-total(a))[0]
}
export function games(data:Data,team:number,w:number){
 return data.fixtures.filter(f=>f.week===w&&(team===f.home||team===f.away)).map(f=>{
 const home=team===f.home, opp=data.teams.find(t=>t.id===(home?f.away:f.home))!;
 return {opp,home,diff:home?f.h:f.a,date:f.date};
 });
}
export function availability(p:Player){return p.chance!==null?p.chance/100:p.status==='a'?1:p.status==='d'?0.5:0}
export function forecast(p:Player,fixtures:ReturnType<typeof games>){
 const sample=p.recent.reduce<{total:number,weight:number}>((r,m,i)=>m===null?r:{total:r.total+Math.min(90,m)*(i+1),weight:r.weight+i+1},{total:0,weight:0});
 const season=Math.min(90,p.minutes/Math.max(1,p.games));
 const base=sample.weight?0.75*sample.total/sample.weight+0.25*season:season;
 const fit=availability(p);
 const cupIndex=fixtures.map((f,i)=>({date:f.date,i})).filter(f=>cupForFixture(p.cup,f.date).match).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))[0]?.i;
 const adjustments=fixtures.map((f,i)=>i===cupIndex&&p.status==='a'?cupMinutes(p.cup,f.date,base,fit):0);
 const baselineMins=Math.round(base*fit*fixtures.length);
 const mins=Math.round((base*fixtures.length+adjustments.reduce((a,b)=>a+b,0))*fit);
 const rate=0.55*Math.max(0,p.form)+0.45*Math.max(0,p.avg);
 const points= +(rate*fit*fixtures.reduce((sum,f,i)=>sum+(1+(3-(f.diff||3))*0.13)*Math.min(1,(base+adjustments[i])/Math.max(60,season)),0)).toFixed(1);
 const shownCup=fixtures.map(f=>cupForFixture(p.cup,f.date).match).find(Boolean);
 return {mins,points,...(shownCup?{cup:shownCup,cupMinutes:mins-baselineMins}:{})};
}
export function norm(s:string){return s.toLowerCase().replace(/ø/g,'o').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')}
export function activeWeek(data:Data,now=Date.now()){return data.weeks.find(w=>Date.parse(w.deadline)>now)?.id??38}
// The editable round advances at the deadline. The opening screen follows
// the ongoing FPL round until it is settled.
export function homeWeek(data:Data,now=Date.now()){
 const latest=data.weeks.filter(w=>Date.parse(w.deadline)<=now).at(-1)
 return latest&&!latest.finished?latest.id:activeWeek(data,now)
}
export function allowed(p:Player,plan:Plan,current:number){
 return !plan.base.includes(p.id)&&plan.ownership[p.id]?.week===current&&plan.ownership[p.id]?.mode==='free'&&!['u','n'].includes(p.status)
}
