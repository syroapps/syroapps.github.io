// Два последних раздела: «Почему SYRO» (четыре обещания, которые можно потрогать)
// и «Перед установкой» (вопросы управляют живой сценой, как пункты у программ).
let UID=0;
const seen=(e,f,o=.5)=>new IntersectionObserver(([x])=>f(x.isIntersecting),{root:document,threshold:o}).observe(e);

/* ================= Почему SYRO ================= */
const WHY={
 // реклама лопается под курсором и не возвращается, пока вы не позовёте её снова
 ad(s){
  const A=[['#ffd43b','#111','СКИДКА 90%','только сегодня'],['#e5484d','#fff','Вы выиграли!','Забрать приз'],['#f4f4f6','#111','Попробуйте ещё','ещё одну программу'],['#3e7bfa','#fff','Подпишитесь','на рассылку писем'],['#30a46c','#fff','Оцените нас','★★★★★'],['#ff8b3e','#111','Купите Премиум','осталось 5 минут']],
   XY=[[0,10,-5],[30,0,3],[58,15,5],[3,54,4],[32,45,-4],[59,60,-3]];
  s.innerHTML=`<div class="ok2"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" pathLength="1"/><path d="m18 31 8.500 8.500L43 22" pathLength="1"/></svg></div>`+A.map((a,i)=>`<button type="button" class="adv" tabindex="-1" aria-hidden="true" style="left:${XY[i][0]}%;top:${XY[i][1]}%;--r:${XY[i][2]}deg;--c:${a[0]};--t:${a[1]};--d:${i*70}ms"><i>×</i><b>${a[2]}</b><span>${a[3]}</span></button>`).join('');
  const ads=$$('.adv',s),cur=cursor(s),run=runner();let left=6,clean=0;
  const pop=b=>{if(b.classList.contains('gone'))return;b.classList.add('gone');left--;if(!calm()){const x=b.offsetLeft+b.offsetWidth/2,y=b.offsetTop+b.offsetHeight/2;for(let i=0;i<9;i++){const p=document.createElement('u');p.style.cssText=`left:${x}px;top:${y}px;background:${b.style.getPropertyValue('--c')}`;s.append(p);const a=i/9*6.283+Math.random(),r=46+Math.random()*50;anim(p,[{transform:`translate(-50%,-50%) translate(${Math.cos(a)*18}px,${Math.sin(a)*12}px) rotate(0)`,opacity:1},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*r}px,${Math.sin(a)*r*.7+26}px) rotate(${200*Math.random()}deg) scale(.4)`,opacity:0}],{duration:520}).onfinish=()=>p.remove()}}
   if(!left){clean=Date.now();s.classList.add('clean')}};
  const back=()=>{left=6;s.classList.remove('clean');ads.forEach(b=>b.classList.remove('gone'))};
  ads.forEach(b=>{b.onpointerenter=e=>{if(e.pointerType==='touch')return;run.stop();cur.hide();pop(b)};b.onclick=()=>{run.stop();cur.hide();pop(b)}});
  const host=s.parentNode;host.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&!left&&Date.now()-clean>900)back()});host.addEventListener('click',()=>{if(!left&&Date.now()-clean>500)back()});
  return{show(){run.go(async w=>{await w(900);cur.jump([.95,.95]);for(const b of ads){if(b.classList.contains('gone'))continue;cur.to($('i',b));await w(430);cur.tap();pop(b);await w(110)}cur.hide()})}}},
 // глаза следят за курсором, но над этой карточкой закрываются
 eye(s){
  const E=[[4,34,34],[36,4,46],[70,44,28],[34,62,24],[84,14,15]];
  s.innerHTML=E.map((e,i)=>`<svg class="ey" viewBox="0 0 100 64" style="left:${e[0]}%;top:${e[1]}%;width:${e[2]}%;--d:${i*70}ms" aria-hidden="true"><clipPath id="ey${UID++}"><path d="M3 32Q50-14 97 32 50 78 3 32Z"/></clipPath><g class="op"><path d="M3 32Q50-14 97 32 50 78 3 32Z" fill="#F4F4F6"/><g clip-path="url(#ey${UID-1})"><g class="ir"><circle cx="50" cy="32" r="18" fill="#17171c"/><circle cx="50" cy="32" r="8" fill="#000"/><circle cx="56" cy="25" r="4.500" fill="#fff"/></g></g></g><path class="cl" d="M3 30Q50 60 97 30M14 38 8 46M31 44.500 27 54M50 47V57M69 44.500 73 54M86 38 92 46"/></svg>`).join('');
  const ey=$$('.ey',s),ir=$$('.ir',s),host=s.parentNode;let on=false,shut=false,raf=0,m=null,t;
  const look=()=>{raf=0;const q=ey.map(e=>e.getBoundingClientRect());ir.forEach((g,i)=>{const r=q[i],dx=m[0]-r.left-r.width/2,dy=m[1]-r.top-r.height/2,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/160);g.style.transform=`translate(${dx/l*15*k}px,${dy/l*8*k}px)`})};
  const at=(x,y)=>{m=[x,y];if(on&&!raf)raf=requestAnimationFrame(look)},close=v=>{shut=v;host.classList.toggle('shut2',v)};
  addEventListener('pointermove',e=>{if(e.pointerType!=='touch')at(e.clientX,e.clientY)},{passive:true});
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(t);close(true)});host.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;t=setTimeout(()=>close(false),350)});
  host.addEventListener('click',()=>{if(matchMedia('(hover:none)').matches)close(!shut)});
  setInterval(()=>{if(!on||shut||calm()||matchMedia('(hover:hover)').matches&&m)return;const r=s.getBoundingClientRect();at(r.left+Math.random()*r.width,r.top+(Math.random()*1.600-.3)*r.height)},1300);
  return{show(){on=true;if(!m||matchMedia('(hover:none)').matches)setTimeout(()=>host.matches(':hover')||close(true),2200)},hide(){on=false}}},
 // из кучи кнопок остаётся одна
 one(s){
  const G=['M5 12h14M12 5v14','M6 6l12 12M18 6 6 18','M4 7h16M4 12h16M4 17h10','M12 4a8 8 0 1 0 8 8','M5 19 19 5M9 5h10v10','M4 6h16v12H4zM4 7l8 6 8-6','M12 3v12m0 0-5-5m5 5 5-5M5 20h14','M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z','M4 18 9 9l4 6 3-4 4 7z','M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2M12 19v2M3 12h2M19 12h2','M7 4h10v16l-5-4-5 4z','M4 12h3l3-7 4 14 3-7h3'];
  s.innerHTML=Array.from({length:28},(_,i)=>{const x=i%7,y=Math.floor(i/7),a=(x-3)*1.25,b=(y-1.500)*1.500;return`<span class="tl3" style="--x:${a*60}%;--y:${b*70}%;--g:${(Math.random()*40-20).toFixed(0)}deg;--d:${Math.round(Math.hypot(a,b)*22)}ms"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${G[(x*7+y*4)%12]}"/></svg></span>`}).join('')+'<div class="on2"><span class="pl"></span><b></b><small></small></div>';
  const host=s.parentNode,o=$('.on2',s);let k=0,t;
  const set=()=>{const q=KEYS[k%5];$('.pl',o).innerHTML=sign(q);$('b',o).textContent=P[q].n;$('small',o).textContent=P[q].d};
  const one=v=>{host.classList.toggle('one',v);if(!v)setTimeout(()=>{k++;set()},260)};set();
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(t);if(!host.classList.contains('one'))one(true)});host.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;t=setTimeout(()=>one(false),500)});
  host.addEventListener('click',()=>{clearTimeout(t);if(!host.classList.contains('one'))return one(true);k++;set();anim(o,[{transform:'scale(.8)',opacity:.2},{transform:'none',opacity:1}],{duration:260})});
  return{show(){setTimeout(()=>one(true),1000)}}},
 // табло перелистывается на русский
 ru(s){
  const EN=['SETTINGS ','SAVE     ','SUPPORT  '],RU=['НАСТРОЙКИ','СОХРАНИТЬ','ПОДДЕРЖКА'],AB='ABCDEFGHIKLMNOPRSTUVWXYZ';
  s.innerHTML=`<div class="fb3">${EN.map(r=>`<div>${[...r].map(c=>`<span class="fc"><b>${c}</b></span>`).join('')}</div>`).join('')}</div>`;
  const cs=$$('.fc',s),host=s.parentNode;let ok=false,run=0;
  const put=(c,l)=>{const b=$('b',c);if(b.textContent===l)return;b.textContent=l;anim(b,[{transform:'rotateX(-88deg)',filter:'brightness(.5)'},{transform:'none',filter:'none'}],{duration:110,easing:'ease-out'})};
  const nap=ms=>new Promise(r=>setTimeout(r,calm()?0:ms));
  async function flip(i,to,n=3){const c=cs[i],id=c.id2=(c.id2||0)+1;for(let j=0;j<n&&!calm();j++){put(c,AB[Math.random()*24|0]);await nap(75);if(c.id2!==id)return}put(c,to)}
  const ch=(S,i)=>S[i/9|0][i%9];
  const all=S=>{const me=++run;cs.forEach((_,i)=>setTimeout(()=>me===run&&flip(i,ch(S,i),4),calm()?0:(i%9)*55+(i/9|0)*130));ok=S===RU};
  cs.forEach((c,i)=>c.onpointerenter=async e=>{if(!ok||e.pointerType==='touch')return;await flip(i,ch(EN,i),1);const id=c.id2;await nap(420);if(c.id2===id)flip(i,ch(RU,i),2)});
  host.addEventListener('click',()=>{all(EN);setTimeout(()=>all(RU),1300)});
  return{show(){setTimeout(()=>all(RU),1100)}}}};

