import { readFileSync, writeFileSync, cpSync } from "node:fs";
import { spawnSync } from "node:child_process";
const config = "dist/server/wrangler.json";
const cfg = JSON.parse(readFileSync(config, "utf8"));
if (cfg.assets?.run_worker_first !== true || cfg.assets?.binding !== "ASSETS")
  throw Error("Refusing deployment: static assets must pass through authentication.");
const db = process.env.DRAFTROOM_D1_ID;
const password = process.env.DRAFTROOM_PASSWORD;
if (!db || !/^[0-9a-f-]{36}$/i.test(db) || db.startsWith("00000000-0000") ||
    cfg.d1_databases?.[0]?.database_id !== db || !password || password.length < 16 ||
    !process.env.CLOUDFLARE_API_TOKEN || !process.env.CLOUDFLARE_ACCOUNT_ID ||
    !process.env.NEXT_PUBLIC_DRAFT_ENTRY_ID || !process.env.NEXT_PUBLIC_DRAFT_LEAGUE_ID)
  throw Error("Missing production credentials or configuration. Nothing deployed.");
cpSync("drizzle", "dist/server/migrations", {recursive:true});
cfg.d1_databases[0].migrations_dir = "migrations";
cfg.preview_urls = false;
writeFileSync(config, JSON.stringify(cfg, null, 2));
const wrangler = "./node_modules/wrangler/bin/wrangler.js";
function run(args, input){
 const result=spawnSync(process.execPath,[wrangler,...args,"--config",config],
  {stdio:[input?"pipe":"inherit","inherit","inherit"],input,env:process.env});
 if(result.status!==0)throw Error("Cloudflare command failed: "+args[0]);
}
run(["d1","migrations","apply","DB","--remote"]);
run(["deploy"]);
run(["secret","put","DRAFTROOM_PASSWORD"],password+"\n");
