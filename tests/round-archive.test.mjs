import {test} from 'node:test'
import assert from 'node:assert/strict'
import {makeRoundArchive} from '../lib/round-archive.ts'
const week={id:16,deadline:'2026-12-19T11:00:00Z',waiver:'',finished:false}
const picks={picks:Array.from({length:15},(_,i)=>({element:i+1,position:i+1})).reverse()}
const live={elements:Object.fromEntries(picks.picks.map(p=>[p.element,{stats:{total_points:p.element}}]))}
test('archive uses the selected round picks, orders them, and excludes bench from live total',()=>{
 const a=makeRoundArchive(week,picks,live,null,1000000001)
 assert.equal(a.round,16)
 assert.equal(a.lineup.length,15)
 assert.equal(a.lineup[0].id,1)
 assert.equal(a.lineup.at(-1).points,15)
 assert.equal(a.report.actual,66)
 assert.equal(a.report.forecast,null)
})
test('final totals are official even if FPL did not return a full archived lineup',()=>{
 const a=makeRoundArchive({...week,finished:true},{picks:picks.picks.slice(0,11)},live,{history:[{entry:1000000001,event:16,points:69}]},1000000001)
 assert.equal(a.lineup.length,0)
 assert.equal(a.report.actual,69)
 assert.equal(a.report.final,true)
})
test('unavailable player points are not displayed as zero',()=>{
 const a=makeRoundArchive(week,picks,{elements:{1:{stats:{total_points:0}}}},null,1000000001)
 assert.equal(a.lineup[0].points,0)
 assert.equal(a.lineup[1].points,null)
 assert.equal(a.report.actual,null)
})
test('Individual forecasts are locked to the exact pre-deadline snapshot, never replayed or post-deadline',()=>{
 const snap={round:16,deadline:week.deadline,captured:'2026-12-19T10:00:00Z',ratings:{1:4.6,15:0,999:4}}
 const a=makeRoundArchive(week,picks,live,null,1,snap)
 assert.deepEqual(a.playerForecast,{captured:snap.captured,ratings:{1:4.6,15:0}})
 for(const bad of [{...snap,replayed:true},{...snap,captured:week.deadline},{...snap,round:15},{...snap,deadline:'2026-12-18T11:00:00Z'}])
  assert.equal(makeRoundArchive(week,picks,live,null,1,bad).playerForecast,undefined)
})
