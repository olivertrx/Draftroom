import assert from 'node:assert/strict'
import test from 'node:test'
import {homeWeek,activeWeek} from '../lib/football.ts'
import {mergeRounds,validRound,packRound,matchClubs} from '../lib/pages-rounds.ts'
import {makeRoundArchive} from '../lib/round-archive.ts'
import {compareSquads} from '../lib/squad-status.ts'
import data from '../pages-feed/data.json' with {type:'json'}
import archive from '../pages-feed/rounds.json' with {type:'json'}
import league from '../lib/league-snapshot.json' with {type:'json'}

const r=18,week={...data.weeks[r-1],finished:false},start=Date.parse(week.deadline)
const sample=archive.rounds[r]
test('Open on the round under way and keep its planning deadline separate',()=>{
 const season={...data,weeks:data.weeks.map(w=>({...w,finished:w.id<r}))}
 assert.equal(homeWeek(season,start-1),r)
 assert.equal(homeWeek(season,start),r)
 assert.equal(activeWeek(season,start),19)
 season.weeks[r-1].finished=true
 assert.equal(homeWeek(season,start+1),19)
 assert.equal(homeWeek(season,Date.parse(season.weeks.at(-1).deadline)+1),38)
 const actual={...league,week:r,officialPicks:league.squad}
 assert.ok(compareSquads(actual,actual.squad,18).official)
 assert.equal(compareSquads(actual,actual.squad,19).official,undefined)
})
test('All original 18 rounds have verified, ordered 15-player teams and matching match data',()=>{
 assert.equal(archive.entryID,208937)
 assert.equal(archive.season,'2026')
 for(const w of data.weeks.slice(0,18)){
  const row=archive.rounds[w.id]
  assert.ok(validRound(row,w,data),'R'+w.id)
  const ids=row.lineup.map(p=>p.id)
  assert.equal(ids.length,15)
  assert.equal(new Set(ids).size,15)
  assert.equal(row.lineup[11].position,12)
  assert.deepEqual(Object.keys(row.day.totals).map(Number),ids.sort((a,b)=>a-b))
  assert.ok(row.day.matches.every(m=>Object.keys(m.players).every(id=>ids.includes(+id))))
  if(row.report.captured)assert.ok(Date.parse(row.report.captured)<Date.parse(w.deadline))
 }
 assert.equal(archive.rounds[1].report.actual,32)
 assert.equal(archive.rounds[17].report.actual,55)
 assert.notDeepEqual(archive.rounds[1].lineup.map(p=>p.id),sample.lineup.map(p=>p.id))
})
test('A mismatched round, incomplete side, wrong season or stale response cannot replace verified records',()=>{
 const overwrite=(row,overrides={})=>mergeRounds(archive,{...archive,rounds:{[r]:row},...overrides},data).rounds[r]
 const fresh={...sample,day:{...sample.day,fetched:sample.day.fetched+1}}
 assert.equal(overwrite(fresh),fresh)
 assert.equal(overwrite(fresh,{entryID:12}),sample)
 assert.equal(overwrite(fresh,{season:'2025'}),sample)
 assert.equal(overwrite({...fresh,deadline:'wrong'}),sample)
 assert.equal(overwrite({...fresh,round:19}),sample)
 assert.equal(overwrite({...fresh,report:{...sample.report,round:17}}),sample)
 assert.equal(overwrite({...fresh,day:{...fresh.day,round:17}}),sample)
 assert.equal(overwrite({...fresh,day:{...fresh.day,fetched:sample.day.fetched-1000}}),sample)
 assert.equal(overwrite({...fresh,lineup:sample.lineup.slice(1)}),sample)
 assert.equal(overwrite({...fresh,lineup:sample.lineup.slice().reverse()}),sample)
 const settled=archive.rounds[17]
 const regression={...settled,report:{...settled.report,final:false},day:{...settled.day,fetched:Date.now()}}
 assert.equal(mergeRounds(archive,{...archive,rounds:{17:regression}},data).rounds[17],settled)
})
test('Public archive rejects mismatched team and event identifiers at ingestion',()=>{
 const create=meta=>packRound(data,week,archive.entryID,{entry_history:meta},null,null,null,start+100)
 assert.throws(()=>create({entry:123,event:18}),/Feil lag/)
 assert.throws(()=>create({entry:archive.entryID,event:19}),/Feil lag/)
})
test('A transfer does not change a historical shirt, including a zero-minute appearance',async()=>{
 const row=archive.rounds[2]
 assert.equal(row.clubs[155],6)
 const moved={...row,clubs:{...row.clubs,155:15}}
 const history=[{element:155,event:2,opponent_team:5,fixture:16}]
 assert.equal((await matchClubs(moved,async()=>({history}))).clubs[155],6)
 await assert.rejects(matchClubs(moved,async()=>({history:[{...history[0],event:3}]})))
})
test('Auto-subs affect the official score but never change the pre-deadline XI forecast',()=>{
 const picks=Array.from({length:15},(_,i)=>({element:i+1,position:i+1}))
 const ratings=Object.fromEntries(picks.map(p=>[p.element,p.element]))
 const result=makeRoundArchive({...week,finished:true},{picks,subs:[{event:r,element_in:4,element_out:13}]},
  null,{history:[{entry:1,event:r,points:57}]},1,{round:r,deadline:week.deadline,captured:new Date(start-1).toISOString(),ratings})
 assert.equal(result.report.actual,57)
 assert.equal(result.report.forecast,66-4+13)
 assert.equal(result.lineup[3].id,4)
})
