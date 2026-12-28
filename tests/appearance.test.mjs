import test from 'node:test'
import assert from 'node:assert/strict'
import {accents,styles,readAppearance,defaultAppearance} from '../lib/appearance.ts'
test('all nine appearance combinations are independent and recognized',()=>{
 assert.equal(accents.length,3)
 assert.equal(styles.length,3)
 for(const style of styles)for(const accent of accents)assert.deepEqual(readAppearance(JSON.stringify({accent,style})),{accent,style})
})
test('invalid or unavailable saved settings fall back without touching valid choices',()=>{
 assert.deepEqual(readAppearance(null),defaultAppearance)
 assert.deepEqual(readAppearance('{bad'),defaultAppearance)
 assert.deepEqual(readAppearance('{"accent":"white","style":"coquette"}'),{accent:'yellow',style:'coquette'})
 assert.deepEqual(readAppearance('{"accent":"pink","style":"fourth"}'),{accent:'pink',style:'minimal'})
})
