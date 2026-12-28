'use client'
import {useEffect,useState} from 'react'
import {Check} from 'lucide-react'
import {SkullMark} from './coquette-decoration'
import {accents,styles,appearanceKey,defaultAppearance,readAppearance,type Appearance} from '../lib/appearance'

const colorNames={yellow:'Gul',pink:'Rosa',blue:'Blå'}
const styleNames={minimal:'Minimalistisk',coquette:'Coquette',stadium:'Stadion'}
const descriptions={minimal:'Svart og enkelt',coquette:'Kuromi, hjerter og pasteller',stadium:'Sportslig og markant'}

export function useAppearance(){
 const [value,setValue]=useState<Appearance>(defaultAppearance)
 useEffect(()=>{
  try{
   const saved=readAppearance(window.localStorage.getItem(appearanceKey))
   setValue(saved)
   document.documentElement.dataset.accent=saved.accent
   document.documentElement.dataset.look=saved.style
  }catch{}
 },[])
 function choose(next:Partial<Appearance>){
  const picked={...value,...next}
  setValue(picked)
  document.documentElement.dataset.accent=picked.accent
  document.documentElement.dataset.look=picked.style
  try{window.localStorage.setItem(appearanceKey,JSON.stringify(picked))}catch{}
 }
 return {value,choose}
}

export function AppearanceOptions({value,choose}:{value:Appearance,choose:(next:Partial<Appearance>)=>void}){
 return <div className="appearanceChoices">
  <fieldset><legend>Aksentfarge</legend>
   <div className="appearanceColors">{accents.map(accent=><label className="appearanceOption" key={accent}>
    <input type="radio" name="draft-accent" checked={value.accent===accent} onChange={()=>choose({accent})}/>
    <span className={'swatch swatch-'+accent}>{value.accent===accent&&<Check size={14} strokeWidth={3} aria-hidden="true"/>}</span><strong>{colorNames[accent]}</strong>
   </label>)}</div>
  </fieldset>
  <fieldset><legend>Stil</legend>
   <div className="appearanceStyles">{styles.map(style=><label className="appearanceOption styleOption" key={style}>
    <input type="radio" name="draft-style" checked={value.style===style} onChange={()=>choose({style})}/>
    <span className={'styleSample sample-'+style} aria-hidden="true">{style==='coquette'?<SkullMark className="sampleRibbon"/>:<span>DR</span>}</span>
    <span><strong>{styleNames[style]}</strong><small>{descriptions[style]}</small></span>
    {value.style===style&&<Check size={17} className="styleCheck" aria-hidden="true"/>}
   </label>)}</div>
  </fieldset>
  <p>Lagres i nettleseren og endrer bare utseendet.</p>
 </div>
}
