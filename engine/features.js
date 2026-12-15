function features(ctx,pose,m,e,b){
 ctx.save()
 ctx.fillStyle='#2c1a27';ctx.strokeStyle='#2c1a27';ctx.lineCap='round'
 function oval(x,y,w,h,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()
 }
 let [x,y,w,h]=pose.eyes
 ctx.lineWidth=.065*h
 for(const i of [-1,1]){
  let cx=x+w*(.5+i*.298),cy=y+h*.62
  let shut=b===2||e==='wink'&&i<0
  let height=h*(b===1?.10:e==='surprised'?.36:e==='happy'?.17:.265)
  if(shut){
   ctx.beginPath();ctx.moveTo(cx-w*.12,cy);ctx.quadraticCurveTo(cx,cy+h*.16,cx+w*.12,cy);ctx.stroke()
  }else{
   oval(cx,cy,w*.121,height,'#291e29');oval(cx,cy,w*.106,height*.86,'white')
   let px=cx+(e==='thinking'?w*.04:0)
   oval(px,cy,Math.min(w*.064,h*.193),height*.86,'#3e2925')
   oval(px-w*.02,cy-height*.38,w*.015,height*.18,'white')
  }
  let lift=e==='thinking'&&i===-1?-.14:e==='focused'?.13:0
  ctx.beginPath();ctx.moveTo(cx-w*.12*i,y+h*(.19+lift));ctx.quadraticCurveTo(cx,y+h*.035,cx+w*.12*i,y+h*.16);ctx.stroke()
 }
 ;[x,y,w,h]=pose.mouth
 ctx.translate(x+w/2,y+.43*h)
 if(m==='rest'||m==='closed'){
  ctx.lineWidth=h*.075;ctx.beginPath();ctx.moveTo(-.41*w,0);ctx.quadraticCurveTo(0,m==='rest'?.29*h:.03*h,.41*w,0);ctx.stroke()
 }else{
  const width=w*({round:.26,oo:.17,wide:.49}[m]||.4),height=h*({open:.42,wide:.24,round:.34,l:.29,oo:.20}[m]||.15)
  oval(0,0,width,height,'#401325');ctx.clip()
  if(!['round','oo'].includes(m))oval(0,-height,width*1.1,height*.74,'#fff6ec')
  oval(0,m==='l'?height*.3:height,width*.82,height*.65,'#f47b75')
 }
 ctx.restore()
}
