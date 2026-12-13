import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,step,sector} from './loop.js'
const run=(commands,s=initial())=>commands.split(',').reduce(step,s)
test('links and contacts resolve',()=>{
  for(const [id,room] of Object.entries(sector.rooms)){
    for(const dest of room.links) assert.ok(sector.rooms[dest].links.includes(id))
    if(room.contact) assert.ok(sector.contacts[room.contact])
  }
})
test('vault round trip',()=>{
  const s=run('deploy,go duct,search,go relay,go vault,search,go relay,go lift,extract')
  assert.deepEqual(s.stash,['cell','black-box'])
  assert.equal(s.raid,null)
})
test('cannot repeat search, teleport or bank early',()=>{
  const s=run('deploy,go ward,search')
  for(const cmd of ['search','go lift','extract']) assert.throws(()=>step(s,cmd))
  assert.equal(step(s,'heal').raid.hp,4)
})
test('only deployed items are at risk',()=>{
  const s=run('bring cell,go ward,go relay,go vault',{...initial(),stash:['cell','medkit']})
  assert.match(s.result,/Down/)
  assert.deepEqual(s.stash,['medkit'])
})
test('timeout loses unbanked loot',()=>{
  const s=run('deploy,go duct,search'+',go dock,go duct'.repeat(4))
  assert.match(s.result,/departed/)
  assert.deepEqual(s.stash,[])
})
