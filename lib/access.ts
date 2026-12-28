// No default credentials. Enforce authentication on every route and asset.
export async function access(request:Request,password:string|undefined):Promise<Response|null>{
 const headers={'Cache-Control':'private, no-store'}
 if(typeof password!=='string'||password.length<16)
  return new Response('Draftrommet er ikke konfigurert.',{status:503,headers})
 const field=request.headers.get('Authorization')||''
 let supplied=''
 try{if(field.startsWith('Basic '))supplied=atob(field.slice(6))}catch{}
 const encode=(value:string)=>new TextEncoder().encode(value)
 const expected=new Uint8Array(await crypto.subtle.digest('SHA-256',encode('draftroom:'+password)))
 const given=new Uint8Array(await crypto.subtle.digest('SHA-256',encode(supplied)))
 let diff=0;for(let i=0;i<expected.length;i++)diff|=expected[i]^given[i]
 if(diff!==0)return new Response('Logg inn på Draftrommet.',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="Draftrommet", charset="UTF-8"'}})
 return null
}
