/* Coordinates are in screen pixels, cycle count can run forwards or backwards. */
(() => {
const TAU = Math.PI * 2, {sin,cos,max} = Math;
const pathCache = new Map();
window.herd = (c,x,groundY,height,walkCycles=0,pond=null) => {
 const fill=(color,d,fixed=false)=>{
   let p=fixed&&pathCache.get(d);
   if(!p){p=new Path2D(d);if(fixed)pathCache.set(d,p)}
   c.fillStyle=color;c.fill(p)
 };
 function elephant(X,Y,h,t,baby) {
   c.save(); c.translate(X,Y); c.scale(h/200,h/200);c.translate(0,-200);
   const rest=pond?ease((pond.t-.731)/.026):0,secs=pond?(pond.t-.756)*60:0
   const phase=Math.max(0,secs-(baby?.68:0))%3.85
   const nod=rest*(13*ease(phase/.8)-17*ease((phase-1.48)/1.09)+4*ease((phase-3)/.7))
   const bob=1.65*cos(2*t)*(1-rest)+rest*1.1*sin(secs*3), dark='#170f0f', edge='#bd7b43', mid='#2b1b17';
   c.save();c.translate(0,200);c.scale(1,.036);
   const sh=c.createRadialGradient(0,0,0,0,0,139);
   sh.addColorStop(0,'#100808aa'); sh.addColorStop(1,'#10080800');
   c.fillStyle=sh;c.fillRect(-141,-141,282,282); c.restore();
   function leg(rear,far){
      const a=t+(far?Math.PI:0)+(rear?1.25:0), stride=sin(a)*(1-rest), up=max(0,-cos(a))*(1-rest);
      const toe=18*stride-up*2,ankle=toe+up*6, knee=8*stride+up*(rear?-9:9);
      const y=200-11*up-(far?4:0), k=145-5*up;
      c.save();c.translate((rear?71:-57)+(far?-6:0),0);
      fill(far?'#130e0d':dark,`M-29 78 Q-24 105 ${knee-14} ${k} L${ankle-12} ${y-18}
       Q${toe-21} ${y-6} ${toe-18} ${y-1} q16 3 31 0 l-1 -15
       Q${knee+13} ${k+9} ${knee+16} ${k-5} Q26 100 24 77 Q-2 28 -29 78Z`);
      if(!far)fill('#342019',`M-22 98 L${knee-14} ${k} L${ankle-12} ${y-18} L${knee-9} ${k}Z`);
      c.restore()
   }
   leg(true,true);leg(false,true);
   c.save();c.translate(0,bob);
   const end=127+12*sin(t+.7);
   fill(dark,`M90 31 C127 42 108 107 ${end} 130 q8 8 4 22 l-3 -6 -1 5 -4 -21 C104 98 117 44 93 42Z`);
   const shade=c.createLinearGradient(0,4,0,122);
   shade.addColorStop(0,'#503020');shade.addColorStop(.19,mid);shade.addColorStop(1,dark);
   fill(shade,'M-95 53 Q-84 -4 -41 3 C-8 9 9 17 41 10 C83 0 114 33 108 73 Q104 102 85 118 L53 115 Q20 139 -35 120 Q-91 122 -95 53Z',true);
   fill(edge,'M-80 19 Q-60 -6 -27 5 Q7 16 42 9 Q81 1 102 37 Q80 4 43 11 C-21 23 -42 -12 -80 19Z',true);
   c.restore();
   leg(true,false);leg(false,false);
   c.translate(-67,47+bob+nod);c.rotate(.023*sin(t+.25)*(1-rest));
   if(baby)c.scale(1.1,1.1);
   fill(mid,'M-60 24 Q-65 17 -59 5 C-56 -22 -38 -36 -10 -27 Q27 -19 14 21 Q0 51 -45 52 L-55 42Z',true);
   const e=-70+17*sin(t-.6),f=142-6*cos(t-.7)-(baby?20:0);
   if(rest>0){
    // A tapered cubic centreline. The distal end curls back to the mouth.
    const release=1-ease((phase-3)/.85),dip=ease(phase/.84)*release,curl=ease((phase-1.48)/1.09)*release,down=dip*(1-curl)
    const scale=baby?1.1:1,depth=(153+(groundY-Y)*200/h+10-bob-nod)/scale
    let ex=e+( -89-e)*dip+45*curl,ey=f+(depth-f)*dip+(53-depth)*curl
    let a=-59-20*down-111*curl,b=79+10*down+32*curl,d=-66-16*down-12*curl,l=ey-19+134*curl
    c.lineCap='round'
    function trunk(){
     let px=-49,py=24
     for(let n=1;n<=36;n++){
      const r=n/36,s=1-r,xx=-49*s**3+3*s*s*r*a+3*s*r*r*d+r**3*ex,yy=24*s**3+3*s*s*r*b+3*s*r*r*l+r**3*ey
      c.beginPath();c.moveTo(px,py);c.lineTo(xx,yy);c.lineWidth=10+14*s*s;c.strokeStyle='#241613';c.stroke()
      px=xx;py=yy
     }
    }
    trunk()
    if(phase>1.54&&phase<2.45){
     for(let j=0;j<3;j++){
      let age=phase-1.55-j*.14
      if(age<0)continue
      const dr=ease((.07+j*.14)/1.09),dy=depth+(53-depth)*dr+420*age*age
      if(dy<depth){c.beginPath();c.ellipse(-89+45*dr,dy,1.4,2.8,0,0,TAU);c.fillStyle='#ffedbb';c.fill()}
     }
    }
    let tx=X+(-67-89*scale)*h/200,ty=groundY+h*.05
    if(down>.88){
      let tr=c.getTransform()
      pond.tips.push(()=>{c.save();c.beginPath();c.rect(0,groundY,c.canvas.width,c.canvas.height);c.clip();c.setTransform(tr);trunk();c.restore()})
    }
    for(let hit of [.79,1.12,1.53,1.97]){
     const age=phase-hit
     if(age>0&&age<1.65)pond.waves.push({x:tx,y:ty,r:h*(.035+.41*age),alpha:Math.min(1,age*10)*(1-age/1.65)**1.6})
    }
   }else
   fill('#231614',`M-61 15 C-66 56 -62 72 ${e-6} ${f-24} Q${e-9} ${f-3} ${e+2} ${f} q8 2 14 -9 l-5 -3 q-9 9 -9 -4 C${e+4} 95 -44 63 -35 35Z`);
   if(!baby)fill('#eabf84','M-51 40 Q-77 78 -108 48 Q-76 90 -43 46Z',true);
   fill('#1c1111','M-39 34 Q-31 63 -48 57 L-52 48Z',true);
   fill('#100907','M-52 16 q6 -4 8 0 q-4 6 -8 0',true);
   fill('#cc935f','M-51 16 l2 -1 -1 2Z',true);
   c.rotate(.045*sin(t-.4)+rest*.055*sin(secs*4));
   fill('#190f0e','M-30 -13 Q-1 -48 44 -22 Q62 14 34 41 L23 66 Q12 73 1 53 Q-17 42 -30 -13',true);
   fill('#37221b','M-30 -13 Q1 -50 43 -23 Q54 6 28 37 Q29 58 18 63 Q1 46 -10 43 Q-14 27 -30 -13',true);
   fill('#98603a','M-30 -13 Q1 -50 43 -23 Q4 -45 -30 -13',true);
   c.restore()
 }
 elephant(x+height*(.985+(pond?.14*ease((pond.t-.69)/.06):0)+(.28*Math.exp(-(((walkCycles-2.3)/1.1)**2)))+.021*sin(walkCycles*TAU)),groundY-height*.025,height*.475,walkCycles*TAU*1.55+.5,true);
 elephant(x,groundY,height,walkCycles*TAU,false);
};
})();
