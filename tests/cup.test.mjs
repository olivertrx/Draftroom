import test from 'node:test';
import assert from 'node:assert/strict';
import {forecast,games} from '../lib/football.ts';
import {cupFixtures,cupRows,matchCup,pageProps,fallbackCup} from '../lib/cup-feed.ts';
import data from '../lib/snapshot.json' with {type:'json'};

const cherki=data.players.find(p=>p.code===466052);
const now=Date.parse('2026-12-16T23:50:00Z');
const cup=fallbackCup(data.players,data.teams,now).signals.get(cherki.id);
const next=games(data,cherki.team,16);
test('Cherki: Bradford updates minutes but not observed FPL numbers',()=>{
 const before=forecast(cherki,next),after=forecast({...cherki,cup},next);
 assert.equal(before.mins,20);
 assert.equal(after.mins,27);
 assert.equal(after.cupMinutes,7);
 assert.equal(after.cup.goals,1);
 assert.equal(after.cup.assists,3);
 assert.equal(cherki.form,0.6);
 assert.equal(cherki.points,57);
 assert.ok(after.points>=before.points && after.points-before.points<1);
});
test('cup never overrides injuries, and absent or expired data does not change projections',()=>{
 for(const changes of [{status:'i',chance:0},{status:'d',chance:75},{status:'s',chance:0}]){
  const before=forecast({...cherki,...changes},next),after=forecast({...cherki,...changes,cup},next);
  assert.equal(after.mins,before.mins);
  assert.equal(after.points,before.points);
 }
 for(const date of ['2026-12-10T15:00:00Z','2026-12-26T15:00:00Z',null]){
  const fixtures=next.map(f=>({...f,date}));
  assert.deepEqual(forecast({...cherki,cup},fixtures),forecast(cherki,fixtures));
 }
 assert.equal(fallbackCup(data.players,data.teams,Date.parse('2026-12-30')).signals.size,0);
});
test('no bonus for cameo or unknown minutes, one bonus in a double gameweek',()=>{
 for(const signal of [{...cup,started:false},{...cup,minutes:null},{...cup,minutes:59}]){
  assert.equal(forecast({...cherki,cup:signal},next).cupMinutes,0);
 }
 assert.equal(forecast({...cherki,cup},[...next,...next]).cupMinutes,7);
});
test('only completed cup fixtures and confirmed identities enter the forecast',()=>{
 const comp={id:133,slug:'efl-cup',name:'Carabao Cup'};
 const clubs=new Set(['manchestercity']);
 const entry={id:'2222',pageUrl:'/matches/city-v-bradford/abcd#2222',home:{id:'1',name:'Manchester City'},away:{id:'2',name:'Bradford City'},status:{utcTime:cup.date,finished:true}};
 const page={details:{id:133},fixtures:{allMatches:[entry,{...entry,status:{...entry.status,finished:false}},{...entry,pageUrl:'https://example.com/#2222'}]}};
 const safe=pageProps('<script id="__NEXT_DATA__" type="application/json">'+JSON.stringify({props:{pageProps:page}})+'</script>');
 const fixtures=cupFixtures(safe,comp,clubs,now);
 assert.equal(fixtures.length,1);
 const match={general:{matchId:'2222',finished:true,parentLeagueId:133,homeTeam:{id:1},awayTeam:{id:2}},content:{lineup:{homeTeam:{id:1,starters:[{id:101,name:'Rayan Cherki'},...Array.from({length:10},(_,i)=>({id:200+i,name:'Player '+i}))]}},playerStats:{101:{optaId:'466052',teamId:1,stats:[{stats:{'Minutes played':{key:'minutes_played',stat:{value:80}},Goals:{key:'goals',stat:{value:1}}}}]}}}};
 const rows=cupRows(match,fixtures[0],clubs);
 assert.equal(rows[0].cup.minutes,80);
 assert.equal(rows[0].cup.assists,null);
 assert.equal(matchCup(data.players,data.teams,rows,now).get(cherki.id)?.id,'2222');
 assert.equal(matchCup(data.players,data.teams,[{...rows[0],team:'Liverpool'}],now).size,0);
 assert.equal(cupRows({...match,general:{...match.general,matchId:'1111'}},fixtures[0],clubs).length,0);
});
