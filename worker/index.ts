import handler from "vinext/server/fetch-handler";
import {access} from "../lib/access";
type RuntimeEnv={DRAFTROOM_PASSWORD?:string,DB:D1Database,ASSETS?:{fetch:(request:Request)=>Promise<Response>}};
export default {
 async fetch(request:Request, env:RuntimeEnv, ctx:ExecutionContext){
  const blocked=await access(request,env.DRAFTROOM_PASSWORD);
  if(blocked)return blocked;
  const response:Response=await handler.fetch(request,env,ctx);
  const headers=new Headers(response.headers);
  headers.set('Cache-Control','private, no-store');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 }
};
