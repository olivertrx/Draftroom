import React from 'react'
import {createRoot} from 'react-dom/client'
import css from '../app/globals.css?raw'
import {publicFeed,publicLeague,localApi} from './api'
import {readPrivate,identity,validateImport,savePrivate,clearPrivate} from './storage'

const base=new URL('./',location.href).href.split('?')[0].split('#')[0]
const root=document.getElementById('root')!
const message=document.getElementById('pages-status')!
let privateData=readPrivate()
message.textContent='Henter Selvmaal …'
const sync=document.getElementById('pages-import') as HTMLInputElement
sync.addEventListener('change',async()=>{
 const file=sync.files?.[0];if(!file)return
 try{
  if(file.size>4000000)throw Error('For stor fil')
  const data=validateImport(JSON.parse(await file.text()))
  if(!data)throw Error('Ugyldig fil')
  savePrivate(data);location.reload()
 }catch{message.textContent='Kan ikke lese filen. Velg en gyldig Draftrommet JSON-eksport.'}
})
document.getElementById('pages-clear')!.addEventListener('click',()=>{
 if(confirm('Fjern importerte private lagdata fra denne enheten?')){
  clearPrivate();location.reload()
 }
})
const storedSource=localStorage.getItem('draftroom-pages:source')
const fragment=new URLSearchParams(location.hash.slice(1));const source=fragment.get('source')||storedSource
if(source){
 try{const u=new URL(source);if(u.protocol==='https:'){localStorage.setItem('draftroom-pages:source',u.origin);const a=document.getElementById('pages-live') as HTMLAnchorElement;a.href=u.origin;a.hidden=false;}}
 catch{}
}

try{
 const [feed,defaultLeague,...parts]=await Promise.all([publicFeed(base),publicLeague(base),...Array.from({length:7},(_,i)=>fetch(new URL('assets/bundled-assets.'+String(i).padStart(2,'0')+'.txt',base)).then(r=>{if(!r.ok)throw Error();return r.text()}))])
 const payload=fragment.get('league')
 if(payload){
  try{
   if(payload.length>30000)throw Error('For stor import')
   const encoded=payload.replace(/-/g,'+').replace(/_/g,'/')
   const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))
   const text=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
   const league=JSON.parse(text)
   const data=validateImport({...feed,league})
   if(!data)throw Error('Ugyldig import')
   savePrivate(data);privateData=data
   message.textContent='Privat lag importert · lagres kun på denne enheten. Oppdateres ved ny import.'
  }catch{message.textContent='Kunne ikke importere laget. Bruk JSON-filen i stedet.'}
 }
 if(fragment.has('source')||fragment.has('league'))history.replaceState(null,'',location.pathname+location.search)
 const assetPack=JSON.parse(parts.join('')) as Record<string,string>
 const urls=Object.fromEntries(Object.entries(assetPack).map(([path,value])=>{const mime=path.endsWith('.png')?'image/png':path.endsWith('.webp')?'image/webp':'font/ttf';return [path.slice(6),'data:'+mime+';base64,'+value]}))
 const asset=(path:string)=>urls[path]??new URL(path.replace(/^\//,''),base).href
 const style=document.createElement('style')
 style.textContent=css.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g,(_m,_q,path)=>'url("'+asset(path)+'")')
 document.head.appendChild(style)
 const selection=defaultLeague??privateData?.league
 const chosen=defaultLeague?{entryID:208937,leagueID:40270}:privateData&&identity(privateData)
 ;(globalThis as any).__DRAFTROOM_PAGES__={fetch:localApi(feed,base,defaultLeague),asset,identity:chosen,bootstrap:{data:feed,league:selection,defaultTeam:!!defaultLeague}}
 if(defaultLeague){document.querySelector('.pages-strip')?.setAttribute('hidden','');}
 const {default:Planner}=await import('../app/planner')
 createRoot(root).render(<Planner/>)
}catch{
 root.textContent='Kunne ikke starte appen. Prøv å laste siden på nytt.'
}
