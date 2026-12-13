import {createInterface} from 'node:readline'
import {initial,options,sector,step} from './loop.js'
let s=initial()
function show(){
  const r=s.raid
  if(r) {
    console.log('\n'+r.at.toUpperCase(),sector.rooms[r.at].cue)
    console.log('Health',r.hp,'| Actions left including extraction',r.left,'| Pack',r.bag)
    if(r.left<=3) console.log('Signal fading. Reach the lift.')
  } else {
    console.log('\nHUB |',s.result,'| Stash',s.stash)
    console.table(sector.hub)
    console.log('Dock -> ward or duct -> relay -> lift. Optional vault off relay.')
    console.log('Bring deploys with one stored item. Only medkits are usable so far.')
  }
  console.log(options(s).join(' / '),' / quit')
}
show()
const input=createInterface({input:process.stdin})
for await(const line of input){
  const cmd=line.trim().toLowerCase()
  if(cmd==='quit') break
  try { s=step(s,cmd) } catch(e) { console.log(e.message) }
  show()
}
