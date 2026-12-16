import {mix} from './engine/mix.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {capture,browser} from './engine/chrome.mjs'
process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const [cmd,name='first',file]=process.argv.slice(2)
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const write=(f,obj)=>fs.writeFileSync(f,JSON.stringify(obj,null,2)+'\n')
const run=(tool,args,input)=>execFileSync(tool,args,{input,windowsHide:true,maxBuffer:64000000})
const ff=(...args)=>run('ffmpeg',['-v','error',...args])
const probe=f=>JSON.parse(run('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_type,width,height,nb_frames','-of','json',f]))
function check(test,msg){if(!test)throw Error(msg)}
function doctor(){
 check(+process.versions.node.split('.')[0]>=22,'Install Node 22+')
 for(const n of ['ffmpeg','ffprobe'])console.log(run(n,['-version']).toString().split('\n')[0])
 check(run('ffmpeg',['-hide_banner','-encoders']).includes('libx264'),'Need libx264')
 check(browser,'Set CHROME to a Chrome or Edge executable')
 console.log('Browser:',browser)
}
async function main(){
 if(cmd==='doctor')return doctor()
 if(!['new','demo','preview','render','verify'].includes(cmd))throw Error('Use node sel.mjs doctor | new NAME | demo NAME | preview NAME | render NAME | verify NAME FILE')
 if(cmd==='verify'){
  const result=probe(file||name)
  check(['audio','video'].every(kind=>result.streams.some(s=>s.codec_type===kind)),'Expected video and audio')
  ff('-xerror','-i',file||name,'-f','null','-');console.log(result);return
 }
 check(/^[a-z0-9][a-z0-9_-]{0,60}$/i.test(name),'Use a short project slug')
 const dir=path.resolve('projects',name)
 const local=f=>{const full=path.resolve(dir,f);check(full.startsWith(dir+path.sep),'Keep media inside project');return full}
 const config=local('lesson.json')
 if(cmd==='new'||cmd==='demo'){
  fs.mkdirSync('projects',{recursive:true})
  check(!fs.existsSync(dir),'Choose a new name. Project already exists.')
  fs.mkdirSync(dir)
  fs.copyFileSync('examples/lesson.json',config)
  console.log(config)
  if(cmd==='new')return
  check(process.platform==='win32','Use new and supply recorded voice on this OS')
  const template=read(config)
  Object.assign(template,{highlight:true,sfx:true});template.scenes.forEach((s,i)=>s.transition=['slide','push','rise'][i%3])
  if(file==='--mascot'){
   for(const n of ['orbit.png','mascot.json'])fs.copyFileSync('examples/'+n,local(n))
   template.mascot='mascot.json'
  }
  for(const [i,s] of template.scenes.entries()){
   const wav=local('line'+i+'.wav')
   run('powershell.exe',['-NoProfile','-NonInteractive','-Command',fs.readFileSync('tools/voice.txt','utf8')],JSON.stringify({wav,text:s.caption}))
   s.audio=path.basename(wav)
   s.caption=s.caption.replace('A I','AI')
  }
  write(config,template)
 }
 doctor()
 const cfg=read(config),scenes=cfg.scenes
 check(scenes?.length>0&&scenes.length<=150,'Use 1–150 scenes')
 check(/^#[a-f0-9]{6}$/i.test(cfg.accent),'Use a six digit hex accent')
 let duration=0
 const audio=local('_preview.wav')
 check(![cfg.audio,cfg.music,...scenes.map(s=>s.audio)].filter(Boolean).some(n=>['_preview.wav','_mix.wav','_ticks.pcm','preview.html'].includes(n.toLowerCase())),'Rename input _preview.wav')
 if(cfg.audio){
  ff('-y','-i',local(cfg.audio),'-vn','-ar','48000','-ac','1',audio)
  duration=+probe(audio).format.duration
 }else{
  const clips=scenes.map(s=>local(s.audio||'missing.wav'))
  clips.forEach((f,i)=>{scenes[i].at=duration;duration+=+probe(f).format.duration})
  ff('-y',...clips.flatMap(f=>['-i',f]),'-filter_complex',clips.map((_,i)=>'['+i+':a]aresample=48000,aformat=channel_layouts=mono[v'+i+'];').join('')+clips.map((_,i)=>'[v'+i+']').join('')+'concat=n='+clips.length+':v=0:a=1[out]','-map','[out]',audio)
 }
 check(duration>0&&duration<=600,'Use up to 10 minutes per project')
 if(cfg.mascot){
  const pose=read(local(cfg.mascot))
  check(pose.style==='simple','Use Mascot Studio JSON')
  cfg.poses={custom:pose}
  for(const s of scenes)s.pose='custom'
 }
 const layered=Object.values(cfg.poses||{}).some(p=>p.style!=='simple')
 const images={}
 const embed=(f,mime)=>'data:'+mime+';base64,'+fs.readFileSync(local(f)).toString('base64')
 const add=(key,f)=>{check(/\.(png|webp|jpe?g)$/i.test(f),'Use PNG, JPEG or WebP');images[key]=embed(f,/png$/i.test(f)?'image/png':/webp$/i.test(f)?'image/webp':'image/jpeg')}
 if(cfg.fontFile)cfg.typeface=embed(cfg.fontFile,'font/ttf')
 for(const [n,pose] of Object.entries(cfg.poses||{})){
  add(pose.file,pose.file)
  for(const r of [pose.eyes,pose.mouth])check(r?.length===4&&r.every(Number.isFinite)&&r[2]>0&&r[3]>0,'Set eye and mouth rectangles for '+n)
 }
 for(const kind of ['eyes','mouths'])for(const [key,f] of Object.entries(cfg[kind]||{}))add(kind+'/'+key,f)
 if(layered)for(const key of ['eyes/half','eyes/blink','mouths/small','mouths/open','mouths/wide','mouths/round'])check(images[key],'Missing layer '+key)
 for(const [i,s] of scenes.entries()){
  check(Number.isFinite(s.at)&&(i?s.at>scenes[i-1].at:s.at===0)&&s.at<duration,'Check start of scene '+(i+1))
  check(s.title&&s.caption&&(s.demo||s.image),'Missing copy in scene '+(i+1))
  if(s.image)add(s.image,s.image)
  if(cfg.poses&&!s.full)check(cfg.poses[s.pose],'Missing pose '+s.pose)
  if(layered&&s.expression&&s.expression!=='neutral')check(images['eyes/'+s.expression],'Missing expression '+s.expression)
  for(const [a,b,m] of s.cues||[])check(a>=s.at&&a<b&&b<=(scenes[i+1]?.at??duration)&&(!layered||m==='rest'||images['mouths/'+m]),'Check mouth cue in scene '+(i+1))
 }
 for(const [i,s] of scenes.entries()){
  const span=(scenes[i+1]?.at??duration)-s.at
  if(s.wordTimes)check(s.wordTimes.length===s.caption.trim().split(/\s+/).length&&s.wordTimes.every((t,j)=>t>=0&&t<span&&(!j||t>=s.wordTimes[j-1])),'Invalid wordTimes '+i)
  if(s.phones)for(const [a,b,p] of s.phones)check(a>=0&&b>a&&b<=span+.001&&typeof p==='string'&&p.length,'Invalid phones '+i)
  if(s.zoom)check(s.zoom>=1&&s.zoom<=3,'Zoom must be 1 to 3')
  if(s.focus)check(s.focus.length===2&&s.focus.every(x=>x>=0&&x<=1),'Focus must be fractional')
 }
 mix(ff,local,cfg,duration)
 const soundtrack=cfg.music||cfg.sfx?'_mix.wav':'_preview.wav'
 const pcm=ff('-i',audio,'-ar','12000','-ac','1','-f','s16le','-'),levels=[]
 for(let j=0;j<pcm.length;j+=800){
  let sum=0;for(let k=j;k<Math.min(pcm.length,j+800);k+=2)sum+=pcm.readInt16LE(k)**2
  levels.push(Math.sqrt(sum/400))
 }
 const peak=Math.max(120,[...levels].sort((a,b)=>b-a)[Math.floor(levels.length*.94)])
 const data={...cfg,images,duration,levels:levels.map(x=>Math.round(100*x/peak)/100)}
 const html='<!doctype html><meta charset="utf-8"><title>Kuya Sel · Preview</title><style>body{background:#070d18;margin:0;display:grid;place-items:center;height:100vh}canvas,audio{width:min(100%,158vh)}</style><canvas id="stage" width="1920" height="1080"></canvas><audio controls id="audio" src="'+soundtrack+'"></audio><script>const data='+JSON.stringify(data).replace(/</g,'\\u003c')+'\n'+fs.readFileSync('engine/features.js','utf8')+' '+fs.readFileSync('engine/motion.js','utf8')+' '+fs.readFileSync('engine/stage.js','utf8')+'</script>'
 const page=local('preview.html')
 fs.writeFileSync(page,html)
 console.log('Preview:',page)
 if(cmd==='preview')return
 const out=local(name+'-'+Date.now()+'.mp4'),frames=Math.ceil(duration*30)
 await capture(pathToFileURL(page).href+'#export',async evaluate=>{
  const args=['-v','error','-n','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-i',local(soundtrack)]
  const enc=spawn('ffmpeg',[...args,'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit'],windowsHide:true})
  const done=once(enc,'exit')
  enc.stdin.on('error',()=>{})
  try{
   for(let i=0;i<frames;i++){
    if(i%150===0)console.log(i,'/',frames)
    const jpg=Buffer.from(await evaluate('renderFrame('+i+'/30)'),'base64')
    check(!enc.stdin.destroyed,'Encoder stopped')
    if(!enc.stdin.write(jpg))await once(enc.stdin,'drain')
   }
  }finally{enc.stdin.end()}
  check((await done)[0]===0,'Encode failed')
 })
 const info=probe(out)
 check(info.streams.some(s=>s.codec_type==='audio')&&info.streams.some(s=>s.width===1920&&s.height===1080&&+s.nb_frames===frames)&&Math.abs(info.format.duration-duration)<.1,'Verify duration or track count')
 const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
 fs.writeFileSync(out.replace('.mp4','.srt'),scenes.map((s,i)=>[i+1,stamp(s.at)+' --> '+stamp(scenes[i+1]?.at??duration),s.caption,''].join('\n')).join('\n'))
 console.log('Export:',out)
}
main().catch(err=>{console.error(err.stack);process.exitCode=1})
