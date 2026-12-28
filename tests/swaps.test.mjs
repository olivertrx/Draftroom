import {test} from 'node:test'
import assert from 'node:assert/strict'
import data from '../lib/snapshot.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}
import {entryID} from '../lib/league.ts'
import {best,forecast,games,validate} from '../lib/football.ts'
import {inclination,proposals,simulateOffer,swapDeadline} from '../lib/swaps.ts'
const now=Date.parse(league.asOf), pool=Object.fromEntries(data.players.map(p=>[p.id,p]))
const mine=league.sides.find(s=>s.id===entryID)
const one=proposals(data,league,16,3,1,now)
const two=proposals(data,league,16,3,2,now)
const shapes=ids=>ids.map(id=>pool[id].pos).sort().join()
for(const [idx,model] of [one,two].entries()){
 test((idx+1)+' mot '+(idx+1)+' er gyldig for begge lag, og eierskap er korrekt',()=>{
  const allowed=new Set(league.tradeable)
  assert.ok(model.offers.length>0)
  assert.equal(new Set(model.offers.map(o=>o.key)).size,model.offers.length)
  for(const o of model.offers){
   assert.notEqual(o.side.id,entryID)
   assert.ok(o.give.length===idx+1&&o.get.length===idx+1)
   assert.equal(shapes(o.get),shapes(o.give))
   assert.ok(o.give.every(id=>mine.ids.includes(id)&&allowed.has(id)))
   assert.ok(o.get.every(id=>o.side.ids.includes(id)&&allowed.has(id)&&!league.free.includes(id)))
   if(o.alt)assert.ok(league.free.includes(o.alt.id)&&!league.locked.includes(o.alt.id)&&pool[o.alt.id].pos===pool[o.give[0]].pos)
   if(o.highlight)assert.ok(!o.low&&!o.risk&&!o.premium&&o.mine>=1.5&&o.chance.band>=2&&(!o.alt||o.alt.gain<o.mine))
  }
 })
 test('Begge lags poeng mot alle lovlige formasjoner · '+(idx+1)+' spillere',()=>{
  for(let i=0;i<model.offers.length;i+=Math.ceil(model.offers.length/24)){
   const o=model.offers[i]
   const scores=simulateOffer(o,league,pool,model.values)
   const replace=(ids,a,b)=>ids.map(id=>a.includes(id)?b[a.indexOf(id)]:id)
   function score(ids,w){
    const xp=id=>forecast(pool[id],games(data,pool[id].team,w)).points
    const optimal=best(ids,pool,xp);assert.ok(validate(optimal,pool))
    return +(optimal.slice(0,11).reduce((s,id)=>s+xp(id),0)).toFixed(1)
   }
   scores.forEach((s,j)=>{
    const w=model.weeks[j]
    assert.equal(s.mine,score(mine.ids,w));assert.equal(s.mineNew,score(replace(mine.ids,o.give,o.get),w))
    assert.equal(s.theirs,score(o.side.ids,w));assert.equal(s.theirNew,score(replace(o.side.ids,o.get,o.give),w))
   })
   assert.ok(Math.abs(scores.reduce((s,r)=>s+r.mineNew-r.mine,0)-o.mine)<.001)
   assert.ok(Math.abs(scores.reduce((s,r)=>s+r.theirNew-r.theirs,0)-o.theirs)<.001)
  }
 })
}
test('Avviser utløpte eierlister, utilgjengelige spillere og ukjent eller stengt handel',()=>{
 for(const l of [{...league,tradeMode:'n'},{...league,tradeable:undefined},{...league,asOf:new Date(now-10800000).toISOString()}])
  assert.equal(proposals(data,l,16,3,1,now).offers.length,0)
 const locked=one.offers[0].get[0]
 assert.ok(proposals(data,{...league,tradeable:league.tradeable.filter(id=>id!==locked)},16,3,1,now).offers.every(o=>!o.get.includes(locked)))
})
test('Runde 38 stopper prognosene, og ligareglene bestemmer fristen',()=>{
 assert.deepEqual(proposals(data,league,38,6,1,now).weeks,[38])
 assert.equal(swapDeadline(data,league,16),data.weeks[15].waiver)
})
test('Bedre verdi for motparten reduserer aldri anslått ja-sjanse',()=>{
 let prior=0
 for(let i=-20;i<=20;i++){
  const band=inclination(i,i,i,i,i).band
  assert.ok(band>=prior&&band<=5);prior=band
 }
 assert.equal(prior,5)
})
