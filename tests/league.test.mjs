import {test} from 'node:test'
import assert from 'node:assert/strict'
import {entryID,attach,market,parseLeague,recommendations,freshLeague} from '../lib/league.ts'
import {fresh,replace,initial,validate,best,forecast,games} from '../lib/football.ts'
import data from '../lib/snapshot.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}
const now=Date.parse(league.asOf), p=attach(fresh(),league,data,16)
const pool=Object.fromEntries(data.players.map(t=>[t.id,t]))
const active=market(league,data,p,16,now)
const taken=league.sides.find(s=>s.id!==entryID).ids[0], taken2=league.sides.find(s=>s.id!==entryID).ids[1]
const free=league.free.find(id=>pool[id].pos===3&&pool[id].status==='a')
test('Semantikk for oppdaterte 15 spillere og opprinnelig tropp',()=>{
 assert.deepEqual(p.base,league.squad)
 assert.ok(validate(p.base,pool))
 assert.equal(league.sides.length,10)
 assert.equal(league.sides.find(s=>s.id===entryID).name,'Eksempellag 1')
 assert.equal(new Set(league.sides.flatMap(s=>s.ids)).size,150)
 assert.equal(league.free.length+league.locked.length+150,data.players.length)
 assert.equal(active.mode(taken),'taken')
 assert.equal(active.mode(taken2),'taken')
 assert.equal(active.mode(free),'free')
 assert.ok(league.squad.every(id=>active.mode(id)==='mine'))
})
test('Ingen dobbelte eiere, ingen manuell omgåelse av eierstatus eller låsing',()=>{
 const mod={...p,ownership:{[taken]:{week:16,mode:'free',checkedAt:now},[free]:{week:16,mode:'free',checkedAt:now}}}
 const blocked=market({...league,locked:[free]},data,mod,16,now)
 assert.ok(!blocked.eligible(pool[taken])&&!blocked.eligible(pool[free]))
 assert.ok(league.sides.every(s=>s.ids.every(id=>!active.eligible(pool[id]))))
 assert.ok(data.players.filter(active.eligible).every(p=>league.free.includes(p.id)))
})
test('Utløp ved tre timer og ved waiverfristen',()=>{
 const cutoff=Date.parse(data.weeks[15].waiver)
 assert.ok(!freshLeague(league,data,now+10800000))
 assert.ok(!freshLeague({...league,asOf:new Date(cutoff-3000).toISOString()},data,cutoff))
 assert.equal(market(league,data,p,16,now+10801000).mode(free),'unknown')
 assert.equal(market(league,data,p,16,now+10801000).mode(taken),'taken')
})
test('Flytt eksisterende plan uten å endre historikk, og behold manuelle oppsett',()=>{
 const custom={...p,base:initial,custom:true}
 assert.equal(attach(custom,league,data,16),custom)
 const outgoing=initial[4], historic={ids:initial,trades:[]}, planned={ids:replace(initial,outgoing,free),trades:[{out:outgoing,inc:free}]}
 const altered=replace(league.squad,league.squad[12],league.free.find(id=>pool[id].pos===2))
 const updatedLeague={...league,squad:altered}
 const old={...fresh(),rounds:{15:historic,16:planned}}
 const out=attach(old,updatedLeague,data,16)
 assert.deepEqual(out.rounds[15],historic)
 assert.ok(out.rounds[16].ids.includes(free)&&out.rounds[16].ids.includes(altered[12]))
 assert.ok(validate(out.rounds[16].ids,pool))
 const actual=attach(out,{...updatedLeague,squad:replace(altered,outgoing,free)},data,16)
 assert.equal(actual.rounds[16].trades.length,0)
 assert.ok(validate(actual.rounds[16].ids,pool))
})
test('Alle bytteforslag har verifisert eierstatus og reell positiv endring av modellens XI',()=>{
 const hints=recommendations(data,p.base,data.players.filter(active.eligible),16,[])
 assert.ok(hints.length>0)
 for(const h of hints){
  const future=replace(p.base,h.out,h.inc)
  assert.ok(active.eligible(pool[h.inc]));assert.ok(validate(future,pool))
  const score=(squad,w)=>{const xp=id=>forecast(pool[id],games(data,pool[id].team,w)).points;return best(squad,pool,xp).slice(0,11).reduce((n,i)=>n+xp(i),0)}
  const gain=[16,17,18].reduce((n,w)=>n+score(future,w)-score(p.base,w),0)
  assert.equal(+gain.toFixed(1),h.gain);assert.ok(gain>0)
  const taken={...league,sides:league.sides.map(s=>s.id===entryID?s:{...s,ids:[...s.ids,h.inc]})}
  assert.ok(!market(taken,data,p,16,now).eligible(pool[h.inc]))
 }
})
test('Sperr ufullstendige og blandede kilder',()=>{
 assert.throws(()=>parseLeague({league:{id:1}},{},null,null,15,data,league.asOf))
 const details={league:{id:league.id},league_entries:[{entry_id:entryID}]}
 assert.throws(()=>parseLeague(details,{element_status:[{element:1,owner:null,status:'a'}]},null,null,15,data,league.asOf))
})
test('Beregnet gevinst i sammenligningen matcher kortlisten og stopper i siste runde',async()=>{
 const {effect}=await import('../lib/league.ts')
 const top=recommendations(data,p.base,data.players.filter(active.eligible),16,[])
 for(const t of top){
  const after=replace(p.base,t.out,t.inc)
  const effectList=effect(data,p.base,after,16)
  assert.equal(+effectList.reduce((s,r)=>s+r.gain,0).toFixed(1),t.gain)
  assert.equal(effect(data,p.base,after,38).length,1)
 }
})
