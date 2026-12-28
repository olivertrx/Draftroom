import {cupData,fallbackCup} from './cup-feed.ts';
import {pack,draftOnly} from './feed.ts'
import {type League,entryID,leagueID,parseLeague,configured} from './league.ts'
import type {Data} from './football.ts'
import type {ScoreReview} from './score-review.ts'
const draftUrl='https://draft.premierleague.com/api/'
const fplUrl='https://fantasy.premierleague.com/api/'
async function get(url:string,timeout=11500){
 const response=await fetch(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(timeout)})
 if(!response.ok)throw Error('FPL svarte '+response.status)
 return response.json() as Promise<any>
}
export function fetchDraft(path:string){return get(draftUrl+path,4800).catch(()=>null)}
export type LiveData=Data & {league?:League,roundReview?:ScoreReview|null,prepared?:{round:number,captured:string}|null}
export async function fetchData(snapshot:Data):Promise<LiveData>{
 const safe=(url:string)=>get(url).catch(()=>null)
 const first=get(draftUrl+'bootstrap-static')
 const cup=first.then(d=>cupData(d.elements.map((p:any)=>({id:p.id,code:p.code,first:p.first_name,last:p.second_name,name:p.web_name,team:p.team})),d.teams.map((t:any)=>({id:t.id,code:t.code,name:t.name,short:t.short_name})))).catch(()=>null)
 const players=first.then(async draft=>{
  const latest=draft.events.data.filter((x:any)=>x.finished).slice(-5)
  const history:Record<number,any>={}
  await Promise.all(latest.map(async(w:any)=>{
    const data=await safe(fplUrl+'event/'+w.id+'/live/')
    if(data?.elements?.length>400)history[w.id]=data
  }))
  return history
 })
 const [draft,details,ownership,fixtures,standard,selection,transactions,history]=await Promise.all([
  first,configured?safe(draftUrl+'league/'+leagueID+'/details'):null,configured?safe(draftUrl+'league/'+leagueID+'/element-status'):null,
  safe(fplUrl+'fixtures/'),safe(fplUrl+'bootstrap-static/'),
  configured?first.then(d=>safe(draftUrl+'entry/'+entryID+'/event/'+d.events.current)):null,
  configured?safe(draftUrl+'draft/league/'+leagueID+'/transactions'):null,players])
 const at=new Date().toISOString()
 const data:LiveData=fixtures&&standard?pack(draft,fixtures,history,at,standard):draftOnly(draft,snapshot,at)
 let timer:ReturnType<typeof setTimeout>|undefined;
 const cups=await Promise.race([cup,new Promise<null>(resolve=>{timer=setTimeout(()=>resolve(null),5500);})])??fallbackCup(data.players,data.teams);
 clearTimeout(timer);
 data.cupCoverage=cups.coverage;
 for(const player of data.players){const signal=cups.signals.get(player.id);if(signal)player.cup=signal;}
 try{
  if(configured)data.league=parseLeague(details,ownership,selection,transactions,draft.events.current,data,at)
 }catch{console.warn('Kunne ikke bekrefte alle ligatroppene. Beholder siste gyldige eierliste.')}
 return data
}
