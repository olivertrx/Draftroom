import {test} from 'node:test'
import assert from 'node:assert/strict'
import league from '../lib/league-snapshot.json' with {type:'json'}
import {compareSquads} from '../lib/squad-status.ts'
const base=league.squad, replacement=999999
test('A planned transfer is shown only in the plan until FPL confirms it',()=>{
 const after=base.map((id,i)=>i===3?replacement:id)
 const before=compareSquads(league,after,league.week+1)
 assert.deepEqual(before.onlyFpl,[base[3]])
 assert.deepEqual(before.onlyPlan,[replacement])
 const updated={...league,sides:league.sides.map(s=>s.id===1000000001?{...s,ids:after}:s)}
 assert.deepEqual(compareSquads(updated,after,league.week+1).onlyPlan,[])
})
test('Do not claim a confirmed lineup from a reconciled plan, another round, or outdated picks',()=>{
 assert.equal(compareSquads(league,base,league.week).official,undefined)
 const verified={...league,officialPicks:base}
 assert.equal(compareSquads(verified,base,league.week).lineupMatches,true)
 assert.equal(compareSquads(verified,base,league.week+1).lineupMatches,null)
 const after=base.slice()
 ;[after[10],after[12]]=[after[12],after[10]]
 assert.equal(compareSquads(verified,after,league.week).lineupMatches,false)
 assert.equal(compareSquads({...league,officialPicks:[replacement,...base.slice(1)]},base,league.week).official,undefined)
})
