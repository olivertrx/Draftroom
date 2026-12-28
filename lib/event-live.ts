// Share the short-lived Draft response with the round summary. Keep only the
// most recent event in memory, even when browsing many past rounds.
let last:{round:number,at:number,raw:any}|null=null
export async function eventLive(round:number){
 if(last?.round===round&&Date.now()-last.at<12000)return last
 const r=await fetch('https://draft.premierleague.com/api/event/'+round+'/live',{
  headers:{Accept:'application/json','Cache-Control':'no-cache'},signal:AbortSignal.timeout(8000)
 })
 if(!r.ok)throw Error('Mangler kampdata')
 const raw=await r.json()
 return last={round,at:Date.now(),raw}
}
export const liveStats=(round:number)=>eventLive(round).then(d=>d.raw).catch(()=>null)
