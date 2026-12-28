import {test} from 'node:test'
import assert from 'node:assert/strict'
import {access} from '../lib/access.ts'
const pass='local-test-secret-not-real'
const req=(path,auth)=>new Request('https://example.invalid'+path,{headers:auth?{Authorization:auth}:{}})
test('Every route fails closed without configuration, including assets',async()=>{
 for(const path of ['/','/api/data','/api/plan','/manifest.webmanifest','/icon-512.png']){
  assert.equal((await access(req(path),undefined)).status,503)
  assert.equal((await access(req(path),pass)).status,401)
 }
})
test('A wrong login is denied and a correct one allows the handler',async()=>{
 assert.equal((await access(req('/', 'Basic '+btoa('draftroom:wrong')),pass)).status,401)
 assert.equal(await access(req('/api/plan','Basic '+btoa('draftroom:'+pass)),pass),null)
})
