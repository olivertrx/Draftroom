import type {League} from '../lib/league'
import type {Data} from '../lib/football'
type Import=Data&{league:League}
const importKey='draftroom-pages:private-import'
export function readPrivate():Import|null{
 try{return validateImport(JSON.parse(localStorage.getItem(importKey)||'null'))}catch{return null}
}
export function validateImport(input:unknown):Import|null{
 const q=input as Import
 if(!q||!Array.isArray(q.players)||q.players.length<450||!Array.isArray(q.weeks)||q.weeks.length!==38||!Array.isArray(q.teams)||q.teams.length!==20||!Array.isArray(q.fixtures)||!Number.isFinite(Date.parse(q.date)))return null
 const l=q.league
 if(!l||!Number.isSafeInteger(l.id)||l.id<=0||!Array.isArray(l.squad)||l.squad.length!==15||!Array.isArray(l.sides)||!Array.isArray(l.free)||!Array.isArray(l.locked)||!Number.isFinite(Date.parse(l.asOf)))return null
 const ids=new Set(q.players.map(p=>p.id))
 if(l.sides.some(s=>!Array.isArray(s.ids)||s.ids.length!==15||s.ids.some(i=>!ids.has(i)))||l.squad.some(i=>!ids.has(i)))return null
 if(!identity(q))return null
 return q
}
export function identity(q:Import){
 const l=q.league
 const matches=l.sides.filter(s=>l.squad.every(id=>s.ids.includes(id)))
 if(matches.length!==1||!Number.isSafeInteger(matches[0].id)||matches[0].id<=0)return null
 return {entryID:matches[0].id,leagueID:l.id}
}
export function savePrivate(q:Import){localStorage.setItem(importKey,JSON.stringify(q))}
export function clearPrivate(){localStorage.removeItem(importKey)}
