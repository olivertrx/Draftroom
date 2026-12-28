import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../lib/snapshot.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}
import {scoreAccuracy,waiverAlternatives} from '../lib/draft-tools.ts'
import {effect} from '../lib/league.ts'

test('accuracy uses only matched, finished rounds and retains over- and underestimates',()=>{
 const row={round:17,forecast:55,actual:45,final:true,captured:'2026-12-20'}
 const r=scoreAccuracy([row,{...row,round:18,forecast:38,actual:45},{...row,round:19,final:false},{...row,round:20,forecast:null}])
 assert.equal(r.rows.length,2)
 assert.equal(r.meanError,8.5)
 assert.equal(r.bias,-1.5)
 assert.equal(scoreAccuracy([]).meanError,null)
})
test('waiver queue ranks only same-position upgrades and preserves the actual squad',()=>{
 const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
 const ids=[...league.squad], baseline=[...ids]
 const candidates=league.free.map(id=>pool[id]).filter(Boolean)
 let rows=[],out=0
 for(const candidate of ids){
  rows=waiverAlternatives(data,pool,ids,candidate,candidates,17)
  if(rows.length){out=candidate;break}
 }
 assert.ok(rows.length>0&&rows.length<=3)
 for(const [i,row] of rows.entries()){
  assert.equal(pool[out].pos,pool[row.id].pos)
  assert.ok(league.free.includes(row.id)&&row.gain>0&&row.minutes>=55)
  assert.ok(i===0||rows[i-1].gain>=row.gain)
  const alternative=ids.map(id=>id===out?row.id:id)
  const gain=effect(data,ids,alternative,17).reduce((s,r)=>s+r.gain,0)
  assert.equal(row.gain,Number(gain.toFixed(1)))
 }
 assert.deepEqual(ids,baseline)
})
