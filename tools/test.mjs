import assert from 'node:assert/strict'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'))
const skill=k=>fs.readFileSync(k+'/skills/kuya-sel-ai-explainer/SKILL.md','utf8')
assert.equal(skill('.agents'),skill('.claude'))
const key='test-'+Date.now(),folder='projects/'+key
function call(args,ok=true){
 const r=spawnSync(process.execPath,['sel.mjs',...args],{encoding:'utf8'})
 assert.equal(r.status===0,ok,r.stderr||r.stdout)
 return r.stdout
}
call(['doctor'])
call(['new',key])
try{
 call(['new',key],false)
 const conf=folder+'/lesson.json',cfg=JSON.parse(fs.readFileSync(conf))
 for(const file of ['orbit.png','mascot.json'])fs.copyFileSync('examples/'+file,folder+'/'+file)
 assert.equal(spawnSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=300:duration=1.2',folder+'/test.wav']).status,0)
 cfg.audio='test.wav';cfg.mascot='mascot.json'
 cfg.scenes.forEach((s,i)=>s.at=i*.4)
 cfg.scenes[2].full=true;cfg.scenes[2].image='orbit.png'
 fs.writeFileSync(conf,JSON.stringify(cfg))
 call(['render',key])
 const mp4=fs.readdirSync(folder).find(f=>f.endsWith('.mp4'))
 assert.ok(mp4)
 call(['verify',folder+'/'+mp4])
 assert.ok(fs.readFileSync(folder+'/'+mp4.replace('.mp4','.srt'),'utf8').includes('00:00:01,200'))
 cfg.scenes[1].at=0;fs.writeFileSync(conf,JSON.stringify(cfg));call(['preview',key],false)
 cfg.audio='../outside.wav';fs.writeFileSync(conf,JSON.stringify(cfg));call(['preview',key],false)
 console.log('PASS: skills, duplicate protection, custom presenter, full demo, MP4 decode, SRT, timing and path checks')
}finally{
 const root=fs.realpathSync('projects'),target=fs.realpathSync(folder)
 if(path.dirname(target)===root&&path.basename(target)===key)fs.rmSync(target,{recursive:true})
}
