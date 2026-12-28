
import {eventLive} from '../lib/event-live.ts';
import {readMatchday} from '../lib/matchday.ts';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
process.env.NEXT_PUBLIC_DRAFT_ENTRY_ID='208937';
process.env.NEXT_PUBLIC_DRAFT_LEAGUE_ID='40270';
const {fetchData}=await import('../lib/fetch-data.ts');
mkdirSync('pages-feed',{recursive:true});
const old=JSON.parse(readFileSync('lib/snapshot.json','utf8'));
const data=await fetchData(old);
if(data.partial||!data.players?.length||data.weeks?.length!==38||data.league?.id!==40270||data.league.squad?.length!==15||!data.league.sides.some(s=>s.id===208937&&s.name==='Selvmaal'))throw Error('FPL data not verified; keep previous snapshot.');
const league=data.league;delete data.league;delete data.roundReview;delete data.prepared;
writeFileSync('pages-feed/default-lag.json',JSON.stringify({league,entryID:208937,asOf:league.asOf}));
writeFileSync('pages-feed/data.json',JSON.stringify(data));
const now=Date.now();
const rounds=[data.weeks.filter(w=>Date.parse(w.deadline)<=now).at(-1)?.id,data.weeks.find(w=>Date.parse(w.deadline)>now)?.id].filter(Boolean);
for(const round of new Set(rounds)){
 try{const {raw,at}=await eventLive(round);const day=readMatchday(round,raw,at);if(day.matches.length)writeFileSync('pages-feed/matchday-'+round+'.json',JSON.stringify(day))}
 catch(error){console.warn('Matchday unavailable',round,error.message)}
}
