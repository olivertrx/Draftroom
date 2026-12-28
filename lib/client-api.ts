type PagesRuntime={fetch:(input:string,init?:RequestInit)=>Promise<Response>,asset:(path:string)=>string,identity?:{entryID:number,leagueID:number},bootstrap?:{data:unknown,league:unknown,defaultTeam?:boolean}}
const runtime=()=> (globalThis as typeof globalThis&{__DRAFTROOM_PAGES__?:PagesRuntime}).__DRAFTROOM_PAGES__
export const apiFetch=(input:string,init?:RequestInit)=>runtime()?.fetch(input,init)??fetch(input,init)
export const assetUrl=(path:string)=>runtime()?.asset(path)??path
export const pagesIdentity=()=>runtime()?.identity

export const pagesBootstrap=()=>runtime()?.bootstrap
