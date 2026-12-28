import type {Data,Match,Team,Week,Player} from './football'
export function pack(d:any,fixtures:any[],recent:Record<string,any>,date:string,standard:any):Data{
 const weeks:Week[]=d.events.data.map((e:any)=>({trade:e.trades_time,id:e.id,deadline:e.deadline_time,waiver:e.waivers_time,finished:e.finished}));
 const teams:Team[]=d.teams.map((t:any)=>({id:t.id,code:t.code,name:t.name,short:t.short_name}));
 if(!weeks[0].deadline.startsWith('2026-08')||teams.length!==20||weeks.length!==38||d.elements.length<450||fixtures.length<360||d.elements.find((p:any)=>p.id===411)?.code!==223094)throw Error('Sesong eller dataformat har endret seg');
 const games:Match[]=fixtures.filter(f=>!!f.event).map(f=>({week:f.event,home:f.team_h,away:f.team_a,h:f.team_h_difficulty,a:f.team_a_difficulty,date:f.kickoff_time}));
 const ids=new Map<number,number>(standard.elements.map((e:any)=>[e.code,e.id]));
 if(!d.teams.every((t:any)=>standard.teams.find((other:any)=>other.id===t.id)?.code===t.code))throw Error('Ulike klubber');
 const history=Object.keys(recent).map(Number).sort((a,b)=>a-b);
 const weekStats=history.map(i=>new Map<number,number>(recent[i].elements.map((e:any)=>[e.id,e.stats.minutes])));
 const played=(team:number,w?:number)=>fixtures.filter(f=>(f.finished||f.finished_provisional)&&(f.team_a===team||f.team_h===team)&&(!w||f.event===w)).length;
 const players:Player[]=d.elements.map((p:any)=>({
 rank:Number(p.draft_rank)||undefined,id:p.id,code:p.code,name:p.web_name,first:p.first_name,last:p.second_name,team:p.team,pos:p.element_type,
 form:Number(p.form),points:p.total_points,avg:Number(p.points_per_game),minutes:p.minutes,starts:p.starts,status:p.status,
 chance:p.chance_of_playing_next_round??null,news:p.news||'',games:played(p.team),
 recent:weekStats.map((stats,i)=>{const n=played(p.team,history[i]),id=ids.get(p.code);return n&&id&&stats.has(id)?Math.round(stats.get(id)!/n):null})
 }));
 if(players.some(p=>!Number.isFinite(p.form)||!teams.some(t=>t.id===p.team)))throw Error('Ufullstendig oversikt');
 return {date,players,weeks,teams,fixtures:games,history}
}

// Draft supplies three upcoming weeks even when the full fixture feed is unavailable.
export function draftOnly(d:any,old:Data,date:string):Data{
 if(!d?.events?.data||!Array.isArray(d.elements)||!d.fixtures||!d.teams.every((t:any)=>old.teams.find(o=>o.id===t.id)?.code===t.code))throw Error('Ugyldig Draft-fil');
 const weeks=Object.keys(d.fixtures).map(Number);
 const upcoming=Object.values(d.fixtures).flat() as any[];
 const calendar=old.fixtures.filter(f=>!weeks.includes(f.week)&&!upcoming.some(m=>m.team_a===f.away&&m.team_h===f.home)).map(f=>({event:f.week,team_h:f.home,team_a:f.away,team_h_difficulty:f.h,team_a_difficulty:f.a,kickoff_time:f.date,finished:f.week<=d.events.current&&new Date(f.date).getTime()+7200000<Date.parse(date)}));
 for(const g of upcoming){
  const original=old.fixtures.find(f=>f.home===g.team_h&&f.away===g.team_a);
  calendar.push({...g,team_h_difficulty:original?.h||3,team_a_difficulty:original?.a||3})
 }
 const copy=pack(d,calendar,{},date,{elements:[],teams:d.teams});
 if(!copy.players.every(p=>Number.isInteger(p.id)&&typeof p.name==='string'&&typeof p.first==='string'&&typeof p.last==='string'&&typeof p.news==='string'&&Number.isFinite(p.minutes)&&Number.isFinite(p.avg)&&Number.isFinite(p.starts)&&Number.isFinite(p.points)&&Number.isInteger(p.pos)&&p.pos>=1&&p.pos<=4)||!copy.weeks.every(w=>Number.isFinite(Date.parse(w.deadline))&&Number.isFinite(Date.parse(w.waiver)))||!copy.fixtures.every(m=>old.teams.some(t=>t.id===m.home)&&old.teams.some(t=>t.id===m.away)))throw Error('Ufullstendig fil');
 return {...copy,partial:true}
}
