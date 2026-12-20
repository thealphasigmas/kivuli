// Kivuli — perspective projection of a continuous stretch of the plains.
(()=>{
const {sin,cos,PI,abs,pow,min,max,exp}=Math, tau=PI*2
let seed=2477
const R=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
const clamp=t=>min(1,max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
const rgb=(a,b,t)=>'rgb('+[16,8,0].map(k=>Math.round((a>>k&255)*(1-t)+(b>>k&255)*t)).join(',')+')'
function sprite(w,h,paint){
 const el=document.createElement('canvas');el.width=w;el.height=h
 paint(el.getContext('2d'));return el
}
function oval(c,x,y,w,h){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
function acacia(){
 return sprite(1100,660,c=>{
 c.translate(550,651)
 c.fillStyle=c.strokeStyle='#110e0c';c.lineCap='round'
 const cap=425+R()*95,lean=R()*100-50
 function fork(x,y,u,v,r,depth){
  let cx=x+(u-x)*(.18+.48*R())+r*(R()-.5)*2,cy=y+(v-y)*(.18+.5*R())
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,u,v);c.lineWidth=r;c.stroke()
  if(depth){
   for(let j=0;j<3;j++){
    const xx=u+(j-1+R()-.5)*depth*24
    fork(u,v,xx,v-depth*15-R()*25,r*.55,depth-1)
   }
  }else{
   let w=26+R()*45,h=9+R()*18
   for(let j=0;j<65;j++){
    let a=R()*tau,s=Math.sqrt(R());oval(c,u+w*cos(a)*s,v+h*sin(a)*s,R()*13+1,R()*6+1)
   }
   for(let j=0;j<55;j++) c.fillRect(u+(R()-.5)*w*2.45,v+(R()-.5)*h*2.6,R()*4+1,R()*3+1)
  }
 }
 c.beginPath();c.moveTo(-32,5);c.quadraticCurveTo(-9,-70,lean-14,-223);c.lineTo(lean+13,-221);c.quadraticCurveTo(20,-100,29,5);c.fill()
 for(let j=-6;j<=6;j++){
   const xx=j*52+R()*40-20
   fork(lean,-160-R()*58,xx,-cap+115+xx*xx*.0007+R()*60,9+R()*7,2)
 }
 c.globalCompositeOperation='source-atop'
 let edge=c.createLinearGradient(0,-580,0,0);edge.addColorStop(0,'#78501d99');edge.addColorStop(.56,'#351d1000');c.fillStyle=edge;c.fillRect(-550,-660,1100,660)
 })
}
const track=z=>sin(z*.060)*6+sin(z*.135+.24)*2.6
let grove,tufts,objects=[],stars=[],motes=[],birds=[],grain
function prepare(){
 grove=Array.from({length:5},acacia)
 tufts=Array.from({length:6},(_,k)=>sprite(210,64,c=>{
  for(let i=0;i<190;i++){
   let x=15+R()*180,y=63-R()*10,h=(R()**2*39+9)*(1-abs(x-105)/220),w=R()*21-6
   c.strokeStyle=['#4b2c12','#6c3914','#ce8939','#f8bb51','#2c1a0d','#8c501b'][(k+i)%6]
   c.lineWidth=R()*1.8+.6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.2,y-h*.68,x+w,y-h);c.stroke()
   if(i%6==0){c.lineWidth=2;c.strokeStyle='#ffd17d';c.lineTo(x+w*1.25,y-h-4);c.stroke()}
  }
 }))
 grain=sprite(256,256,c=>{let a=c.createImageData(256,256);for(let i=0;i<a.data.length;i+=4){let t=R()>.5?255:0;a.data[i]=a.data[i+1]=a.data[i+2]=t;a.data[i+3]=R()*19}c.putImageData(a,0,0)})
 function add(z,x,h,t){objects.push({z,x:track(z)+x,h,t,f:Math.floor(R()*(t?5:6))})}
 add(22,-9,6.4,1);add(41,10,6,1)
 for(let z=0;z<420;z+=.5){
   for(let j=0;j<2;j++){
    const d=j?1:-1
    if(R()<.105)add(z,d*(5.1+pow(R(),1.45)*63),2+R()*5,1)
    if(R()<.09)add(z,d*(2.8+R()*20),.5+R(),1)
    for(let k=0;k<5;k++)add(z,d*(1.45+pow(R(),1.7)*24),.18+R()*.52,0)
   }
 }
 objects.sort((a,b)=>b.z-a.z)
 for(let i=0;i<880;i++)stars.push([R(),R(),R()])
 for(let i=0;i<120;i++)motes.push([R(),R(),R()])
 for(let i=0;i<10;i++)birds.push([R(),R(),R()])
}
const ramp=x=>x<0?0:x<.025?x*x/.05:x-.0125
window.land=function(canvas,p){
 if(!grove)prepare()
 const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height
 if(!W||!H)return
 c.save();c.setTransform(1,0,0,1,0,0)
 p=clamp(p)
 const night=smooth((p-.795)/.17),high=exp(-(((p-.55)/.087)**2)),z=p*205-205*(ramp(p-.728)-ramp(p-.91))-205*(ramp(p-.377)-ramp(p-.447))+14.35*smooth((p-.48)/.21),eye=2.45+high*12+.52*cos(9*p),f=H*.91
 const cx=track(z),mid=W*.5,horizon=H*(.54-.16*high+.015*sin(7*p)),yaw=(track(z+19)-cx)/23,chase=10+16*high*smooth((p-.448)/.063)+.61*max(0,79.8475-z)+2250*max(0,p-.447)**2,lock=smooth((p-.315)/.055)*smooth((.635-p)/.065),heading=yaw*(1-lock)+lock*(track(z+chase)-cx)/chase
 const sunx=W*(.71-.24*p)+H*.052*sin(p*10),sunY=horizon-H*(.132+.205*sin(p*4.28)-.055*high)
 const color=(a,b)=>rgb(a,b,night)
 function grad(y,h,stops){let g=c.createLinearGradient(0,y,0,h);stops.forEach(([key,val])=>g.addColorStop(key,val));c.fillStyle=g}
 function glow(x,y,r,t){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,t);g.addColorStop(1,'#ff990000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 grad(0,horizon,[[0,color(0x643b30,0x030718)],[.45,color(0xe6904c,0x102340)],[.85,color(0xffc16b,0x2e465f)],[1,color(0xffde8a,0x836254)]])
 c.fillRect(0,0,W,H)
 c.globalAlpha=night;c.fillStyle='#fff3cc';for(let [x,y,r]of stars){c.globalAlpha=night*r;let s=H*.002*r;c.fillRect(x*W,y*horizon,s,s)}
 c.globalAlpha=1-night;glow(sunx,sunY,H*.48,'#fff5aaf5');glow(sunx,sunY,H*.23,'#fffccaff')
 c.fillStyle='#ffffe5';oval(c,sunx,sunY,H*.06,H*.06)
 for(let i=0;i<4;i++){
   let shift=p*(.28+i*.07)+3*i+yaw*.7
   c.globalAlpha=1;c.fillStyle=color([0xdb844a,0xc56c36,0x904528,0x73381e][i],[0x384357,0x1a2937,0x122032,0x0a1721][i])
   c.beginPath();c.moveTo(0,H)
   for(let x=0;x<=W+4;x+=4){
    let u=x/H+shift
    let ridge=abs(sin(1.7*u)+.47*sin(6*u)+.18*sin(17*u)+.095*sin(35*u)+.035*cos(83*u)+.022*sin(147*u)+.024*cos(272*u))
    c.lineTo(x,horizon-H*(.05-i*.012)*ridge+i*H*.007)
   }
   c.lineTo(W,H);c.fill()
 }
 const base=horizon+eye*f/180
 grad(horizon,base,[[0,'#b06d3d00'],[1,color(0xd88c47,0x263544)]]);c.fillRect(0,horizon,W,base-horizon)
 grad(base,H,[[0,color(0xd88c47,0x263544)],[.27,color(0xb66a28,0x112131)],[1,color(0x441e0c,0x03090f)]])
 c.fillRect(0,base,W,H-base)
 const projection=(x,d)=>mid+f*((x-cx)/d-heading)
 function trail(offset,width,shade){
  c.fillStyle=shade;c.beginPath()
  for(let side of [1,-1])for(let k=0;k<=160;k++){
   const t=side===1?k:160-k,d=180/(1+t*.7/eye),s=z+d
   c.lineTo(projection(track(s)+offset+side*width*(1+.065*sin(s*1.3)),d),horizon+eye*f/d)
  }
  c.closePath();c.fill()
 }
 trail(0,1.54,color(0xebaa5e,0x344554));trail(.67,.13,color(0xc87a3d,0x243140));trail(-.67,.13,color(0xc87a3d,0x243140))
 for(let a of objects){
   const d=a.z-z;if(d<.3)break
   if(d>165||(!a.t&&d>43))continue
   const scale=f/d,x=projection(a.x,d),y=horizon+eye*scale,h=a.h*scale,w=h*(a.t?1.667:3.28)
   if(x<-w*.5||x>W+w*.5||y-h>H)continue
   if(a.t){
     c.globalAlpha=.3*clamp(1-d/165);c.fillStyle='#1f0e08';oval(c,x,y,w*.39,h*.043)
     c.globalAlpha=pow(1-d/165,2.6);c.drawImage(grove[a.f],x-w*.5,y-h*.985,w,h)
   }else{
     c.globalAlpha=(1-night*.94)*clamp((43-d)*.05);c.drawImage(tufts[a.f],x-w*.5,y-h,w,h)
   }
 }
 c.globalAlpha=1
 const road=d=>[projection(track(z+d),d),horizon+eye*f/d,f/d];road.z=z;road.chase=chase;wildlife(c,W,H,p,road)
 c.globalAlpha=(1-night)*.55;glow(sunx,sunY,H*.46,'#ffe896ec')
 for(let [u,v,r]of birds){
   let x=(u*.21+.36-p*1.5+Math.sin(p*3)*.2)*W,y=(.21+v*.058+.06*sin(p*3)+u*.044)*H,s=(.003+.005*r)*H
   c.strokeStyle='#411e11';c.lineWidth=max(1,s*.2);c.beginPath();c.moveTo(x-s,y+s*sin(p*250+r*5)*.6);c.quadraticCurveTo(x-s*.45,y-s*.46,x,y);c.quadraticCurveTo(x+s*.45,y-s*.46,x+s,y+s*sin(p*250+r*5)*.6);c.stroke()
 }
 c.fillStyle='#ffe1a3'
 for(let [u,v,r]of motes){
   let t=(p*6+v)%1,s=t*t*r*H*.003
   c.globalAlpha=.7*sin(t*PI)*r*(1-night*.8);oval(c,W*(.5+(u-.5)*t*2),H*(.68+.55*t*cos(15*u+p*22)),s,s)
 }
 c.globalAlpha=.7;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,W,H)
 c.restore()
}
})()
