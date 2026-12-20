function wildlife(c,w,h,t,road){
 const {sin,cos,PI,min,max}=Math,ink='#23140e',fur='#a65b27',gold='#ffbb61',shade='#522710'
 function path(d,col){c.fillStyle=col;c.fill(new Path2D(d))}
 function line(d,col,width){c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.stroke(new Path2D(d))}
 function oval(x,y,a,b,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()}
 function box(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
 function local(x,y,k){c.save();c.translate(x,y);c.scale(k,k)}
 function lion(){
 let q=clamp((t-.208)/.155),enter=ease(q/.29),exit=ease((q-.72)/.28),lift=ease((q-.29)/.19)
 let s=min(w*(w<h?.82:.46),h*.81)/365*(.74+.38*ease(q)),x=w*((w<h?.49:.30)+.16*(1-enter)-.97*exit),y=h*(.78+.48*(1-enter)+.23*exit)
 local(x,y,s)
 path('M-320 210L-231 40 -166 -3 -85 -10 32 -4 119 -8 165 -4 205 16 291 205Z','#341b11')
 path('M-231 40L-166 -3 -85 -10 32 -4 119 -8 165 -4 205 16 54 3 -94 13Z','#8c4b22')
 path('M-93 14L55 5 6 22 -54 68Z','#452413')
 let curl=sin(q*11)*17
 line('M-123 -23Q-183 -34 -180 6T-215 '+(43+curl),shade,8)
 oval(-215,45+curl,7,13,ink)
 c.save();c.scale(1,1+.018*sin(q*22))
 path('M-148 -8 Q-174 -74 -108 -78 Q-42 -73 1 -100 Q52 -118 74 -67 L80 -14 Q12 0 -94 -3Z',fur)
 path('M-146 -11 Q-164 -70 -107 -75 Q-52 -70 14 -102 Q-65 -63 -84 -58 Q-130 -70 -146 -11',gold)
 path('M-150 -8Q-163 -59 -114 -60Q-82 -57 -81 -20L-44 -18Q-27 -18 -32 -4L-139 -3Z','#773816')
 path('M17 -51Q66 -70 90 -28L156 -23Q180 -25 175 -10L89 -6 31 -13Z','#7b3c1a')
 path('M11 -68Q43 -67 65 -25L132 -16Q158 -18 154 -4L66 -4Q25 -1 11 -68',fur)
 line('M66 -24L135 -15Q151 -16 153 -7',gold,2)
 c.restore()
 c.save();c.translate(61,-88-37*lift+sin(q*21)*1.3);c.rotate(.44*(1-lift)-.04*lift)
 path('M-27 -55Q-8 -75 32 -60L52 -42 55 21 37 60 20 48 2 91 -6 74 -33 85 -39 61 -63 71 -54 42 -76 43 -63 14 -78 19 -62 -8 -70 -11 -45 -45 -49 -52Z',ink)
 path('M-62 2Q-43 -64 -8 -63L33 -60 45 -40 14 -30 -27 28 -16 0 -49 29 -33 -10Z','#653015')
 path('M-60 -10Q-24 -76 11 -63L35 -58 21 -63 -9 -67 -35 -53Z',gold)
 path('M-8 -43Q7 -65 37 -55L56 -35 54 -26 78 -9 72 6 64 22 34 22 13 9 4 -14Z','#c77831')
 path('M7 -39Q-18 -63 -21 -41Q-21 -20 6 -21Z',fur)
 oval(-9,-39,8,9,shade)
 path('M37 -54L56 -36 54 -27 76 -9 67 -6 43 -26 26 -28Z','#e3984c');line('M32 -56L56 -36 54 -27 76 -9',shade,1.2)
 path('M28 -31L51 -33 45 -25 37 -24Z',ink)
 oval(43,-29,3,1.9,'#ffce6a')
 path('M52 -10Q68 -14 76 -7L70 6 60 20 37 17 29 4Z','#f3b769')
 path('M62 -9L79 -10 73 1 66 -2Z',ink)
 line('M70 2 Q60 13 43 5',ink,2)
 for(let i=0;i<4;i++)line('M49 '+(i*2-4)+'Q68 '+(i*3)+' 90 '+(i*5), '#ffda9677',.9)
 c.restore()
 for(let i=0;i<180;i++){let u=i*2.8-250,l=8+26*(1+sin(i*43))*(.1+Math.abs(u)/190);line('M'+u+' 52q'+(sin(t*92+i)*10)+' -18 '+(12*sin(i*19))+' '+(-l),i%3?'#48230f':'#85461d',1.7)}
 c.restore()
 }
 function animal(x,y,k,a,tall){
 local(x,y,k);oval(0,0,47,3,'#2a100965')
 let b=(tall?1:6)*sin(a*2),legs=tall?85:55
 for(let i=0;i<4;i++){
 let rear=i<2,j=a+i*PI+(rear?1.6:0),start=rear?-24:19,toe=start+sin(j)*(tall?14:31),up=max(0,cos(j))*13,mid=start+(toe-start)*.53+(rear?-6:4)
 line('M'+start+' '+(-legs+b)+' L'+mid+' '+(-legs*.43-up*.7)+' L'+toe+' '+(-2-up),i%2?shade:ink,tall?4:3)
 line('M'+start+' '+(-legs+b)+' L'+(start+(mid-start)*.55)+' '+(-legs*.7-up*.3),i%2?fur:shade,9)
 }
 c.translate(0,-legs+b)
 line('M-27 -9 Q-43 -5 '+(-38+6*sin(a))+' 23',ink,2)
 oval(0,0,33,14,fur)
 if(tall){
 path('M-30 -7L24 -22 47 -92 54 -86 34 2 Q29 13 11 11Z','#d98c3b')
 line('M23 -20L46 -91',shade,4)
 for(let i=0;i<14;i++){let v=i/14;oval(28+v*22+sin(i*17)*1.2,-14-v*72,2.9+.8*cos(i*28),1.9,shade)}
 for(let i=0;i<16;i++)oval(-25+i%6*9,-7+Math.floor(i/6)*7+sin(i)*2,3+sin(i*17)*1.12,2.85+.48*sin(i*39),shade)
 c.translate(50,-91+sin(a)*2)
 line('M-3 -2L-5 -13M3 -3L3 -14',ink,2.8)
 }else{
 path('M9 -9L36 -42 40 -34 30 3Z',fur)
 path('M-29 -1Q-8 4 25 1Q0 24 -29 -1','#ffd394')
 line('M-24 0Q0 6 18 1',ink,4)
 c.translate(39,-39)
 line('M0 0Q-24 -19 -16 -32M4 0Q-14 -21 -9 -31',ink,2)
 }
 path('M-5 -5L-16 -13Q-5 -14 1 -6L14 -1 21 5 18 10 3 6 -5 2Z','#b8652c')
 oval(4,-2,1.8,1.8,ink);oval(18,6,3,2.6,ink);c.restore()
 }
 if(t>.07&&t<.216)for(let i=0;i<6;i++){
 let q=(t-.083-i*.008)/.08
 animal(w*(q*1.45-.22),h*(.613+.023*(i%3)),min(h*.00086,w*.0013)*(1+i%3*.17),q*24+i,false)}
 if(t>.208&&t<.363)lion()
 if(t<.326||t>.61)return
 const speed=1-ease((t-.377)/.025)+ease((t-.447)/.024)
 const d=road.chase
 const [X,Y,K]=road(d)
 for(let i=0;i<3;i++){
 let [xx,yy,k]=road(19-i*1.1),q=(t-.38-i*.016)/.054,scale=k*(i===1?.017:.026)
 if(q>-.35&&q<1.35)animal(xx+(q-.5)*(w+4*k),yy,scale,q*23+i,true)
 }
 c.save();c.globalAlpha=ease((t-.326)/.026)*ease((.61-t)/.07)
 local(X,Y,K/100)
 oval(0,0,126,11,'#260e09aa')
 let bounce=sin(t*502)*speed*1.8
 for(let sign of [-1,1]){
 let xx=sign*68;box(xx-17,-54,34,54,ink)
 for(let j=0;j<5;j++)box(xx-15,-44+j*9+(road.z*37%9),30,2,'#412d23')}
 c.translate(0,bounce)
 box(-90,-126,180,101,'#232420')
 path('M-84 -121L84 -121 78 -67 -78 -67Z','#ab8959')
 for(let i of [-1,1]){let xx=i*48;oval(xx,-92,11,13,ink);oval(xx,-99,17,3,ink);oval(xx,-73,24,13,ink)}
 box(-3,-125,6,57,ink)
 line('M-82 -123L-72 -161H72L82 -123M-82 -123H82',ink,5)
 box(-93,-164,186,9,'#29201b');box(-91,-165,182,3,'#ecc17e')
 for(let s of [-1,1])box(s*96-6,-100,12,21,ink)
 box(-90,-78,180,53,'#56563b');box(-89,-78,178,4,'#c09556')
 box(-94,-31,188,10,ink)
 for(let s of [-1,1]){let x=s*76-8;box(x,-69,16,28,ink);box(x+2,-66,12,8,gold);box(x+2,-55,12,11,speed<.2?'#ff4125':'#9e3622')}
 oval(-19,-64,36,36,'#1a1311');oval(-19,-64,20,20,'#6e5a43');oval(-19,-64,11,11,ink)
 box(26,-53,35,12,'#ecc183');c.font='bold 8px sans-serif';c.fillStyle=ink;c.fillText('KIVULI',29,-44)
 c.restore()
 for(let i=0;i<54;i++){
 let f=(road.z*.3+i*.618)%1;c.fillStyle='rgba(249,194,119,'+(speed*(1-f)*.11)+')';c.beginPath();c.arc(X+K*(i%2?1:-1)*(.65+f*(1+sin(i)*.8)),Y-K*f*.43*cos(i),K*(.08+f*.35),0,PI*2);c.fill()}
 c.restore()
}
