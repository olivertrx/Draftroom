'use client'
import {assetUrl} from '../lib/client-api'
import {useState,type ReactNode} from 'react'
import {localPortraits,portraitUrls} from '../lib/portraits'

// Try current official player photos first, then older sizes. Never use a different player.
export function PlayerPortrait({code,name,fallback}:{code:number,name:string,fallback:ReactNode}){
 const [attempt,setAttempt]=useState(0)
 const urls=localPortraits.includes(code)?[assetUrl('/faces/'+code+'.png'),...portraitUrls(code)]:portraitUrls(code)
 if(attempt>=urls.length)return <>{fallback}</>
 return <img key={urls[attempt]} className="face" src={urls[attempt]} alt={name} onError={()=>setAttempt(value=>value+1)} referrerPolicy="no-referrer"/>
}
