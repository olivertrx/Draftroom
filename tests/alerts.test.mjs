import test from 'node:test'
import assert from 'node:assert/strict'
import {changes,followWeek} from '../lib/alerts.ts'
import {market,recommendations,attach} from '../lib/league.ts'
import {fresh,activeWeek} from '../lib/football.ts'
import l from '../lib/league-snapshot.json' with {type:'json'}
import a from '../lib/snapshot.json' with {type:'json'}
const p=attach(fresh(),l,a,16)
const eligible=league=>a.players.filter(market(league,a,p,16,Date.parse(l.asOf)).eligible)
test('Konkurrent tar anbefalt spiller og frigjør en annen. Ny liste og kun ett varsel',()=>{
 const n=structuredClone(l),s=n.sides[0],inc=recommendations(a,p.base,eligible(l),16,[])[0].inc
 const player=id=>a.players.find(t=>t.id===id)
 const out=s.ids.find(id=>player(id).pos===player(inc).pos&&player(id).status==='a')
 s.ids[s.ids.indexOf(out)]=inc;n.free[n.free.indexOf(inc)]=out
 n.deals.unshift({id:l.deals[0].id+1,in:inc,out,team:s.id,week:16,kind:'w'})
 const notes=changes(l,n,a,a)
 assert.equal(notes.length,1);assert.ok(notes[0].body.includes(player(out).name))
 assert.ok(!eligible(n).some(x=>x.id===inc)&&eligible(n).some(x=>x.id===out))
 assert.ok(recommendations(a,p.base,eligible(n),16,[]).every(x=>x.inc!==inc))
 assert.deepEqual(changes(n,n,a,a),[])
 n.deals=[];assert.equal(changes(l,n,a,a).length,1)
})
test('Skade, friskmelding, flyttet frist og ingen duplikater',()=>{
 const b=structuredClone(a),x=b.players.find(t=>t.id===l.squad[0])
 x.status='d';x.chance=50;b.weeks[15].deadline='2026-12-19T13:00:00Z'
 const items=changes(l,l,a,b)
 assert.equal(items.length,2);assert.match(items[0].title,/50 %/)
 assert.deepEqual(changes(l,l,b,b),[])
 assert.match(changes(l,l,b,a)[0].title,/Tilgjengelig/)
})
test('Lagfristen velger neste runde, men bevarer et senere valg',()=>{
 const n=Date.parse(a.weeks[15].deadline)
 assert.equal(activeWeek(a,n-1),16);assert.equal(activeWeek(a,n),17)
 assert.equal(followWeek(16,16,17),17);assert.equal(followWeek(19,16,17),19)
 assert.equal(activeWeek(a,Date.parse(a.weeks[37].deadline)+1),38)
})
