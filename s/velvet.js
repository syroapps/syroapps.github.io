// «Бархатная» прокрутка на компьютере: одно движение колеса — один экран, с мягким разгоном и долгим торможением.
// Внизу, где экран длиннее окна («Почему SYRO», вопросы), страница просто плавно едет за колесом.
window.Velvet=function(R){
 const root=document.documentElement,mouse=matchMedia('(any-pointer:fine)'),wide=matchMedia('(min-width:900px)'),stops=$$('.s',R);
 const top=e=>Math.round(e.getBoundingClientRect().top+scrollY),max=()=>root.scrollHeight-innerHeight;
 const ease=t=>1-Math.pow(1-Math.pow(t,1.9),3);
 let raf=0,free=0,pos=0,tgt=0,from=0,len=0,t0=0,seen=0,big=0,acc=0,home=0,done=false;
 const mark=()=>{const i=stops.findIndex(s=>Math.abs(top(s)-scrollY)<3);home=i<0?null:i};
 const live=()=>wide.matches&&mouse.matches&&!calm();
 // без мышки или в режиме без движения работает обычная остановка на экранах
 const mode=()=>root.classList.toggle('snap',wide.matches&&!live());
 const stop=()=>{cancelAnimationFrame(raf);raf=0;free=0};
 const put=y=>scrollTo({top:y,behavior:'instant'});
 function glide(y){y=Math.max(0,Math.min(max(),y));if(!live()){stop();return scrollTo({top:y,behavior:calm()?'instant':'smooth'})}
  stop();from=scrollY;tgt=y;const n=Math.abs(y-from)/innerHeight;if(n<.002)return;len=Math.min(1950,n<1?595+n*612:1207+(n-1)*170);t0=performance.now();
  const f=now=>{const t=Math.min(1,Math.max(0,now-t0)/len);put(from+(tgt-from)*ease(t));raf=t<1?requestAnimationFrame(f):0;if(!raf)mark()};raf=requestAnimationFrame(f)}
 function drift(d,lo){if(!free){stop();free=1;pos=tgt=scrollY;let last=performance.now();const f=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;pos+=(tgt-pos)*(1-Math.exp(-dt*5.5));if(Math.abs(tgt-pos)<.4){put(tgt);raf=free=0;return}put(pos);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  tgt=Math.max(lo,Math.min(max(),tgt+d))}
 function step(dir,d){const y=raf&&!free?tgt:scrollY,T=stops.map(top),end=T[T.length-1];
  if(y>=end-2&&(dir>0||y>end+2))return drift(d,end);
  const n=dir>0?T.find(t=>t>y+2):T.filter(t=>t<y-2).pop();if(n!==undefined)glide(n)}
 addEventListener('wheel',e=>{if(!live()||e.ctrlKey||$('dialog[open]')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();
  const d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1),a=Math.abs(d),gap=e.timeStamp-seen,fresh=gap>140||a>big*1.7+4||(a>=80&&a>=big);seen=e.timeStamp;big=a;if(!a)return;
  const end=top(stops[stops.length-1]);
  if(free||(!raf&&scrollY>=end-2&&(d>0||scrollY>end+2))){acc=0;return drift(d,end)}
  // пока экран едет, хвост от тачпада не считается; новое движение колеса подхватывается ближе к концу
  if(raf&&performance.now()-t0<len*.52){acc=0;return}
  if(fresh)done=false;if(done)return;
  if(gap>200)acc=0;acc+=d;if(!fresh&&Math.abs(acc)<30)return;if(Math.abs(acc)<8)return;acc=0;done=true;step(Math.sign(d),d)},{passive:false});
 addEventListener('keydown',e=>{if(!live()||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||$('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key,s=k===' '&&!/BUTTON|A|SUMMARY/.test(e.target.tagName);
  const d=k==='ArrowDown'?120:k==='ArrowUp'?-120:k==='PageDown'||s&&!e.shiftKey?innerHeight*.85:k==='PageUp'||s&&e.shiftKey?-innerHeight*.85:0;
  if(d){e.preventDefault();if(raf&&!free&&performance.now()-t0<len*.52)return;step(Math.sign(d),d)}else if(k==='Home'){e.preventDefault();glide(0)}else if(k==='End'){e.preventDefault();glide(max())}});
 addEventListener('touchstart',stop,{passive:true});addEventListener('mousedown',e=>{if(e.clientX>=root.clientWidth)stop()});
 // изменили размер окна — остаёмся на том же экране
 addEventListener('scroll',()=>raf||mark(),{passive:true});
 addEventListener('resize',()=>{mode();if(live()&&home!==null&&!free){stop();put(top(stops[home]))}});
 mouse.addEventListener('change',mode);new MutationObserver(()=>{if(root.classList.contains('snap')!==(wide.matches&&!live()))mode()}).observe(root,{attributes:true,attributeFilter:['class']});
 mode();return{glide:e=>glide(top(e)),jump:e=>{stop();put(top(e))}}};
