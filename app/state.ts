'use client'
import {apiFetch,pagesBootstrap} from '../lib/client-api'
import {useState,useEffect,useRef} from 'react';
import {attach,type League,entryID,leagueID} from '../lib/league';
import type {LiveData} from '../lib/fetch-data';
import leagueSnapshot from '../lib/league-snapshot.json';
import {draftOnly} from '../lib/feed';
import snapshot from '../lib/snapshot.json';
import {fresh,validate,activeWeek,homeWeek,type Data,type Plan} from '../lib/football';
export const initialData=(pagesBootstrap()?.data??snapshot) as Data;
import {changes,followWeek,type Notice} from '../lib/alerts';
type Copy={plan:Plan,revision:number,dirty:boolean};
const key='draftrommet:v1';
const bootstrap=pagesBootstrap();
const sample=leagueSnapshot as League;
const seed:League=(bootstrap?.league as League|undefined)??{...sample,id:leagueID,demo:true,sides:sample.sides.map(s=>s.id===1000000001?{...s,id:entryID}:s)};
const first=()=>({...fresh(),base:seed.squad,linked:true})

const prefix=bootstrap?.defaultTeam?'pages-v2:'+entryID+':':'';
function read(k:string){try{return JSON.parse(localStorage.getItem(prefix+k)||'null')}catch{return null}}
function write(k:string,obj:unknown){try{localStorage.setItem(prefix+k,JSON.stringify(obj));return true}catch{return false}}
function valid(p:Plan,d:Data){
 const pool=Object.fromEntries(d.players.map(t=>[t.id,t]));
 return p?.base&&validate(p.base,pool)&&p.ownership&&p.rounds&&Object.values(p.rounds).every(r=>validate(r.ids,pool))
}
export function useDraft(){
 const [data,setData]=useState<Data>(initialData);
 const [chosen,setWeek]=useState<number|null>(null);
 const [now,setNow]=useState(()=>bootstrap?Date.now():Date.parse(initialData.date));
 const week=chosen??homeWeek(data,now);
 const [busy,setBusy]=useState(false), [offline,setOffline]=useState(false);
 const [plan,update]=useState<Plan>(first);
 const [league,setLeague]=useState<League>(seed);
 const [feed,setFeed]=useState<'saved'|'live'|'error'>('saved')
 const latest=useRef(seed),lastAttempt=useRef(0);
 const [status,setStatus]=useState('Åpner');
 const [ready,setReady]=useState(false);
 const [conflict,setConflict]=useState<Copy|null>(null);
 const current=useRef<Copy>({plan:first(),revision:0,dirty:false}),saving=useRef(false), pending=useRef(false);
 const stored=useRef<Data>(initialData);
 const [notices,setNotices]=useState<Notice[]>([]);
 const journal=useRef<Notice[]>([]);
 const showing=useRef(0)
 function record(list:Notice[]){
  journal.current=list.slice(0,100);write('alerts:26',journal.current);setNotices(journal.current)
 }
 function markRead(){record(journal.current.map(n=>({...n,read:true})))}
 function advance(d:Data,n:number){
  const w=activeWeek(d,n),old=showing.current
  if(old!==w){
   showing.current=w;setNow(n)
   if(old)setWeek(selected=>selected===null||selected<old?selected:followWeek(selected,old,w))
   if(old&&old!==w||!old&&read('week:26')&&read('week:26')!==w)
    record([{kind:'Runde',title:'Planlegg runde '+w,body:'Sjekk fristene og velg startelleveren.',at:new Date(n).toISOString(),read:false},...journal.current])
   write('week:26',w)
  }
 }
 async function reload(){
  if(pending.current)return;
  pending.current=true;lastAttempt.current=Date.now();setBusy(true);
  try{
   const r=await apiFetch('/api/data',{cache:'no-store',signal:AbortSignal.timeout(25000)});
   const incoming=await r.json() as LiveData;
   const {league:updated,prepared:_prepared,...next}=incoming;
   if(!r.ok||!valid(current.current.plan,next)||Date.parse(next.date)<Date.parse(stored.current.date)-60000)throw Error();
   const connected=updated?.id===leagueID&&updated.sides.some(s=>s.id===entryID)&&(latest.current.demo||Date.parse(updated.asOf)>=Date.parse(latest.current.asOf))
   const observed=connected&&updated?updated:{...latest.current,asOf:next.date}
   const events=latest.current.demo?[]:changes(latest.current,observed,stored.current,next)
   if(events.length)record([...events,...journal.current])
   if(connected&&updated){
    const merged=attach(current.current.plan,updated,next,activeWeek(next));
    if(!updated.deals.length)updated.deals=latest.current.deals
    latest.current=updated;write('league:2026',updated);setLeague(updated);setFeed('live');
    if(merged!==current.current.plan)assign({...current.current,plan:merged})
   }else setFeed('error')
   advance(next,Date.now());stored.current=next;write('pl:2026',next);setData(next);setOffline(false);return connected?'all':'players'
  }catch{setFeed('error');setOffline(true);return false}finally{pending.current=false;setBusy(false);setNow(Date.now())}
 }
 function importDraft(json:string){
  try{
   if(json.length>4000000)return false;
   const next={...draftOnly(JSON.parse(json),stored.current,new Date().toISOString()),manual:true};
   if(!valid(current.current.plan,next)||latest.current.sides.some(s=>s.ids.some(id=>!next.players.some(p=>p.id===id))))return false;
   advance(next,Date.now());stored.current=next;write('pl:2026',next);setData(next);setOffline(false);setNow(Date.now());setWeek(activeWeek(next));return true
  }catch{return false}
 }
 function assign(copy:Copy){
  current.current=copy;update(copy.plan);
  if(!write(key,copy)&&copy.dirty)setStatus('Ikke lagret')
 }
 async function save(){
  if(saving.current||!current.current.dirty)return;
  saving.current=true;
  try{
   while(current.current.dirty){
    const sent=current.current;
    setStatus('Lagrer');
    const r=await apiFetch('/api/plan',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(sent),keepalive:JSON.stringify(sent).length<40000,signal:AbortSignal.timeout(10000)});
    if(r.status===409){
     const other=await (await apiFetch('/api/plan',{cache:'no-store'})).json() as Copy;
     if(!valid(other.plan,stored.current))throw Error();
     if(JSON.stringify(other.plan)!==JSON.stringify(current.current.plan)){setConflict(other);setStatus('Velg versjon');return}
     assign({...other,dirty:false});break;
    }
    if(!r.ok)throw Error();
    const {revision}=await r.json() as Copy;
    assign({...current.current,revision,dirty:sent.plan!==current.current.plan});
   }
   setStatus('Lagret')
  }catch{setStatus(write(key,current.current)?'Lagret lokalt':'Ikke lagret')}finally{saving.current=false}
 }
 function change(next:Plan){
  if(!ready||!valid(next,stored.current))return;
  assign({...current.current,plan:next,dirty:true});void save()
 }
 function resolve(local:boolean){
  if(!conflict)return;
  assign({revision:conflict.revision,plan:local?current.current.plan:conflict.plan,dirty:local});
  setConflict(null);if(local)void save();else setStatus('Lagret')
 }
 useEffect(()=>{
  let alive=true;
  const persisted=read('alerts:26')
  if(Array.isArray(persisted))record(persisted)
  const cached=read('pl:2026');
  if(cached&&Date.parse(cached.date)>Date.parse(initialData.date)&&cached.players?.length){stored.current=cached;setData(cached)}
  const last=read('league:2026')
  if(last?.id===leagueID&&Date.parse(last.asOf)>Date.parse(seed.asOf)&&last.sides?.some((s:any)=>s.id===entryID)&&last.sides.every((s:any)=>s.ids?.length===15&&s.ids.every((id:number)=>stored.current.players.some(p=>p.id===id)))){latest.current=last;setLeague(last)}
  const merge=(p:Plan)=>attach(p,latest.current,stored.current,activeWeek(stored.current));
  const previous=read(key);
  if(previous&&valid(previous.plan,stored.current))assign({...previous,plan:merge(previous.plan)});else update(merge(first()));
  advance(stored.current,Date.now());setNow(Date.now());
  async function start(){
   try{
    const response=await apiFetch('/api/plan',{cache:'no-store',signal:AbortSignal.timeout(6000)});
    if(!response.ok)throw Error();
    const server=await response.json() as Copy;
    if(!alive)return;
    if(server.plan&&!valid(server.plan,stored.current))throw Error();
    if(current.current.dirty){void save()}
    else{assign({plan:merge(server.plan||first()),revision:server.revision,dirty:false});setStatus('Lagret')}
   }catch{if(alive)setStatus('Lagret lokalt')}
   finally{if(alive)setReady(true)}
  }
  void start();void reload();
  const tick=()=>{
   if(document.visibilityState!=='visible')return
   const n=Date.now();advance(stored.current,n)
   const crossed=stored.current.weeks.some(w=>[w.deadline,w.waiver].some(d=>Date.parse(d)>lastAttempt.current&&Date.parse(d)<=n))
   if(crossed||n-lastAttempt.current>=60000){setNow(n);void reload()}
  };
  const resume=()=>{tick();if(document.visibilityState==='visible'&&Date.now()-lastAttempt.current>12000)void reload()}
  const reconnect=()=>{void save();resume()}
  const timer=setInterval(tick,2000);
  window.addEventListener('online',reconnect);document.addEventListener('visibilitychange',resume);
  return ()=>{alive=false;clearInterval(timer);window.removeEventListener('online',reconnect);document.removeEventListener('visibilitychange',resume)}
 },[]);
 return {notices,markRead,league,feed,data,week,setWeek,now,busy,offline,plan,change,ready,importDraft,reload,status,conflict,resolve,save}
}
