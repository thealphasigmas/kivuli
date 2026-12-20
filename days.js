const stops5=[...document.querySelectorAll('.dayRow')],dayStops=['Arusha → Tarangire → Karatu','Karatu → Seronera','Central Serengeti','Seronera → Karatu','Karatu → Crater → Arusha']
let currentDay=-1,entered=0
const journeyBar=document.getElementById('journeyBar')
function dayGo(i){
 menu.hidden=true;pauseFilm()
 if(i<0)return move(1)
 if(i>4)return openJourney()
 target=1+(i+.32)/10
 scrollTo(0,target*filmLength())
}
function filmLength(){return (document.documentElement.scrollHeight-innerHeight)/1.5}
function crater(c,w,h,q){
 const {sin,cos,PI}=Math
 const y=h*.56
 c.save()
 const lake=c.createLinearGradient(0,y,0,h)
 lake.addColorStop(0,'#f3ba7b');lake.addColorStop(.32,'#ac8270');lake.addColorStop(1,'#362736')
 c.fillStyle=lake;c.fillRect(0,y,w,h-y)
 for(let j=0;j<3;j++){
 c.fillStyle=['#925333','#743923','#4b2a23'][j];c.beginPath();c.moveTo(0,y)
 for(let i=0;i<=w+5;i+=5){
 let u=i/w-.5,b=Math.pow(2*Math.abs(u),2)
 c.lineTo(i,y-h*(.069+.145*b-.021*j+.012*sin(i*.021+q+j*3)+.005*cos(i*.054+j)+.002*cos(i*.32)))}
 c.lineTo(w,y);c.fill()}
 for(let i=0;i<325;i++){
 c.fillStyle=i%4?'#44173024':'#ffefd27d'
 c.fillRect(w*(.5+.51*sin(i*156))+sin(q*15+i)*6,y+(h-y)*(.5+.49*cos(i*4)),3+17*Math.abs(sin(i*3)),1)}
 for(let i=0;i<12;i++){
 const a=q*7+i*2,x=w*(.09+.85*(.5+.5*sin(i*23)))+8*cos(i+q*4),v=h*(.607+.14*(i/12)),s=Math.min(h/830,w/550)*(.38+i*.066)
 c.save();c.translate(x,v);c.scale(s,s)
 c.strokeStyle='#6b3533';c.lineWidth=1.6;c.beginPath();c.moveTo(-3,-34);c.lineTo(-4,0);c.moveTo(2,-34);c.lineTo(8,-18);c.lineTo(4,0);c.stroke()
 c.fillStyle='#ffb598';c.beginPath();c.ellipse(0,-34,15,7,-.12,0,PI*2);c.fill()
 c.fillStyle='#cc6952';c.beginPath();c.ellipse(4,-34,10,4,-.15,0,PI*2);c.fill()
 c.save();c.translate(-11,-36);c.rotate(-1.07+1.15*cos(a));c.strokeStyle='#ffc3a0';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-18,-9,11,-31,-9,-33);c.stroke();c.fillStyle='#542d2a';c.fillRect(-15,-34,6,4);c.restore()
 c.strokeStyle='#ffdca88f';c.lineWidth=.8;c.beginPath();c.ellipse(0,1,15+4*sin(a),2,0,0,PI*2);c.stroke();c.restore()}
 c.restore()
}
function dayScene(i,q){
 let w=film.width,h=film.height
 const time=[.002+.067*q,.381+.084*q,.255+.061*q,.473+.106*q,.746+.075*q][i]
 land(film,time)
 if(i===0){let sz=Math.min(w*.275,h*.235),travelWidth=Math.min(.39*w,.71*w-1.36*sz),x=w*.29+travelWidth*(1-q);herd(ctx,x,h*.78,sz,travelWidth*q/sz*2)}
 if(i===4)crater(ctx,w,h,q)
}
const fadeCanvas=document.createElement('canvas')
let saved=''
function travel(t){
 let n=Math.min(5,Math.max(0,(t-1)*10)),i=Math.min(4,Math.floor(n)),q=n-i
 if(i!==currentDay)entered=performance.now()
 const entry=reduce?1:ease(Math.max(q/(i===0?.082:.16),(performance.now()-entered)/450))
 if(entry<1)requestAnimationFrame(()=>{dirty=true})
 if(entry<1){
  let key=i+'-'+film.width+'-'+film.height
  if(saved!==key){
   if(i)dayScene(i-1,1);else land(film,1)
   fadeCanvas.width=film.width;fadeCanvas.height=film.height
   fadeCanvas.getContext('2d').drawImage(film,0,0);saved=key
  }
 }
 dayScene(i,reduce?.48:q)
 if(entry<1){ctx.save();ctx.globalAlpha=1-entry;ctx.drawImage(fadeCanvas,0,0);ctx.restore()}
 if(i!==currentDay){
  currentDay=i;idx=8+i
  document.body.classList.add('travelling')
  let row=stops5[i]
  words.className='dayText'
  if(!reduce)words.animate([{opacity:0,translate:"0 22px"},{opacity:1,translate:"0 0"}],{duration:440,easing:"ease-out"})
  words.innerHTML='<small class=tag>Day 0'+(i+1)+'　 /　 '+dayStops[i]+'</small><h2>'+row.querySelector('h3').textContent+'</h2><p>'+row.querySelector('p').textContent+'</p><b>'+row.querySelector('b').textContent+'</b>'
  journeyBar.innerHTML='<button onclick="dayGo(-1)" aria-label="Back to film">↑ Film</button><div>'+stops5.map((_,j)=>'<button aria-label="Day '+(j+1)+'" onclick="dayGo('+j+')" aria-current="'+(j===i)+'">0'+(j+1)+'</button>').join('')+'</div><button onclick="dayGo('+(i+1)+')">'+(i===4?'Full plan ↗':'Next day ↓')+'</button>'
 }
 words.style.opacity=reduce?1:.85+.15*entry
 words.style.transform='translateY('+(reduce?0:(1-entry)*24-7*q)+'px)'
 journeyBar.style.setProperty('--progress',20*n+'%')
}
