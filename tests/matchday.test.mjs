import test from 'node:test'
import assert from 'node:assert/strict'
import {readMatchday,matchClock,playerMatches,primaryMatch,countdown,roundMatches} from '../lib/matchday.ts'

const start='2026-12-26T20:00:00Z'
const fixture={id:169,event:17,kickoff_time:start,team_h:17,team_a:15,started:false,minutes:0}
const second={...fixture,id:170,team_h:15,team_a:1,kickoff_time:'2026-12-27T19:00:00Z'}
const player={id:411,team:15}
const stat=(value,points)=>({stat:'minutes',value,points})
const frame=(changes={},elements={})=>readMatchday(17,{fixtures:[{...fixture,...changes}],elements}).matches[0]

test('Nedtelling viser dager, timer og sekunder og forutsetter ikke at kampen har startet',()=>{
 const at=Date.parse(start)
 assert.equal(countdown(start,at-25*3600000),'1d 1t')
 assert.equal(countdown(start,at-62*60000),'1t 2m')
 assert.equal(countdown(start,at-59001),'1m 00s')
 assert.equal(countdown(start,at-1),'0m 01s')
 assert.equal(countdown(start,at),'Avventer')
 assert.equal(countdown(null,at),'Ikke satt')
 assert.equal(frame({postponed:true}).phase,'postponed')
})
test('Kampen går fra avspark til slutt, også før bonuspoengene er endelige',()=>{
 assert.equal(frame().phase,'scheduled')
 const live=frame({started:true,team_h_score:0,team_a_score:1,minutes:73})
 assert.deepEqual([live.phase,live.clock,live.homeScore,live.awayScore],['live','73′',0,1])
 assert.equal(frame({started:true,finished_provisional:true}).phase,'done')
 assert.equal(frame({started:true,finished:true}).phase,'done')
 assert.equal(frame().homeScore,null)
})
test('Poeng, spilletid, null og minuspoeng hører til riktig kamp i dobbeltrunde',()=>{
 const live={fixtures:[second,{...fixture,started:true}],elements:{
  411:{stats:{total_points:10},explain:[[[stat(71,2),{stat:'bonus',points:2},{stat:'goals_scored',points:8}],169],[[stat(4,1),{stat:'red_cards',points:-3}],170]]},
  155:{explain:[[[stat(0,0)],169]]},99:{explain:[[[stat(90,2)],998]]}
 }}
 const day=readMatchday(17,live)
 const games=playerMatches(day.matches,player)
 assert.deepEqual(games.map(m=>m.id),[169,170])
 assert.deepEqual(games.map(m=>m.players[player.id]),[{points:12,minutes:71},{points:-2,minutes:4}])
 assert.equal(games[0].players[155].points,0)
 assert.equal(games[0].players[99],undefined)
 assert.equal(games[0].clock,'≈71′')
 assert.equal(primaryMatch(games).id,169)
 games[0].phase='done'
 assert.equal(primaryMatch(games).id,170)
 games[0].phase='live'
 assert.equal(primaryMatch(games).id,169)
 assert.equal(primaryMatch([]),undefined)
 assert.equal(playerMatches(day.matches,{...player,team:2}).length,2)
})
test('ESPN brukes bare for klokke ved samme hjemmelag, bortelag og avspark',()=>{
 const f=frame({started:true})
 const e={date:'2026-12-26T20:00Z',competitions:[{competitors:[{homeAway:'home',team:{id:'361'}},{homeAway:'away',team:{id:'382'}}]}],status:{displayClock:"90'+6'",type:{state:'in',name:'STATUS_SECOND_HALF'}}}
 assert.equal(matchClock(f,[e]),'90+6′')
 assert.equal(matchClock({...f,home:15,away:17},[e]),null)
 assert.equal(matchClock({...f,date:second.kickoff_time},[e]),null)
 assert.equal(matchClock({...f,phase:'done'},[e]),null)
 e.status.type.name='STATUS_HALFTIME'
 assert.equal(matchClock(f,[e]),'Pause')
 e.status.type.state='post'
 assert.equal(matchClock(f,[e]),null)
})
test('Manglende eller feil data skal ikke dekke en annen runde eller sesong',()=>{
 assert.throws(()=>frame({event:18}))
 assert.throws(()=>frame({kickoff_time:'2025-12-26T20:00:00Z'}))
 assert.throws(()=>readMatchday(17,{fixtures:[]}))
 assert.throws(()=>readMatchday(17,{fixtures:[fixture,fixture]}))
 const data={fixtures:[{week:18,home:15,away:1,date:second.kickoff_time}]}
 const frames=roundMatches(data,18,readMatchday(17,{fixtures:[fixture]}))
 assert.equal(frames[0].date,second.kickoff_time)
 assert.equal(frames[0].phase,'scheduled')
 assert.equal(frames[0].players[411],undefined)
})

test('Kun riktig rundes offisielle ellever oppdaterer foreløpig sum, fasiten står fast',async()=>{
 const {matchdayReview}=await import('../lib/matchday.ts')
 const ids=Array.from({length:15},(_,i)=>i+1)
 const day=readMatchday(17,{fixtures:[fixture],elements:Object.fromEntries(ids.map(i=>[i,{stats:{total_points:i}}]))})
 const report={round:17,actual:52,final:false}
 assert.equal(matchdayReview(report,ids,day).actual,66)
 assert.equal(matchdayReview({...report,final:true},ids,day).actual,52)
 assert.equal(matchdayReview(report,ids.slice(0,10),day).actual,52)
 assert.equal(matchdayReview({...report,round:18},ids,day).actual,52)
})

test('Locked player card separates actual round performance from season stats and unplayed games', async()=>{
 const {roundPlayerPerformance}=await import('../lib/matchday.ts')
 const player={id:99,team:1}
 const m=(phase,players={})=>({id:1,home:1,away:2,date:'2027-01-01T20:00:00Z',phase,clock:null,homeScore:null,awayScore:null,players})
 const day={round:19,fetched:0,matches:[m('scheduled')],totals:{99:0}}
 assert.deepEqual(roundPlayerPerformance(day,player,false),{matches:day.matches,played:0,minutes:null,points:null})
 day.matches=[m('done',{99:{points:7,minutes:90}}),{...m('scheduled'),id:2}]
 day.totals[99]=7
 const live=roundPlayerPerformance(day,player,false)
 assert.equal(live.points,7)
 assert.equal(live.minutes,90)
 assert.equal(live.played,1)
 day.matches=[m('done',{99:{points:0,minutes:0}})]
 day.totals[99]=0
 assert.equal(roundPlayerPerformance(day,player,true).points,0)
 assert.equal(roundPlayerPerformance(day,player,true).minutes,0)
})
test('FP variance compares only all completed games against the locked round total',async()=>{
 const {playerForecastComparison}=await import('../lib/matchday.ts')
 assert.equal(playerForecastComparison([{phase:'done'}],4,4.6),-0.6)
 assert.equal(playerForecastComparison([{phase:'done'},{phase:'scheduled'}],4,4.6),null)
 assert.equal(playerForecastComparison([{phase:'done'},{phase:'done'}],9,4.6),4.4)
 assert.equal(playerForecastComparison([{phase:'done'}],0,0),0)
 assert.equal(playerForecastComparison([{phase:'live'}],4,1),null)
 assert.equal(playerForecastComparison([{phase:'done'}],4,undefined),null)
})
