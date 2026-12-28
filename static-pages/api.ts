import snapshot from '../pages-feed/data.json'
import defaultSnapshot from '../pages-feed/default-lag.json'
import type {League} from '../lib/league'
import type {Data} from '../lib/football'
import {readPrivate,identity} from './storage'
const send=(o:unknown,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json'}})
export function localApi(feed:Data,base:string,defaultLeague:League|null){
 const privateData=readPrivate()
 let currentDefault=defaultLeague
 const i=currentDefault?{entryID:208937,leagueID:currentDefault.id}:privateData&&identity(privateData)
 const key='draftroom-pages:plan:'+String(i?.entryID??'demo')
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')??{revision:0,plan:null}}catch{return {revision:0,plan:null}}}
 let latest=feed,lastRefresh=Date.now()
 const combined=()=>currentDefault?{...latest,league:currentDefault}:privateData&&Date.parse(privateData.date)>=Date.parse(latest.date)?privateData:privateData?{...latest,league:privateData.league,roundReview:privateData.roundReview}:latest
 return async (path:string,init?:RequestInit):Promise<Response>=>{
  try{
   const url=new URL(path,location.origin)
   if(url.pathname==='/api/data'){
    if(Date.now()-lastRefresh>=60000){lastRefresh=Date.now();const [fresh,league]=await Promise.all([publicFeed(base),publicLeague(base)]);if(Date.parse(fresh.date)>=Date.parse(latest.date))latest=fresh;if(league&&(!currentDefault||Date.parse(league.asOf)>=Date.parse(currentDefault.asOf)))currentDefault=league}
    return send(combined())
   }
   if(url.pathname==='/api/plan'){
    if(init?.method==='PUT'){
     const body=JSON.parse(String(init.body??'{}')),old=read()
     if(body.revision!==old.revision)return send({conflict:true},409)
     if(!Array.isArray(body.plan?.base)||body.plan.base.length!==15)return send({},400)
     const revision=old.revision+1;localStorage.setItem(key,JSON.stringify({revision,plan:body.plan}));return send({revision})
    }
    return send(read())
   }
   if(url.pathname==='/api/matchday'){
    const r=Number(url.searchParams.get('r'))
    if(!Number.isInteger(r)||r<1||r>38)return send({},400)
    const result=await getFeed('matchday-'+r+'.json',base,init?.signal??undefined)
    return result.ok?result:send({},503)
   }
   if(url.pathname==='/api/calibration'||url.pathname==='/api/round-archive')return send({error:'Historikk krever den private live-versjonen.'},503)
   return send({},404)
  }catch{return send({error:'Data er ikke tilgjengelig'},503)}
 }
}
async function getFeed(file:string,base:string,signal?:AbortSignal){
 // GitHub Actions updates public football statistics on main; raw hosting provides CORS.
 // No private league IDs, cookies, or credentials are sent here.
 if(location.hostname==='olivertrx.github.io'){
  try{const raw=await fetch('https://raw.githubusercontent.com/olivertrx/Draftroom/main/pages-feed/'+file,{cache:'no-store',credentials:'omit',signal:signal??AbortSignal.timeout(8000)});if(raw.ok)return raw}catch{}
 }
 return fetch(new URL('pages-feed/'+file,base),{cache:'no-store',signal})
}
export async function publicFeed(base:string):Promise<Data>{
 try{const r=await getFeed('data.json',base);if(r.ok){const d=await r.json() as Data&{league?:unknown};if(d?.players?.length>=450&&d?.weeks?.length===38&&!d.league&&Date.parse(d.date)>=Date.parse(snapshot.date))return d}}
 catch{}
 return snapshot as Data
}

export async function publicLeague(base:string):Promise<League>{
 const valid=(d:any)=>d?.entryID===208937&&d?.league?.id===40270&&d.league.squad?.length===15&&d.league.sides?.some((s:any)=>s.id===208937&&s.name==='Selvmaal')&&Number.isFinite(Date.parse(d.league.asOf));
 try{const r=await getFeed('default-lag.json',base);if(r.ok){const data=await r.json();if(valid(data)&&Date.parse((data as any).league.asOf)>=Date.parse(defaultSnapshot.league.asOf))return (data as any).league as League}}
 catch{}
 return defaultSnapshot.league as League
}
