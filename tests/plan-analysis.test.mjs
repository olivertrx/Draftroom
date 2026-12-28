import {test} from 'node:test'
import assert from 'node:assert/strict'
import {planAnalysis} from '../lib/plan-analysis.ts'
import {effect} from '../lib/league.ts'
import data from '../lib/snapshot.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}
const base=league.squad
const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
const after=(ids,t)=>ids.map(id=>id===t.out?t.inc:id)
const ops=[2,3].map(pos=>({out:base.find(id=>pool[id].pos===pos),inc:league.free.find(id=>pool[id].pos===pos)}))
test('Combined two-waiver plan and marginal contribution agree with optimized per-round XI',()=>{
 const a=planAnalysis(data,base,ops,16)
 assert.equal(a.weeks.length,3)
 const next=after(base,ops[0]), final=after(next,ops[1])
 const r=effect(data,base,final,16), onlySecond=effect(data,next,final,16)
 const one=n=>+n.toFixed(1)
 assert.equal(a.steps[1].overall,one(r.reduce((s,w)=>s+w.gain,0)))
 assert.equal(a.steps[1].marginal,one(onlySecond.reduce((s,w)=>s+w.gain,0)))
 assert.equal(one(a.steps[0].marginal+a.steps[1].marginal),a.steps[1].overall)
 assert.deepEqual(a.weeks.map(w=>w.totals.at(-1)),r.map(w=>one(w.estimated)))
})
test('Club exposure is grouped by starters per round, without altering expected points',()=>{
 const team=pool[base[0]].team
 const sameClub={...data,players:data.players.map(p=>base.includes(p.id)?{...p,team}:p)}
 const a=planAnalysis(sameClub,base,[],16)
 const e=a.exposures.find(e=>e.team.id===team&&e.week===16)
 assert.equal(e.players.length,11);assert.equal(e.prior,11)
 assert.equal(a.totals[0],+effect(sameClub,base,base,16).reduce((n,r)=>n+r.original,0).toFixed(1))
})
test('Reject invalid replacements and cap at round 38',()=>{
 assert.equal(planAnalysis(data,base,[{out:ops[0].out,inc:ops[1].inc}],16),null)
 assert.equal(planAnalysis(data,base,[ops[0],ops[0]],16),null)
 assert.equal(planAnalysis(data,base,[],38).weeks.length,1)
})
