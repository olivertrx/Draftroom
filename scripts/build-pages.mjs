import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,rmSync,cpSync} from 'node:fs';
execFileSync(process.execPath,['./node_modules/vite/bin/vite.js','build','--config','vite.pages.config.ts'],{stdio:'inherit'});
writeFileSync('index.html',readFileSync('.pages-dist/static-pages/index.html','utf8').replaceAll('../pages-app/','./pages-app/'));
rmSync('pages-app',{recursive:true,force:true});cpSync('.pages-dist/pages-app','pages-app',{recursive:true});
