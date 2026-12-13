import {existsSync} from 'node:fs'
import {join} from 'node:path'
import {sector} from './loop.js'
const root=process.argv[2] || process.env.LE3_ROOT
if(!root) throw Error('Pass the Game/ME3 directory or set LE3_ROOT')
for(const path of ['Binaries/Win64/MassEffect3.exe', ...Object.values(sector.contacts).map(x=>'BioGame/CookedPCConsole/'+x)]){
  const ok=existsSync(join(root,path))
  console.log(ok?'Found':'Missing',path)
  if(!ok) process.exitCode=1
}
