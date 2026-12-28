import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../lib/snapshot.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}
import {best,forecast,games} from '../lib/football.ts'
import {leagueProjections,projectedGap} from '../lib/league-projections.ts'

const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
test('all league projections use the best legal XI from real rostered players',()=>{
 const totals=leagueProjections(data,pool,league.sides,17)
 assert.equal(Object.keys(totals).length,league.sides.length)
 for(const {ids,id} of league.sides){
  const xp=id=>forecast(pool[id],games(data,pool[id].team,17)).points
  const expected=best(ids,pool,xp).slice(0,11).reduce((sum,id)=>sum+xp(id),0)
  assert.equal(totals[id],Number(expected.toFixed(1)))
 }
})
test('unknown round and invalid squad do not show a false zero',()=>{
 assert.deepEqual(leagueProjections(data,pool,league.sides,99),{})
 const s=league.sides[0]
 const invalid={...s,ids:[...s.ids.slice(0,-1),s.ids[0]]}
 assert.equal(leagueProjections(data,pool,[invalid],17)[s.id],undefined)
})

test('projected gap shrinks when Eksempellag 1 outscores the current leader',()=>{
 const me={id:1,points:712},leader={id:2,points:742}
 assert.deepEqual(projectedGap(me,leader,{1:52.8,2:50.1}),{own:52.8,first:50.1,swing:2.7,after:27.3})
 assert.equal(projectedGap(me,leader,{1:50,2:52.1}).after,32.1)
 assert.equal(projectedGap(me,{...leader,points:713},{1:52.8,2:50.1}).after,-1.7)
 assert.equal(projectedGap(me,leader,{1:52}),null)
})
