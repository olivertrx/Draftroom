import {env} from 'cloudflare:workers';
export const dynamic = 'force-dynamic';
const send=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export async function GET() {
 const row=await env.DB.prepare('SELECT revision,state FROM plans WHERE id=1').first<{revision:number,state:string}>();
 return send(row?{revision:row.revision,plan:JSON.parse(row.state)}:{revision:0,plan:null});
}
export async function PUT(req: Request){
 if(!req.headers.get('content-type')?.startsWith('application/json') || req.headers.get('sec-fetch-site')==='cross-site')return send({},403);
 const {plan,revision}=await req.json() as any;
 if(!Number.isSafeInteger(revision)||revision<0||!Array.isArray(plan?.base)||plan.base.length!==15||!plan.rounds||!plan.ownership||JSON.stringify(plan).length>600000)return send({},400);
 const query=revision===0?env.DB.prepare('INSERT OR IGNORE INTO plans(id,revision,state) VALUES(1,1,?)').bind(JSON.stringify(plan)):env.DB.prepare('UPDATE plans SET revision=revision+1,state=? WHERE id=1 AND revision=?').bind(JSON.stringify(plan),revision);
 const {meta}=await query.run();
 return meta.changes?send({revision:revision+1}):send({conflict:true},409);
}
