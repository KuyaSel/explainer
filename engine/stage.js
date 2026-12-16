// Canvas coordinates are relative to a 1920 x 1080 stage.
const c=stage.getContext('2d'),images={}
const ready=Promise.all(Object.entries(data.images).map(async ([key,url])=>{
 const pic=images[key]=new Image()
 pic.src=url
 await pic.decode()
})).then(async()=>{if(data.typeface){const face=new FontFace('Brand','url('+data.typeface+')');document.fonts.add(await face.load())}paint(0);return true})
const ink='#101b31',paper='#fff8ed',accent=data.accent
function box(x,y,w,h,r,color){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function text(msg,x,y,max,size,color,weight=700){
 c.font=weight+' '+size+'px '+(data.typeface?'Brand':data.font)+',sans-serif'
 c.fillStyle=color;c.textAlign='center';c.fillText(msg,x,y,max)
}
function lines(msg,x,y,width,size,count,color){
 let list=[]
 do{
  list=[''];c.font='700 '+size+'px '+(data.typeface?'Brand':data.font)+',sans-serif'
  for(const word of msg.split(/\s+/)){
   const last=list.length-1,trial=(list[last]+' '+word).trim()
   if(list[last]&&c.measureText(trial).width>width)list.push(word)
   else list[last]=trial
  }
  if(list.length<=count)break
  size-=3
 }while(size>=28)
 if(list.length>count)throw Error('Shorten copy: '+msg.slice(0,45))
 list.forEach((v,i)=>text(v,x,y+(i-(list.length-1)/2)*size*1.13,width,size,color))
}
function voice(t,s){
 const a=data.levels[Math.min(data.levels.length-1,Math.floor(t*30))]||0
 const cue=s.cues?.find(([start,end])=>t>=start&&t<end)
 if(cue)return cue[2]
 const ph=s.phones?.find(([a,b])=>t-s.at>=a&&t-s.at<b)
 if(ph){const m=soundShape(ph[2]);if(!data.poses||images['mouths/'+m]||m==='rest'||data.poses[s.pose]?.style==='simple')return m}
 return a<.045?'rest':a<.20?'small':a<.48?'round':a<.74?'wide':'open'
}
function robot(s,t,m,blink){
 c.save();c.translate(0,-310)
 const wave=s.pose==='wave',up=s.pose==='thumbs-up'
 for(const side of [-1,1]){
  box(side*64-39,203,78,87,32,'#728dba')
  box(side*64-58,250,116,58,24,'#d9eeff')
  c.save();c.translate(side*105,65)
  c.rotate(side*(side===1?(wave?-2.53+Math.sin(t*9)*.24:up?-2.2:-1.68):-.26))
  box(-27,-15,54,153,26,'#7d9ac5')
  box(-44,99,88,86,37,accent)
  if(up&&side===1)box(15,126,70,32,16,accent)
  c.restore()
 }
 box(-127,-4,254,237,61,'#cee4fc');box(-111,2,222,211,53,'#f7fcff')
 box(-76,63,152,89,26,ink);text('</>',0,126,128,55,accent)
 c.translate(0,Math.sin(t*3)*5)
 box(-8,-294,16,89,8,'#98b5db');box(-24,-309,48,48,24,accent)
 box(-206,-178,412,102,38,accent);box(-178,-252,356,257,76,'#dcecff')
 box(-159,-237,318,219,62,ink)
 for(const x of [-71,71]){
  const h=blink===2?6:blink?20:s.expression==='surprised'?74:52
  box(x-17,-151-h/2,34,h,17,'#6ce9ed')
  if(s.expression==='thinking')box(x-27,-206+(x>0?12:0),54,7,4,paper)
 }
 const h=({rest:7,closed:6,small:16,round:33,wide:24,open:41})[m]||18,w=m==='round'?34:78
 box(-w/2,-78-h/2,w,h,22,paper);c.restore()
}
function presenter(s,t){
 const dt=(t+1.1)%3.37,b=dt<.16?(dt<.04||dt>.12?1:2):0,m=voice(t,s)
 c.save();c.translate(384,875-6*Math.sin(t*3))
 if(!data.poses)robot(s,t,m,b)
 else{
  const {file,eyes,mouth}=data.poses[s.pose],img=images[file],scale=Math.min((s.height||.60)*1080/img.height,630/img.width)
  c.scale(scale,scale);c.translate(-img.width/2,-img.height);c.drawImage(img,0,0)
  if(data.poses[s.pose].style==='simple')features(c,data.poses[s.pose],m,s.expression,b)
  const eye=b===2?'blink':b?'half':s.expression
  if(eyes&&images['eyes/'+eye])c.drawImage(images['eyes/'+eye],...eyes)
  if(mouth&&images['mouths/'+m])c.drawImage(images['mouths/'+m],...mouth)
 }
 c.restore()
}
function paint(t){
 const i=data.scenes.findLastIndex(s=>s.at<=t),s=data.scenes[Math.max(i,0)]
 const elapsed=t-s.at,progress=1-Math.pow(1-Math.min(1,elapsed/.45),3)
 c.setTransform(stage.width/1920,0,0,stage.height/1080,0,0)
 const theme=s.theme||data.theme, dark=theme==="dark"||theme!=="light"&&i%2===0,fg=dark?paper:ink
 c.fillStyle=dark?ink:paper;c.fillRect(0,0,1920,1080)
 c.fillStyle=dark?'#263650':'#eddfcd'
 for(let x=0;x<765;x+=32)for(let y=180;y<890;y+=32)c.fillRect(x,y,3,3)
 box(92,72,36,36,9,accent);text(data.brand,330,103,366,35,fg)
 text(String(i+1).padStart(2,'0')+'  /  '+String(data.scenes.length).padStart(2,'0'),1710,104,240,32,fg)
 if(!s.full){
  box(98,236,572,572,286,dark?'#293e60':'#ffe0bf')
  presenter(s,t)
 }
 const x=s.full?960:1260,w=s.full?1680:1040,end=data.scenes[i+1]?.at??data.duration
 c.save();enter(s.transition||data.transition,progress,x)
 if(s.image){
  lines(s.title,x,s.full?157:220,w,s.full?52:61,1,fg)
  demoImage(s,x,w,elapsed/(end-s.at))
 }else{
  lines(s.title,x,360,w,105,3,fg)
  box(x-w/2,535,w,247,32,dark?'#22334f':'#ffffff')
  box(x-w/2+33,567,96*progress,9,4,accent)
  lines(s.demo,x,676,w-98,55,3,fg)
 }
 c.restore()
 if(data.highlight)captions(s,t,end)
 else{box(133,915,1654,120,25,'#060e1e')
 lines(s.caption,960,991,1574,46,2,'#fff')}
 box(0,1068,1920*t/data.duration,12,0,accent)
}
function renderFrame(t){paint(t);return stage.toDataURL('image/jpeg',.965).split(',')[1]}
if(location.hash!=='#export'){
 function tick(){if(!audio.paused)paint(audio.currentTime);requestAnimationFrame(tick)}
 audio.onseeked=()=>paint(audio.currentTime);ready.then(tick)
}