/* ================= Перед установкой ================= */
const seg=(a,on=0)=>`<div class="sg2" role="group">${a.map((x,i)=>`<button type="button" aria-pressed="${i===on}">${x}</button>`).join('')}<i style="transform:translateX(${on*100}%)"></i></div>`;
const segGo=(s,i)=>{$$('button',s).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('i',s).style.transform=`translateX(${i*100}%)`};
const ASK=[
 // предупреждение Windows: можно пройти его самому
 m=>{m.innerHTML=`<div class="wall"></div>${task(`<span class="ap">${sign('halo')}</span>`)}<div class="ss"><button type="button" class="xx" tabindex="-1" aria-hidden="true">${ico('<path d="M6 6l12 12M18 6 6 18"/>')}</button><h4>Система Windows защитила ваш компьютер</h4><p>Фильтр SmartScreen в Microsoft Defender предотвратил запуск неопознанного приложения, которое может подвергнуть компьютер риску.</p><button type="button" class="more2">Подробнее</button><dl><dt>Приложение:</dt><dd>SYRO-Halo-Setup.exe</dd><dt>Издатель:</dt><dd>Неизвестный издатель</dd></dl><div><button type="button" class="go2">Выполнить в любом случае</button><button type="button" class="no2">Не выполнять</button></div></div>
   <div class="fin2"><span class="pl">${sign('halo')}</span><b>Дальше — обычная установка</b><button type="button">Показать ещё раз</button></div>`;
  const d=$('.ss',m),st=n=>{m.dataset.st=n},cur=cursor(m);st(0);
  return{cur,async run(w){st(0);await w(900);cur.jump([.75,.85]);cur.to($('.more2',m));await w(620);cur.tap();await w(150);st(1);await w(800);cur.to($('.go2',m));await w(620);cur.tap();await w(180);st(2);cur.hide()},bind(u){$('.more2',m).onclick=()=>{u();st(1)};$('.go2',m).onclick=()=>{u();st(2)};$('.no2',m).onclick=()=>{u();anim(d,[{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'none'}],{duration:260})};$('.fin2 button',m).onclick=()=>{u();st(0)}}}},
 // цены перекатываются
 m=>{const dig=n=>String(n).padStart(3,' ');m.classList.add('flat');m.innerHTML=`${seg(['Бесплатно','Pro'])}<ul class="prc">${KEYS.map((k,i)=>`<li style="--i:${i}"><span class="pl">${sign(k)}</span><b>${P[k].n}</b><span class="od">${[0,1,2].map(()=>`<span><i>${[' ',0,1,2,3,4,5,6,7,8,9].map(x=>`<u>${x}</u>`).join('')}</i></span>`).join('')}<em>₽</em></span></li>`).join('')}</ul><p class="pnt"><span class="roll wrapok"></span></p>`;
  const s=$('.sg2',m),rl=$('.roll',m),cur=cursor(m);const set=i=>{segGo(s,i);$$('.prc li',m).forEach((l,j)=>$$('.od i',l).forEach((c,q)=>{const x=dig(i?T[KEYS[j]].pr:0)[q];c.style.transitionDelay=(calm()?0:j*50+q*40)+'ms';c.style.transform=`translateY(${-(x===' '?0:+x+1)*100/11}%)`}));roll(rl,i?'Один раз, навсегда':'Навсегда, без ограничений по времени')};set(0);
  return{cur,async run(w){set(0);await w(1500);const b=$$('button',s);cur.jump([.7,.6]);cur.to(b[1]);await w(600);cur.tap();set(1);await w(2300);cur.to(b[0]);await w(600);cur.tap();set(0);await w(300);cur.hide()},bind(u){$$('button',s).forEach((b,i)=>b.onclick=()=>{u();set(i)})}}},
 // одна и та же программа в Windows 10 и 11
 m=>{m.innerHTML=`<div class="wall"></div><div class="wall w10"></div><div class="osw"><div class="vt"><span>${novaIco}<b>SYRO</b> NOVA</span>${CTL}</div><img src="/s/img/p1.webp" alt="" loading="lazy"></div>${task(novaIco)}${seg(['Windows 10','Windows 11'],1)}`;
  const s=$('.sg2',m),cur=cursor(m),set=i=>{segGo(s,i);m.classList.toggle('os10',!i)};set(1);
  return{cur,async run(w){set(1);await w(1200);const b=$$('button',s);cur.jump([.6,.6]);cur.to(b[0]);await w(600);cur.tap();set(0);await w(2000);cur.to(b[1]);await w(560);cur.tap();set(1);await w(300);cur.hide()},bind(u){$$('button',s).forEach((b,i)=>b.onclick=()=>{u();set(i)})}}},
 // удаление через «Параметры»
 m=>{m.innerHTML=`<div class="wall"></div><div class="stg"><div class="tb"><span class="s1">${ico('<path d="M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>')}Параметры</span>${CTL}</div><h5>Приложения ${ico('<path d="m10 7 5 5-5 5"/>')} Установленные</h5><ul></ul><p class="cnt2"></p></div>${task(`<span class="ap">${sign('halo')}</span>`)}`;
  const ul=$('ul',m),cn=$('.cnt2',m),cur=cursor(m);let U=()=>{};const num=()=>{const n=$$('li:not(.out)',ul).length;cn.textContent=n?'Программ: '+n:'Пусто'};
  const open=l=>$$('li',ul).forEach(x=>x.classList.toggle('opn',x===l&&!l.classList.contains('opn')));
  const del=l=>{l.classList.remove('opn');l.classList.add('out');num()};
  const fill=()=>{ul.replaceChildren(...['aurora','halo','nova','vega'].map(k=>{const l=document.createElement('li');l.innerHTML=`<span class="pl">${sign(k)}</span><span><b>SYRO ${P[k].n}</b><small>SYRO</small></span><button type="button" class="dt3" aria-label="Действия">${ico('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')}</button><div class="pmn"><button type="button">Удалить</button></div>`;$('.dt3',l).onclick=()=>{U();open(l)};$('.pmn button',l).onclick=()=>{U();del(l);if(!$$('li:not(.out)',ul).length)setTimeout(fill,900)};return l}));num()};fill();
  return{cur,async run(w){fill();await w(900);const l=ul.children[1];cur.jump([.5,.9]);cur.to($('.dt3',l));await w(620);cur.tap();open(l);await w(500);cur.to($('.pmn button',l));await w(520);cur.tap();await w(150);del(l);await w(300);cur.hide()},bind(u){U=u}}},
 // один ключ — три компьютера
 m=>{const PC=['Дом','Работа','Ноутбук','Новый'];m.classList.add('flat');m.innerHTML=`<div class="kc"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="4.200"/><path d="M12.200 12H21v3.500M17 12v3"/></svg><b>SYRO-••••-••••</b><span class="roll wrapok"></span></div><svg class="wr" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">${[50,150,250,350].map(x=>`<path pathLength="1" d="M200 0C200 60 ${x} 40 ${x} 100"/>`).join('')}</svg><div class="pcs">${PC.map(n=>`<button type="button" class="pc4"><svg viewBox="0 0 48 40" aria-hidden="true"><rect x="3" y="3" width="42" height="27" rx="3.500"/><path d="M17 37h14M24 30v7"/><path class="ck2" d="m17 17 5 5 9-10"/></svg><b>${n}</b><span></span></button>`).join('')}</div>`;
  const b=$$('.pc4',m),wr=$$('.wr path',m),rl=$('.kc .roll',m),cur=cursor(m);let on=[1,1,1,0];
  const draw=()=>{b.forEach((x,i)=>{x.classList.toggle('on',!!on[i]);x.setAttribute('aria-pressed',!!on[i]);$('span',x).textContent=on[i]?'Отвязать':'Подключить';wr[i].classList.toggle('on',!!on[i])});roll(rl,`${on.filter(Boolean).length} из 3 компьютеров`)};
  const hit=i=>{if(!on[i]&&on.filter(Boolean).length>2){roll(rl,'Сначала отвяжите один');anim(b[i],[{transform:'none'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:260});return}on[i]=on[i]?0:1;draw()};draw();
  return{cur,async run(w){on=[1,1,1,0];draw();await w(1100);cur.jump([.7,.95]);cur.to($('span',b[1]));await w(620);cur.tap();hit(1);await w(900);cur.to($('span',b[3]));await w(620);cur.tap();hit(3);await w(500);cur.hide()},bind(u){b.forEach((x,i)=>x.onclick=()=>{u();hit(i)})}}},
 // письмо
 m=>{const TX=['Здравствуйте! При запуске Halo пишет ошибку. Вот снимок экрана…','А можно сделать, чтобы Pulsar показывал дни рождения?','Есть идея для новой программы: пусть она…'];m.classList.add('flat');m.innerHTML=`<div class="ml"><p class="to2"><span>Кому</span><b>hello@syroapps.com</b></p><p class="bd2"><span></span><i></i></p><div><a class="wr2" href="mailto:hello@syroapps.com">Написать письмо</a><button type="button" class="cp2"><span class="roll">Скопировать адрес</span></button></div></div>`;
  const t=$('.bd2 span',m),rl=$('.cp2 .roll',m);roll(rl,'Скопировать адрес');t.textContent=TX[0];
  return{async run(w){for(const x of TX){t.textContent='';await w(350);for(let i=1;i<=x.length;i++){t.textContent=x.slice(0,i);await w(26)}await w(1500);if(x!==TX[2])while(t.textContent){t.textContent=t.textContent.slice(0,-2);await w(9)}}},bind(u){$('.cp2',m).onclick=async()=>{u();try{await navigator.clipboard.writeText('hello@syroapps.com')}catch{const r=document.createRange();r.selectNodeContents($('.to2 b',m));getSelection().removeAllRanges();getSelection().addRange(r);try{document.execCommand('copy')}catch{}}roll(rl,'Адрес скопирован');setTimeout(()=>roll(rl,'Скопировать адрес'),1800)}}}}];

window.EndPart=function(R,inline){
 $$('.wc',R).forEach(c=>{const a=WHY[c.dataset.w]($('.ws',c));let once=0;seen(c,v=>{if(v){if(once&&!a.hide)return;once?(a.show&&c.dataset.w==='eye'&&a.show()):a.show();once=1}else a.hide&&a.hide()},.55);
  c.addEventListener('pointermove',e=>{const q=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-q.left+'px');c.style.setProperty('--my',e.clientY-q.top+'px')})});
 const q=$$('.fq',R),st=$('.fst',R),S=[],run=runner();let at=-1,vis=false;
 const make=i=>{if(S[i])return S[i];const h=inline?document.createElement('div'):st;if(inline){h.className='fsi dm';$('.fa>div',q[i]).append(h)}const V=room(h,'qz',false,b=>b===780?.8:.78),m=document.createElement('div');m.className='mon q'+i;V.r.append(m);V.fit();const a=ASK[i](m);a.bind(()=>{run.stop();a.cur&&a.cur.hide()});return S[i]={a,r:V.r}};
 function open(i,play=true){run.stop();S.forEach(s=>s&&s.a.cur&&s.a.cur.hide());const same=i===at;at=same&&inline?-1:i;q.forEach((e,j)=>{e.classList.toggle('opn2',j===at);$('button',e).setAttribute('aria-expanded',j===at)});if(at<0)return;const s=make(at);S.forEach(x=>x&&x.r.classList.toggle('vis',x===s));if(play)run.go(async w=>{await w(inline?320:120);await s.a.run(w)})}
 q.forEach((e,i)=>$('button',e).onclick=()=>open(i));
 if(!inline){open(0,false);seen(st,v=>{if(v&&!vis)open(at);vis=v;if(!v)run.stop()},.5)}
};
