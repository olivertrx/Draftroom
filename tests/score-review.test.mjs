import {test} from 'node:test'
import assert from 'node:assert/strict'
import {snapshotRatings,scoreReview} from '../lib/score-review.ts'
import data from '../lib/snapshot.json' with {type:'json'}
const week=data.weeks.find(w=>w.id===16)
const ids=Array.from({length:11},(_,i)=>i+100)
const selection={picks:ids.map((element,i)=>({element,position:i+1,multiplier:1}))}
const live={elements:Object.fromEntries(ids.map((id,i)=>[id,{stats:{total_points:i===0?-1:4}}]))}
const captured=new Date(Date.parse(week.deadline)-60000).toISOString()
const saved={round:week.id,deadline:week.deadline,captured,ratings:Object.fromEntries(ids.map(id=>[id,5]))}
test('Scores the real eleven, without bench points while the round is live',()=>{
 assert.deepEqual(scoreReview(week,selection,live,{},saved,1000000001),{round:16,actual:39,final:false,forecast:55,captured})
})
test('Official final total includes substitutes and zeros are not treated as missing',()=>{
 const result=scoreReview({...week,finished:true},selection,live,{history:[{entry:1000000001,event:16,points:0}]},saved,1000000001)
 assert.equal(result.final,true);assert.equal(result.actual,0)
})
test('Historic missing or post-deadline ratings never invent a forecast',()=>{
 assert.equal(scoreReview(week,selection,live,{},null,1000000001).forecast,null)
 assert.equal(scoreReview(week,selection,live,{},{...saved,captured:week.deadline},1000000001).forecast,null)
 assert.equal(scoreReview(week,{picks:selection.picks.slice(0,10)},live,{},saved,1000000001).actual,null)
})
test('Capture is only possible with a fresh read strictly before deadline',()=>{
 const at=Date.parse(captured)
 assert.ok(snapshotRatings({...data,date:captured},week,at))
 assert.equal(snapshotRatings({...data,date:captured},{...week},Date.parse(week.deadline)),null)
 assert.equal(snapshotRatings({...data,date:captured,partial:true},week,at),null)
})
