import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'

const css = readFileSync(new URL('../app/globals.css',import.meta.url),'utf8')
const palettes = css.slice(css.indexOf('/* Appearance palette: tune the accent'))
function luminance(hex){
 const channels = [1,3,5].map(i=>Number.parseInt(hex.slice(i,i+2),16)/255)
 return channels.map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
  .reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0)
}
function contrast(a,b){
 const [lo,hi]=[luminance(a),luminance(b)].sort((x,y)=>x-y)
 return (hi+.05)/(lo+.05)
}
for(const look of ['minimal','stadium','coquette'])for(const accent of ['blue','pink','yellow']){
 test(look+' / '+accent+' retains legible core colors',()=>{
  const selector = ':root[data-look="'+look+'"][data-accent="'+accent+'"]'
  const block=palettes.slice(palettes.indexOf(selector)).split('}')[0]
  const tokens=Object.fromEntries([...block.matchAll(/--([a-z0-9-]+):(#[0-9a-f]{6})\b/gi)].map(([,k,v])=>[k,v]))
  const pairs=[['theme-text','panel'],['muted','panel'],['dim','panel2'],['accent','surface'],['theme-text','surface'],['muted','surface'],['dim','surface'],['muted','panel2']]
  if(look==='coquette') pairs.push(['ink','silk'],['ink','satin-end'],['accent','sheen'],['accent','panel2'])
  else pairs.push(['ink','accent'],['accent','panel2'])
  for(const [fg,bg] of pairs){
   assert.ok(tokens[fg]&&tokens[bg], 'Missing color: '+fg+' / '+bg)
   const ratio=contrast(tokens[fg],tokens[bg])
   assert.ok(ratio>=4.5,fg+' / '+bg+': '+ratio.toFixed(2))
  }
 })
}

for(const look of ['minimal','stadium','coquette'])for(const accent of ['blue','pink','yellow']){
 test(look+' / '+accent+' waiver rows and selected filter have readable contrast',()=>{
  const selector = ':root[data-look="'+look+'"][data-accent="'+accent+'"]'
  const block=palettes.slice(palettes.indexOf(selector)).split('}')[0]
  const tokens=Object.fromEntries([...block.matchAll(/--([a-z0-9-]+):(#[0-9a-f]{6})\b/gi)].map(([,k,v])=>[k,v]))
  const positive=look==='coquette'?'#176949':'#74edbf'
  for(const fg of [tokens['theme-text'],tokens.muted,tokens.dim,positive]){
   assert.ok(contrast(fg,tokens.surface)>=4.5,'waiver row text contrast')
  }
  assert.ok(contrast(tokens.ink,look==='coquette'?tokens.silk:tokens.accent)>=4.5,'active filter contrast')
 })
}
test('waiver backgrounds and icon colors use theme tokens',()=>{
 assert.match(css,/\.sug\{background:var\(--surface\);color:var\(--theme-text\);border:1px solid var\(--line\)/)
 assert.match(css,/\.marketTabs button\[aria-pressed=true\]\{background:var\(--accent\);color:var\(--ink\)/)
 assert.match(css,/\.marketTabs button\[aria-pressed=true\]\{\s*background:var\(--silk\);color:var\(--ink\)/)
 assert.match(css,/\.draftExtra summary svg:first-child\{color:var\(--accent\)/)
})
