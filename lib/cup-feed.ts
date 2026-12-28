import type {Player,Team} from './football.ts';
import {norm} from './football.ts';
import type {CupMatch} from './cup-model.ts';
import recentSnapshot from './recent-cup-snapshot.json' with {type:'json'};

const origin='https://www.fotmob.com';
const comps=[{id:133,slug:'efl-cup',name:'Carabao Cup'},{id:132,slug:'fa-cup',name:'FA-cupen'}] as const;
type Competition=(typeof comps)[number];
const day=86_400_000;
const aliases:Record<string,string>={
 afcbournemouth:'bournemouth',mancity:'manchestercity',manutd:'manchesterunited',brighton:'brightonandhovealbion',
 leeds:'leedsunited',newcastle:'newcastleunited',nottmforest:'nottinghamforest',
 spurs:'tottenhamhotspur',wolves:'wolverhamptonwanderers',
};
const club=(s:string)=>aliases[norm(s)]||norm(s);
type Fixture={id:string,path:string,date:string,home:{name:string,id:string},away:{name:string,id:string},comp:Competition};
type Row={code?:number,name:string,team:string,cup:CupMatch};
type FixtureSide={name:string,id:string|number};
const snapshot=recentSnapshot as Row[];

export function pageProps(html:string):any{
 const raw=html.match(/<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i)?.[1];
 if(!raw)throw Error('Cupdata mangler');
 return JSON.parse(raw)?.props?.pageProps;
}
function side(x:any):x is FixtureSide{return typeof x?.name==='string'&&/^\d+$/.test(String(x.id))}
export function cupFixtures(page:any,comp:Competition,clubs:Set<string>,now:number):Fixture[]{
 if(Number(page?.details?.id)!==comp.id||!Array.isArray(page?.fixtures?.allMatches))return [];
 return page.fixtures.allMatches.flatMap((x:any)=>{
  const date=x?.status?.utcTime,stamp=Date.parse(date),id=String(x?.id),m=typeof x?.pageUrl==='string'&&x.pageUrl.match(/^\/matches\/[a-z0-9-]+\/[a-z0-9]+#(\d+)$/i);
  if(!x?.status?.finished||x.status.cancelled||x.status.awarded||!m||m[1]!==id||!side(x.home)||!side(x.away)||!Number.isFinite(stamp)||stamp>now||now-stamp>8*day||![x.home,x.away].some(t=>clubs.has(club(t.name))))return [];
  return [{id,path:x.pageUrl.split('#')[0],date,home:{name:x.home.name,id:String(x.home.id)},away:{name:x.away.name,id:String(x.away.id)},comp}];
 });
}
const count=(x:unknown,max:number)=>typeof x==='number'&&Number.isInteger(x)&&x>=0&&x<=max?x:null;
export function cupRows(page:any,fixture:Fixture,clubs:Set<string>):Row[]{
 const g=page?.general,l=page?.content?.lineup,stats=page?.content?.playerStats;
 if(String(g?.matchId)!==fixture.id||!g?.finished||Number(g.parentLeagueId??g.leagueId)!==fixture.comp.id||
    String(g?.homeTeam?.id)!==fixture.home.id||String(g?.awayTeam?.id)!==fixture.away.id)return [];
 return ([['homeTeam',fixture.home,fixture.away],['awayTeam',fixture.away,fixture.home]] as const).flatMap(([key,own,opp])=>{
  const team=l?.[key], starters=team?.starters, subs=team?.subs;
  if(!clubs.has(club(own.name))||String(team?.id)!==own.id||!Array.isArray(starters)||starters.length!==11)return [];
  return [...starters.map(x=>({x,started:true})),...(Array.isArray(subs)?subs.map(x=>({x,started:false})):[])].flatMap(({x,started})=>{
   if(!side(x))return [];
   const stat=stats?.[String(x.id)];
   if(stat&&String(stat.teamId)!==own.id)return [];
   const metrics:any[]=Array.isArray(stat?.stats)?stat.stats.flatMap((g:any)=>Object.values(g?.stats??{})):[];
   const get=(k:string,max:number)=>count(metrics.find(m=>m?.key===k)?.stat?.value,max);
   const minutes=get('minutes_played',120);
   if(!started&&!(minutes&&minutes>0))return [];
   const code=Number(stat?.optaId);
   return [{code:Number.isSafeInteger(code)&&code>0?code:undefined,name:x.name,team:own.name,
    cup:{id:fixture.id,competition:fixture.comp.name,date:fixture.date,opponent:opp.name,started,
      minutes,goals:get('goals',15),assists:get('assists',15),lowerDivision:!clubs.has(club(opp.name)),
      source:origin+fixture.path+'#'+fixture.id}}];
  });
 });
}

async function page(path:string){
 const r=await fetch(origin+path,{headers:{Accept:'text/html'},redirect:'error',signal:AbortSignal.timeout(4700)});
 if(!r.ok)throw Error('Cupkilden svarte '+r.status);
 const length=Number(r.headers.get('content-length'));
 if(length>3_500_000)throw Error('Cupkilden er for stor');
 const html=await r.text();
 if(html.length>3_500_000)throw Error('Cupkilden er for stor');
 return pageProps(html);
}
type Identity=Pick<Player,'id'|'code'|'name'|'first'|'last'|'team'>;
export function matchCup(players:Identity[],teams:Team[],rows:Row[],now:number){
 const names=new Map(teams.map(t=>[t.id,club(t.name)]));
 const byCode=new Map(players.map(p=>[p.code,p]));
 const byName=new Map<string,Set<Identity>>();
 for(const p of players){
  for(const name of new Set([p.name,p.first+' '+p.last].map(norm))){
   if(!name)continue;
   const k=(names.get(p.team)??'')+':'+name;
   if(!byName.has(k))byName.set(k,new Set());
   byName.get(k)!.add(p);
  }
 }
 const result=new Map<number,CupMatch>();
 for(const row of rows){
  const stamp=Date.parse(row.cup.date);
  if(!Number.isFinite(stamp)||stamp>now||now-stamp>8*day)continue;
  const team=club(row.team), keyed=row.code?byCode.get(row.code):undefined;
  const matching=byName.get(team+':'+norm(row.name));
  const p=keyed??(matching?.size===1?[...matching][0]:undefined);
  if(!p||names.get(p.team)!==team)continue;
  const old=result.get(p.id);
  if(!old||Date.parse(old.date)<stamp)result.set(p.id,row.cup);
 }
 return result;
}
type CupCache={at:number,rows:Row[],live:boolean,key:string};
let cached:CupCache|undefined;
let running:Promise<CupCache>|undefined;
async function load(clubs:Set<string>,now:number):Promise<CupCache>{
 const key=[...clubs].sort().join(':');
 if(cached?.key===key&&now-cached.at<(cached.live?15:4)*60_000)return cached;
 if(running)return running;
 running=(async()=>{
  const sets=await Promise.all(comps.map(async c=>{
   try{
    const data=await page('/leagues/'+c.id+'/overview/'+c.slug);
    if(Number(data?.details?.id)!==c.id||!Array.isArray(data?.fixtures?.allMatches))return null;
    return cupFixtures(data,c,clubs,now);
   }catch{return null;}
  }));
  const eligible=sets.flatMap(xs=>xs??[]).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const recent=eligible.slice(0,14);
  const results:(Row[]|null)[]=[];
  let i=0;
  // Bound fan-out; one bad cup source must not break the FPL update.
  await Promise.all(Array.from({length:Math.min(5,recent.length)},async()=>{
   while(i<recent.length){
    const n=i++,f=recent[n];
    try{const rows=cupRows(await page(f.path),f,clubs);results[n]=rows.length?rows:null;}catch{results[n]=null;}
   }
  }));
  const rows=[...results.flatMap(x=>x??[]),...(cached?.key===key?cached.rows.filter(r=>now-Date.parse(r.cup.date)<=8*day):[]),...snapshot];
  // Keep current match data ahead of cached rows and the verified snapshot.
  const unique=[...new Map(rows.map(r=>[r.cup.id+':'+r.team+':'+r.name,r] as const).reverse()).values()];
  return cached={at:now,rows:unique,live:eligible.length===recent.length&&sets.every(Boolean)&&results.every(Boolean),key};
 })();
 try{return await running;}finally{running=undefined}
}
export function fallbackCup(players:Identity[],teams:Team[],now=Date.now()){
 return {signals:matchCup(players,teams,[...(cached?.rows??[]),...snapshot],now),coverage:'partial' as const};
}
export async function cupData(players:Identity[],teams:Team[],now=Date.now()){
 const clubs=new Set(teams.map(t=>club(t.name)));
 const feed=await load(clubs,now);
 return {signals:matchCup(players,teams,feed.rows,now),coverage:(feed.live?'live':'partial') as 'live'|'partial'};
}
