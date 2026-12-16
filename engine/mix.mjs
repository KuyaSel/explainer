import fs from 'node:fs'
// Synthesize short two-tone cues at selected scene entries.
export function ticks(file,scenes,duration){
 const n=Math.ceil(duration*48000),out=Buffer.alloc(n*2)
 for(const [j,s] of scenes.entries()){
  if(s.sound===false)continue
  const pos=Math.floor(s.at*48000)
  for(let i=0;i<7200&&pos+i<n;i++){
   const t=i/48000,phase=2*Math.PI*(j%2?554:740)*t
   const v=Math.sin(phase)+.4*Math.sin(phase*1.5)
   out.writeInt16LE(Math.round(1900*v*Math.exp(-32*t)*Math.min(1,t*170)),2*(pos+i))
  }
 }
 fs.writeFileSync(file,out)
}
export function mix(ff,dir,settings,length){
 if(!settings.music&&!settings.sfx)return
 const wav=dir('_preview.wav'),args=['-i',wav],filters=[]
 let stream='[0:a]'
 if(settings.music){
  args.push('-stream_loop','-1','-i',dir(settings.music))
  filters.push('[0:a]asplit=2[voice][key]','[1:a]volume=0.14,atrim=duration='+length+',afade=t=out:st='+Math.max(0,length-.65)+':d=0.6[bg]','[bg][key]sidechaincompress=threshold=0.025:ratio=5:attack=18:release=330[bed]')
  stream='[voice][bed]'
 }
 if(settings.sfx){
  const f=dir('_ticks.pcm')
  ticks(f,settings.scenes,length)
  args.push('-f','s16le','-ar','48000','-ac','1','-i',f)
  stream+=settings.music?'[2:a]':'[1:a]'
 }
 filters.push(stream+'amix=inputs='+(1+Number(!!settings.music)+Number(!!settings.sfx))+':duration=first:normalize=0,alimiter=limit=0.93:latency=1[out]')
 ff('-y',...args,'-filter_complex',filters.join(';'),'-map','[out]','-t',String(length),dir('_mix.wav'))
}
