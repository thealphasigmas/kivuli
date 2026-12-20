const beats=[
[0,'First light','The Long<br><i>Walk</i>'],
[.11,'The dry season','The waterhole is empty. A mother remembers another, beyond the ridge.'],
[.235,'The warning','The calf stops. In the grass ahead, a lion lifts his head.'],
[.355,'Right of way','Our guide brakes. Three giraffes take their time crossing the track.'],
[.48,'From above','Beyond the lion, the mother follows a dry riverbed west.'],
[.615,'The crossing','The calf falls behind. She slows until the little feet catch up.'],
[.765,'Water','She takes the first drink. A heartbeat later, he follows.'],
[.905,'After dark','Your journey<br><i>begins here.</i>']]
const ctx=film.getContext('2d'),clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let idx=-1,p=0,target=0,playing=false,muted=false,last=0,dirty=true
function resize(){let k=Math.min(devicePixelRatio,1550/innerWidth,1200/innerHeight);film.width=innerWidth*k;film.height=innerHeight*k;dirty=true}
resize();onresize=resize
function paint(t){
 if(t>1.00008)return travel(t)
 if(currentDay>=0){currentDay=-1;document.body.classList.remove('travelling');idx=-1}
 t=clamp(t)
const w=film.width,h=film.height,c=ctx
land(film,t)
let u=clamp(t/.22),v=clamp((t-.595)/.29),size=Math.min(h*.28,w*.23),x=w*(.63-u*.91),y=h*.794
if(t<.221)herd(c,x,y,size,(.645*w-x)/size*2)
if(t>.595&&t<.925){
 const settle=ease((t-.69)/.069),pond={t,waves:[],tips:[]}
 size=Math.min(h*(.235+.082*settle),w*(.24+.106*settle));x=w*((1.23-.99*v)*(1-settle)+.448*settle);y=h*.71
 const dusk=1-ease((t-.865)/.06);c.save();c.globalAlpha=dusk;herd(c,x,y,size,(1.23*w-x)/size*2,pond)
 c.restore();let g=dusk*ease((t-.724)/.055);if(g>0){
 c.save();c.globalAlpha=g
 for(let i=0;i<h-y;i+=3){let d=4*Math.sin(i*.21+t*120)+2*Math.sin(i*.76+t*84);c.drawImage(film,0,y-i*.95-3,w,3,d,y+i,w,3)}
 let wash=c.createLinearGradient(0,y,0,h);wash.addColorStop(0,'#bd87502e');wash.addColorStop(1,'#171421b0');c.fillStyle=wash;c.fillRect(0,y,w,h-y)
 for(const tip of pond.tips)tip()
 for(const wave of pond.waves){
  c.save();c.translate(wave.x,wave.y);c.scale(1,.185)
  for(let j=0;j<3;j++){
   const r=wave.r-j*size*.033
   if(r<=0)continue
   c.globalAlpha=Math.min(1,1.45*g*wave.alpha)*(1-j*.27)
   c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.lineWidth=4;c.strokeStyle='#412715b0';c.stroke()
   c.beginPath();c.arc(0,0,r+3,.16,3.03);c.moveTo(-r,0);c.arc(0,0,r,Math.PI,6.18);c.lineWidth=3;c.strokeStyle='#ffe4aa';c.stroke()
  }
  c.restore()
 }
 c.restore()}
}
let j=Math.max(0,beats.findLastIndex(b=>t>=b[0])),[start,name,line]=beats[j],end=beats[j+1]?.[0]||1
if(idx!==j){idx=j;label.textContent='0'+(j+1)+'  /  '+name;words.className=j===2?'lion':[3,5,6].includes(j)?'mid':'';words.innerHTML=j===0?'<small class=tag>Serengeti　 /　 Tanzania</small><h1>'+line+'</h1>':j===7?'<small class=tag>Kivuli safaris</small><h2>'+line+'</h2><button id=continue onclick="dayGo(0)">↓　 Scroll for the 5-day safari</button>':'<p>'+line+'</p>';hint.textContent=j===7?'Day 01 ↓':'Scroll ↓'}
words.style.opacity=(j===2?ease((t-.252)/.012):1)*(j?ease((t-start)/.02):1)*(j===7?1:ease((end-t)/.026))
words.style.transform='translateY(-'+(47+(reduce?0:9*(t-start)/(end-start)))+'%)'
seek.value=t*6000;seek.style.setProperty('--t',t*100+'%');count.textContent=(t>=1?'01:00':'00:'+String(Math.floor(t*60)).padStart(2,'0'))+' / 01:00'
}
function controls(){watch.innerHTML='<span class=circle>'+(playing?'Ⅱ':'▶')+'</span>'+(playing?'Pause':p>=1?'Replay film':p>0?'Resume film':'Play film');watch.setAttribute('aria-label',watch.textContent);sound.classList.toggle('on',playing&&!muted);sound.style.opacity=muted?.5:1}
function pauseFilm(){playing=false;score.pause();controls()}
function book(){pauseFilm();plan.showModal()}
function sync(){scrollTo(0,p*filmLength())}
watch.onclick=()=>{if(playing)return pauseFilm();if(p>=.999)p=0;playing=true;last=performance.now();score.currentTime=p*60;score.muted=muted;score.play().catch(()=>{});controls()}
sound.onclick=()=>{if(!playing){muted=false;watch.click();return}muted=!muted;score.muted=muted;controls()}
function move(t){pauseFilm();target=p=clamp(t);dirty=true;sync();controls()}
function go(j){menu.hidden=true;move(beats[j][0]+(j?.036:0))}
seek.oninput=()=>move(seek.value/6000)
onwheel=ontouchstart=()=>{if(playing)pauseFilm()}
onscroll=()=>{if(!playing)target=Math.max(0,Math.min(1.5,scrollY/filmLength()));if(!playing&&Math.abs(target-1)<.00008)target=1}
onkeydown=e=>{if(e.key==='Escape')menu.hidden=true;if(document.querySelector('dialog[open]')||!menu.hidden||e.target===seek)return;if(e.key==='ArrowRight')idx>=7?dayGo(idx-7):go(idx+1);if(e.key==='ArrowLeft')idx>=8?dayGo(idx-9):go(Math.max(idx-1,0));if(e.code==='Space'&&e.target===document.body&&p<.999){e.preventDefault();watch.click()}}
beats.forEach(([t,n],j)=>menu.insertAdjacentHTML('beforeend','<button onclick="go('+j+')"><small>0'+(j+1)+'　</small>'+n+'</button>'))
menu.insertAdjacentHTML('beforeend','<button class=pill style="font:15px Arial;text-align:center" onclick="menu.hidden=true;route.showModal()">Explore destinations ↗</button><button class=pill style="font:15px Arial;text-align:center" onclick="dayGo(0)">5-day safari ↓</button>')
function frame(now){if(playing){target=p=score.ended?1:!score.paused?clamp(score.currentTime/60):clamp(p+Math.max(0,Math.min(1000,now-last))/60000);sync();dirty=true;if(p>=1)pauseFilm()}else if(Math.abs(target-p)>.000001){p+=reduce||Math.abs(target-p)<.00008?target-p:(target-p)*.14;dirty=true}
last=now;if(dirty){paint(p);if(!playing&&p<=1)controls();dirty=false}requestAnimationFrame(frame)}
controls();requestAnimationFrame(frame)
const map=document.querySelector('.map')
;[[10,8],[40,41],[63,80]].forEach(([x,y],i)=>{let b=document.createElement('button');map.append(b);b.style.cssText='left:'+x+'%;top:'+y+'%';b.textContent=dest.options[i].text;b.onclick=()=>{dest.selectedIndex=i;route.querySelector('h3').textContent=b.textContent;route.querySelector('p').textContent=['Explore the open plains and granite outcrops of the Serengeti.','Descend into the crater for a drive past seasonal lakes and grazing herds.','Follow the river between giant baobabs and watch for elephant families.'][i];map.querySelectorAll('button').forEach(a=>a.classList.toggle('chosen',a===b))};if(!i)b.click()})
