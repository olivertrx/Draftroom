import test from 'node:test'
import assert from 'node:assert/strict'
import {activeWeek,allowed,best,formation,forms,forecast,fresh,games,initial,lineup,norm,replace,validate} from '../lib/football.ts'
import data from '../lib/snapshot.json' with {type:'json'}
import {existsSync} from 'node:fs'
const pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
test('15 spillere i demotroppen og riktig benkerekkefølge',()=>{
 assert.deepEqual(initial.map(id=>pool[id].pos),[1,2,2,2,3,3,3,3,4,4,4,1,2,2,3])
 assert.equal(formation(initial,pool),'3-4-3')
 assert.ok(validate(initial,pool))
 assert.ok(!validate([...initial.slice(0,14),initial[1]],pool))
})
test('alle gyldige formasjoner og alle par av benk og startere',()=>{
 const legal=[]
 for(let def=3;def<=5;def++)for(let mid=0;mid<=5;mid++)for(let fwd=1;fwd<=3;fwd++){
  if(1+def+mid+fwd===11)legal.push([def,mid,fwd].join('-'))
 }
 assert.deepEqual([...forms].sort(),legal.sort())
 for(const form of forms){
  const arr=lineup(initial,pool,form)
  assert.equal(formation(arr,pool),form)
  assert.ok(validate(arr,pool))
  for(const a of arr.slice(0,11))for(const b of arr.slice(11)){
    const next=replace(arr,a,b)
    assert.equal(validate(next,pool),forms.includes(formation(next,pool))&&((pool[a].pos===1)===(pool[b].pos===1)))
    assert.deepEqual(replace(next,a,b),arr)
  }
 }
})
test('alle runder har gyldige estimater og optimalt gyldig uttak',()=>{
 for(const week of data.weeks){
  const estimates=Object.fromEntries(data.players.map(p=>[p.id,forecast(p,games(data,p.team,week.id))]))
  for(const s of Object.values(estimates)){assert.ok(Number.isFinite(s.points));assert.ok(s.mins>=0&&s.mins<=180)}
  const get=id=>estimates[id].points
  const arr=best(initial,pool,get)
  assert.ok(validate(arr,pool))
  const total=a=>a.slice(0,11).reduce((s,id)=>s+get(id),0)
  assert.ok(total(arr)+1e-6>=total(initial))
 }
})
test('eierskap i privat liga utløper og overstyrer rangering',()=>{
 const plan=fresh(), q=data.players.find(p=>p.pos===3&&p.status==='a'&&!initial.includes(p.id))
 assert.ok(!allowed(q,plan,16))
 plan.ownership[q.id]={mode:'taken',week:16};assert.ok(!allowed(q,plan,16))
 plan.ownership[q.id]={mode:'free',week:16};assert.ok(allowed(q,plan,16))
 assert.ok(!allowed(q,plan,17))
 assert.ok(!allowed({...q,status:'u'},plan,16))
 assert.ok(validate(replace(initial,initial[4],q.id),pool))
 assert.ok(!validate(replace(initial,initial[1],q.id),pool))
 assert.equal(norm('Ødegaard'),norm('Odegaard'))
})
test('rundefrist, nullrunde, dobbeltrunde, skade og kamper',()=>{
 const week=data.weeks.find(w=>w.id===16)
 assert.equal(activeWeek(data,Date.parse(week.deadline)-1),16)
 assert.equal(activeWeek(data,Date.parse(week.deadline)),17)
 assert.equal(week.waiver,'2026-12-18T11:00:00Z')
 const p=pool[411],g=games(data,15,16);
 assert.equal(g[0].opp.short,'HUL');assert.ok(g[0].home)
 assert.deepEqual(forecast(p,[]),{mins:0,points:0})
 assert.equal(forecast(p,[...g,...g]).mins,180)
 assert.deepEqual(forecast({...p,status:'i',chance:0},g),{mins:0,points:0})
})
test('klubbmerker og begge draktvarianter for hver klubb',()=>{
 for(const team of data.teams)for(const asset of ['badges/'+team.code+'.png','shirts/'+team.code+'.webp','shirts/'+team.code+'_1.webp'])assert.ok(existsSync('public/'+asset))
})
