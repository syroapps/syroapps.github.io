// Орбита на первом экране: пять программ летят вокруг знака SYRO.
// Размер считается от знака, слогана и карточек, поэтому орбита всегда целиком на экране.
window.Orbit=function(hero,five){
 const TAU=Math.PI*2,N=KEYS.length,CRUISE=-TAU/38,TILT=-4.5*Math.PI/180,PR=23;
 const logo=$('.big',hero),slog=$('.slog',hero),cards=$$('a',five);
 const box=document.createElement('div');box.className='sky';box.setAttribute('aria-hidden','true');
 const cv=document.createElement('canvas'),c=cv.getContext('2d');box.append(cv);
 const pl=KEYS.map(k=>{const a=document.createElement('a');a.href='#'+k;a.dataset.go=k;a.tabIndex=-1;a.draggable=false;a.className='pl pn';a.innerHTML=sign(k);box.append(a);return{a,s:1,svg:a.firstElementChild}});
 hero.prepend(box);
 // пыль двумя поясами, внутренний летит быстрее
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const dust=Array.from({length:460},(_,i)=>{const inn=i%5<3;return{t:rnd()*TAU,r:inn?.9+.055*rnd():1.03+.04*rnd(),k:inn?1.35+.2*rnd():.72+.12*rnd(),z:.7+rnd()*1.1,o:.25+.75*rnd()*rnd()}});
 let W=0,H=0,cx=0,cy=0,a=1,b=1,rmax=1.07,phi=1.9+TAU,v=-6,act=-1,drag=null,mx=-999,my=-999,px=0,py=0,rot=TILT,born=0,on=false,raf=0,last=0;
 function fit(){
  const dpr=Math.min(devicePixelRatio||1,2),lh=logo.offsetHeight,lt=logo.offsetTop,q=document.createRange();q.selectNodeContents(slog);
  W=hero.clientWidth;const half=q.getBoundingClientRect().width/2+10,sb=slog.offsetTop+slog.offsetHeight;
  cx=W/2;a=Math.min(W/2-48,five.offsetWidth/2+6);rmax=Math.min(1.07,(W/2-6)/a);
  // дальняя дуга проходит за буквами, ближняя — под слоганом, не задевая его
  const yb=lt+lh*.41,need=sb-slog.offsetHeight*.12+9+PR,s=Math.sqrt(1-Math.min(.9,(half/a)**2));
  b=(need-yb+half*Math.tan(-TILT))/(1+s);cy=yb+b;
  const low=cy+Math.hypot(a*Math.sin(TILT),b*Math.cos(TILT))+PR+16;
  slog.style.marginBottom=Math.round(low-sb)+'px';
  H=Math.ceil(low+6);box.style.height=H+'px';cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';c.setTransform(dpr,0,0,dpr,0,0);draw(0)}
 const at=(t,r=1)=>{const x=a*r*Math.cos(t),y=b*r*Math.sin(t),k=Math.cos(rot),s=Math.sin(rot);return[cx+px+x*k-y*s,cy+x*s+y*k]};
 const near=(x,y)=>{const k=Math.max(0,1-Math.hypot(x-mx,y-my)/130);return k*k};
 function draw(dt){
  c.clearRect(0,0,W,H);c.lineCap='round';c.strokeStyle=c.fillStyle='#F4F4F6';
  const g=calm()?1:Math.min(1,born/.8);
  for(const d of dust){const t=d.t+phi*d.k,z=(Math.sin(t)+1)/2;let[x,y]=at(t,Math.min(d.r,rmax));const n=near(x,y);
   if(n){const l=Math.hypot(x-mx,y-my)||1;x+=(x-mx)/l*n*26;y+=(y-my)/l*n*26}
   c.globalAlpha=g*Math.min(1,d.o*(.16+.5*z)+n*.5);const s=d.z*(.7+.6*z);c.fillRect(x-s/2,y-s/2,s,s)}
  // сама линия: дальняя дуга тусклее, ближняя ярче, у курсора светится
  c.lineCap='butt';const line=(col,w,al)=>{c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=al;c.beginPath();c.ellipse(cx+px,cy,a,b,rot,0,TAU);c.stroke()};
  const k1=Math.sin(rot)*b,k2=Math.cos(rot)*b,lg=c.createLinearGradient(cx+k1,cy-k2,cx-k1,cy+k2);lg.addColorStop(0,'#F4F4F622');lg.addColorStop(.5,'#F4F4F63d');lg.addColorStop(1,'#F4F4F680');line(lg,1.4,g);
  if(mx>=0){const rg=c.createRadialGradient(mx,my,0,mx,my,170);rg.addColorStop(0,'#F4F4F6b0');rg.addColorStop(1,'#F4F4F600');line(rg,2,g)}
  c.strokeStyle='#F4F4F6';
  const len=calm()?0:Math.min(1.2,.62*Math.abs(v/CRUISE)),dir=v<0?1:-1;
  pl.forEach((o,i)=>{const t=phi-i*TAU/N,z=(Math.sin(t)+1)/2;
   if(len>.02){let q=at(t);const K=26;for(let j=1;j<=K;j++){const w=at(t+dir*len*j/K),f=1-j/K;c.globalAlpha=g*f*f*(.35+.65*z);c.lineWidth=(1+2.2*z)*(.35+.65*f);c.beginPath();c.moveTo(...q);c.lineTo(...w);c.stroke();q=w}}
   o.s+=((i===act?1.22:1)-o.s)*(dt?1-Math.exp(-dt*14):1);
   const[x,y]=at(t);o.a.style.transform=`translate(${x-PR}px,${y-PR}px) scale(${(.6+.4*z)*o.s*(.4+.6*g)})`;o.a.style.zIndex=Math.round(z*10);o.a.style.opacity=g;o.svg.style.opacity=i===act?1:.45+.55*z;o.a.style.filter=i===act&&z<.6?`brightness(${.55+.75*z})`:''});
  c.globalAlpha=1}
 function step(now){raf=0;const dt=Math.min(.04,(now-last)/1000);last=now;born+=dt;
  if(drag){v+=(drag.v-v)*(1-Math.exp(-dt*20));drag.v*=Math.exp(-dt*8)}
  else{v+=(CRUISE-v)*(1-Math.exp(-dt/.85));phi+=v*dt}
  // орбита чуть наклоняется вслед за курсором
  const e=1-Math.exp(-dt*4),nx=mx<0?0:(mx/W-.5)*2,ny=mx<0?0:(my/H-.5)*2;rot+=(TILT+ny*nx*.012-rot)*e;px+=(nx*7-px)*e;
  draw(dt);go()}
 function go(){if(on&&!raf&&!calm())raf=requestAnimationFrame(step)}
 function wake(){if(calm()){cancelAnimationFrame(raf);raf=0;draw(0)}else{last=performance.now();go()}}
 function light(i){act=i;pl.forEach((o,j)=>o.a.classList.toggle('on',i===j));cards.forEach((k,j)=>k.classList.toggle('hot',i===j));if(calm())draw(0)}
 // навели на карточку или на значок — загораются оба, а орбита летит дальше с той же скоростью
 cards.forEach((k,i)=>{k.addEventListener('pointerenter',()=>light(i));k.addEventListener('pointerleave',()=>light(-1));k.addEventListener('focus',()=>k.matches(':focus-visible')&&light(i));k.addEventListener('blur',()=>light(-1))});
 pl.forEach((o,i)=>{o.a.addEventListener('pointerenter',()=>drag||light(i));o.a.addEventListener('pointerleave',()=>light(-1))});
 // орбиту можно взять мышкой и раскрутить
 const grip=()=>{const x=mx-cx,y=my-cy,k=Math.cos(rot),s=Math.sin(rot);return Math.abs(Math.hypot((x*k+y*s)/a,(y*k-x*s)/b)-1)<.17};
 const turn=()=>Math.atan2((my-cy)/b,(mx-cx)/a);
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const q=hero.getBoundingClientRect();mx=e.clientX-q.left;my=e.clientY-q.top;
  if(drag){const t=turn();let d=t-drag.t;d-=Math.round(d/TAU)*TAU;const ms=Math.max(4,e.timeStamp-drag.at);phi+=d;drag.v=Math.max(-9,Math.min(9,d/ms*1000));drag.t=t;drag.at=e.timeStamp;drag.far+=Math.abs(d)*a;if(calm())draw(0)}
  else hero.classList.toggle('grip',!e.target.closest('a')&&grip())});
 hero.addEventListener('pointerleave',()=>{if(!drag)mx=my=-999});
 hero.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||e.target.closest('.five')||!grip())return;e.preventDefault();light(-1);drag={t:turn(),at:e.timeStamp,v:0,far:0};hero.classList.add('held')});
 const drop=()=>{if(!drag)return;v=drag.v;const far=drag.far;drag=null;hero.classList.remove('held');if(far>6){const no=e=>{e.preventDefault();e.stopPropagation()};addEventListener('click',no,{capture:true,once:true});setTimeout(()=>removeEventListener('click',no,true),60)}};
 addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 const ro=new ResizeObserver(fit);ro.observe(hero);ro.observe(logo);ro.observe(slog);document.fonts&&document.fonts.ready.then(fit);
 new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()},{root:document}).observe(box);
 new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
};
