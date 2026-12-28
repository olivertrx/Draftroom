'use client'
import {assetUrl} from '../lib/client-api'
import {useState,type ReactNode} from 'react'
import {localPortraits,portraitUrl} from '../lib/portraits'

// A failed or unavailable photo is never replaced by somebody else's face.
export function PlayerPortrait({code,name,fallback}:{code:number,name:string,fallback:ReactNode}){
 const [failed,setFailed]=useState(false)
 if(failed)return <>{fallback}</>
 return <img className="face" src={localPortraits.includes(code)?assetUrl('/faces/'+code+'.png'):portraitUrl(code)} alt={name} onError={()=>setFailed(true)} referrerPolicy="no-referrer"/>
}
