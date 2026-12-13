import sector from './sector.json' with { type: 'json' }
export {sector}
export function initial() {
  return {stash:[], raid:null, result:'Ready'}
}
export function options({raid:r,stash}) {
  if (!r) return ['deploy', ...new Set(stash.map(x=>'bring '+x))]
  const room=sector.rooms[r.at]
  return [...room.links.map(x=>'go '+x),
    ...(room.loot && !r.searched.includes(r.at) && r.bag.length<sector.capacity ? ['search'] : []),
    ...(r.bag.includes('medkit') && r.hp<4 ? ['heal'] : []),
    ...(room.exit ? ['extract'] : [])]
}
export function step(state, command) {
  if (!options(state).includes(command)) throw Error('Choose a listed action')
  const s=structuredClone(state)
  const [action,arg]=command.split(' ')
  if (!s.raid) {
    const bag=arg ? s.stash.splice(s.stash.indexOf(arg),1) : []
    s.raid={at:sector.entry,hp:4,left:sector.turns,bag,searched:[],cleared:[]}
    s.result='On site'
    return s
  }
  const r=s.raid
  if (action==='extract') {
    s.stash.push(...r.bag)
    s.result='Extracted: '+(r.bag.join(', ') || 'empty pack')
    s.raid=null
    return s
  }
  if (action==='go') {
    r.at=arg
    const contact=sector.rooms[arg].contact
    // Placeholder cost until the native encounter reports its outcome.
    if (contact && !r.cleared.includes(arg)) {
      r.hp-=contact==='guard' ? 2 : 1
      r.cleared.push(arg)
    }
  }
  if (action==='search') {
    r.bag.push(sector.rooms[r.at].loot)
    r.searched.push(r.at)
  }
  if (action==='heal') {
    r.bag.splice(r.bag.indexOf('medkit'),1)
    r.hp=Math.min(4,r.hp+2)
  }
  r.left--
  if (!r.hp || !r.left || r.hp<0) {
    s.result=r.hp<=0 ? 'Down. Pack lost.' : 'Shuttle departed. Pack lost.'
    s.raid=null
  }
  return s
}
