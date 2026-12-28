import {fetchData,type LiveData} from '../../../lib/fetch-data';
import snapshot from '../../../lib/snapshot.json';
import {refreshScoreReview} from '../../../lib/score-store';
import type {Data} from '../../../lib/football';
export const dynamic='force-dynamic';
let previous:LiveData|undefined;
export async function GET(){
 const send=(d:LiveData)=>Response.json(d,{headers:{'Cache-Control':'private, no-store'}});
 if(previous?.league&&Date.now()-Date.parse(previous.date)<12000&&!previous.weeks.some(w=>[w.deadline,w.waiver].some(t=>Date.parse(previous!.date)<Date.parse(t)&&Date.parse(t)<=Date.now())))return send(previous);
 try{
  const fresh=await fetchData(snapshot as Data);
  try{
   const report=await refreshScoreReview(fresh);
   fresh.roundReview=report.result;
   fresh.prepared=report.prepared;
  }catch{console.warn('Kunne ikke laste poengsammenligning');}
  previous=fresh;
  console.info('FPL-oppdatering',previous.players.length,previous.league?.sides.length??0,previous.league?.free.length??0);
  return send(previous)
 }catch{return Response.json({error:'FPL-data er midlertidig utilgjengelig'},{status:503,headers:{'Cache-Control':'no-store'}})}
}
