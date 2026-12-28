import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const files=JSON.parse(Array.from({length:7},(_,i)=>readFileSync(new URL('../assets/bundled-assets.'+String(i).padStart(2,'0')+'.txt',import.meta.url),'utf8')).join(''));
for(const [path,encoded] of Object.entries(files)){
 if(!/^public\/[a-zA-Z0-9_./-]+\.(png|webp|ttf)$/.test(path)||path.split('/').includes('..'))throw Error('Invalid asset path');
 const file=resolve(path);mkdirSync(dirname(file),{recursive:true});writeFileSync(file,Buffer.from(encoded,'base64'));
}
