import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {localPortraits,portraitUrl,portraitUrls} from '../lib/portraits.ts'

test('Each bundled portrait is a distinct valid PNG with its own player code',()=>{
 const signatures=new Set()
 for(const code of localPortraits){
  const pic=readFileSync(new URL('../public/faces/'+code+'.png',import.meta.url))
  assert.equal(pic.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
  assert.ok(pic.readUInt32BE(16)>=100&&pic.readUInt32BE(20)>=100)
  const signature=pic.toString('base64')
  assert.ok(!signatures.has(signature),'duplicate player portrait '+code)
  signatures.add(signature)
 }
 assert.equal(new Set(localPortraits).size,localPortraits.length)
 assert.equal(portraitUrl(12345),'https://resources.premierleague.com/premierleague25/photos/players/500x500/12345.png')
})

test('Remote portraits use the unique public player code, without a private roster collection',()=>{
 assert.deepEqual(localPortraits,[])
 assert.equal(portraitUrl(223094),'https://resources.premierleague.com/premierleague25/photos/players/500x500/223094.png')
 assert.notEqual(portraitUrl(12345),portraitUrl(12346))
})

test('New and legacy official portraits keep the same identity for every fallback',()=>{
 for(const code of [480457,224117,167512,606702,444180,473284]){
  const urls=portraitUrls(code)
  assert.equal(urls.length,4)
  assert.equal(urls[0],portraitUrl(code))
  assert.equal(new Set(urls).size,4)
  for(const url of urls)assert.match(url,new RegExp('/p?'+code+'\\.png$'))
 }
})
