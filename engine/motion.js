function soundShape(p){
 const q=p.toLowerCase()
 for(const [phones,mouth] of [['mbp','closed'],['fv','fv'],['szʃʒ','s'],['l','l'],['aɑæɐ','open'],['eiɛɪj','wide'],['oɔɒ','round'],['uwʊ','oo']])if(phones.includes(q))return mouth
 return ['sil','sp','rest'].includes(q)?'rest':'small'
}
function captions(s,t,end){
 const tokens=s.caption.trim().split(/\s+/)
 const idx=s.wordTimes?s.wordTimes.findLastIndex(at=>at<=t-s.at):Math.min(tokens.length-1,Math.floor(tokens.length*(t-s.at)/(end-s.at)))
 const n=Math.max(idx,0),segment=Math.floor(n/6)*6
 const row=tokens.slice(segment,segment+6)
 let size=56
 const font=()=>{c.font='700 '+size+'px '+(data.typeface?'Brand':data.font)+',sans-serif'}
 font()
 while(c.measureText(row.join(' ')).width>1530&&size>27){size--;font()}
 const gap=c.measureText(' ').width,ww=row.map(w=>c.measureText(w).width),total=ww.reduce((a,b)=>a+b,0)+gap*(row.length-1)
 let x=960-total/2
 box(x-42,920,total+84,104,28,'#071224')
 for(const [j,word] of row.entries()){
  c.fillStyle=j+segment===idx?'#ffb16e':'#fff';c.textAlign='left';c.fillText(word,x,992);x+=ww[j]+gap
 }
}
function demoImage(s,x,w,ratio){
 const im=images[s.image],h=s.full?686:576,y=s.full?536:556
 const k=Math.min(w/im.width,h/im.height),z=1+((s.zoom||1)-1)*(1-Math.cos(Math.PI*ratio))/2
 const [fx,fy]=s.focus||[.5,.5]
 const W=im.width*k,H=im.height*k,l=x-W/2,u=y-H/2
 c.save();c.beginPath();c.roundRect(l,u,W,H,21);c.clip()
 c.translate(l-W*fx*(z-1),u-H*fy*(z-1));c.scale(z,z);c.drawImage(im,0,0,W,H)
 if(s.focus){
  const r=Math.min(1,ratio*3),X=W*fx+(1-r)*65,Y=H*fy+(1-r)*45
  c.translate(X,Y);c.scale(1/z,1/z)
  c.strokeStyle=accent;c.lineWidth=5;c.beginPath();c.arc(0,0,20+12*Math.sin(ratio*11)**2,0,Math.PI*2);c.stroke()
  c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(9,43);c.lineTo(18,29);c.lineTo(37,30);c.closePath();c.fill();c.stroke()
 }
 c.restore()
}
function enter(mode,p,x){
 if(mode==='cut')return
 c.globalAlpha=.32+.68*p
 if(mode==='push'){c.translate(x,506);c.scale(.89+.11*p,.89+.11*p);c.translate(-x,-506)}
 else if(mode==='slide')c.translate(98*(1-p),0)
 else c.translate(0,45*(1-p))
}
