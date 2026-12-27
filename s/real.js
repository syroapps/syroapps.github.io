// Nova и Vega «как в жизни»: рабочий стол, папка, настоящие окна программ, телефон и настоящие фото.
// Окна повторяют настоящие: Nova — apps/nova/web/index.html, Vega — снимки окна и apps/vega/web/phone.html.
const RP=[['IMG_3120','18:42','1,9 МБ'],['IMG_3121','12:16','3,4 МБ'],['IMG_3122','15:03','2,6 МБ'],['IMG_3123','11:28','2,2 МБ'],['IMG_3124','19:57','1,4 МБ'],['IMG_3125','09:41','3,1 МБ']];
const src=(i,s='')=>`/s/img/p${i+1}${s}.webp`;
const ico=(d,x='')=>`<svg class="io" viewBox="0 0 24 24" aria-hidden="true" ${x}>${d}</svg>`;
const FOLD=`<img class="fo" alt="" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 80%22%3E%3Cdefs%3E%3ClinearGradient id=%22fa%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop stop-color=%22%23ffe08a%22/%3E%3Cstop offset=%221%22 stop-color=%22%23f6b73c%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M4 14a7 7 0 0 1 7-7h22c3 0 5 1 7 3l6 6h39a7 7 0 0 1 7 7v10H4z%22 fill=%22%23d9932a%22/%3E%3Cpath d=%22M12 20h72v20H12z%22 fill=%22%23fff8e6%22/%3E%3Cpath d=%22M4 31a6 6 0 0 1 6-6h76a6 6 0 0 1 6 6v36a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7z%22 fill=%22url(%23fa)%22/%3E%3Cpath d=%22M4 31a6 6 0 0 1 6-6h76a6 6 0 0 1 6 6v1.500a6 6 0 0 0-6-6H10a6 6 0 0 0-6 6z%22 fill=%22%23fff3c4%22/%3E%3C/svg%3E">`;
const CTL='<span class="ctl"><i>'+ico('<path d="M6 12h12"/>')+'</i><i>'+ico('<rect x="7" y="7" width="10" height="10" rx="1.500"/>')+'</i><i class="x">'+ico('<path d="M7 7l10 10M17 7 7 17"/>')+'</i></span>';
const vegaIco=`<span class="ap">${sign('vega')}</span>`,novaIco='<img class="ap" src="/s/img/nova-ico.webp" alt="">';
const task=a=>`<div class="task"><span class="mid"><i>${ico('<path fill="#6cc3ff" stroke="none" d="M4 4h7.500v7.500H4zM12.500 4H20v7.500h-7.500zM4 12.500h7.500V20H4zM12.500 12.500H20V20h-7.500z"/>')}</i><i>${ico('<circle cx="11" cy="11" r="5.500"/><path d="m15.500 15.500 4 4"/>')}</i><i class="on">${FOLD}</i><i class="on app">${a}</i></span><span class="tray">${ico('<path d="M3 9.500a13 13 0 0 1 18 0M6.200 13a8.300 8.300 0 0 1 11.600 0M9.300 16.400a3.900 3.900 0 0 1 5.400 0"/><circle cx="12" cy="19" r=".6"/>')}${ico('<path d="M4 10v4h3l5 4V6L7 10zM16 9.500a4 4 0 0 1 0 5"/>')}<b>18:42<br>27.12.2026</b></span></div>`;
const desk=()=>`<div class="di"><span>${ico('<path d="M6 8h12l-1.300 11.500H7.300z" fill="#dfe9f3" stroke="#8fa9c2"/><path d="M5 8h14M10 11.500l.4 5M14 11.500l-.4 5" stroke="#6f8aa5"/>')}Корзина</span><span>${ico('<rect x="3" y="5" width="18" height="11.500" rx="1.500" fill="#2f86d6" stroke="#bfd9f0"/><path d="M9 20h6M12 16.500V20" stroke="#bfd9f0"/>')}Компьютер</span></div>`;
function explorer(){
 const e=document.createElement('div');e.className='ex';
 e.innerHTML=`<div class="tb"><span class="tab">${FOLD}<b></b></span>${CTL}</div><div class="ad"><button type="button" class="up" aria-label="Назад">${ico('<path d="M19 12H5m6-6-6 6 6 6"/>')}</button>${ico('<path d="M12 19V5m-6 6 6-6 6 6"/>')}<span class="pa"></span></div><div class="bo"><div class="nv2"><span>${ico('<path d="m4 11 8-7 8 7v9H4z"/>')}Главная</span><span>${ico('<path d="M12 4v11m0 0-4.500-4.500M12 15l4.500-4.500M5 19h14"/>')}Загрузки</span><span>${ico('<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>')}Документы</span><span>${ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 17 5-5 4 4 3-2.500 4 3.500"/>')}Изображения</span></div><div class="gr"></div></div><div class="sb"></div>`;
 const g=$('.gr',e);
 return{e,g,show(tab,path,at,files){$('.tab b',e).textContent=tab;$('.pa',e).innerHTML=path.map(p=>`<i>${p}</i>`).join(ico('<path d="m10 7 5 5-5 5"/>'));$$('.nv2 span',e).forEach((s,i)=>s.classList.toggle('on',i===at));g.replaceChildren(...files.map(f=>this.cell(f)));this.count()},
  cell(f){const b=document.createElement('button');b.type='button';b.className='fi';b.innerHTML=`<span class="th">${f.dir?FOLD:f.heic?novaIco.replace('ap','ni'):`<img src="${src(f.i,'s')}" alt="">`}</span><span class="fn">${f.n}</span>`;b.f=f;return b},
  count(){const n=g.children.length;$('.sb',e).textContent='Элементов: '+n},
  pick(b){$$('.fi',g).forEach(x=>x.classList.toggle('sel',x===b))}}}
// сцена рисуется в «настоящих» размерах и целиком подгоняется под своё место
function room(el,cls,mini,tall){
 const r=document.createElement('div');r.className='rz '+cls+(mini?' mini':'');el.append(r);const V={r,w:780,h:600,s:1};
 V.fit=()=>{const cw=el.clientWidth,ch=el.clientHeight;if(!cw)return;const b=mini?300:cw>=560?780:cw>=420?560:430;r.classList.toggle('sm',b<=430);r.classList.toggle('md',b===560);
  let s=cw/b,h=ch/s;const need=mini?0:b===780?470:b===560?470:400;if(h<need){s=ch/need;h=need}V.w=cw/s;V.h=Math.min(h,V.w*tall(b));V.s=s;
  r.style.width=V.w+'px';r.style.height=V.h+'px';r.style.transform=`translate(-50%,-50%) scale(${s})`;V.on&&V.on()};
 new ResizeObserver(V.fit).observe(el);return V}
const rel=(a,r,s)=>{const x=a.getBoundingClientRect(),y=r.getBoundingClientRect();return{x:(x.left-y.left)/s,y:(x.top-y.top)/s,w:x.width/s,h:x.height/s}};

/* ================= Nova ================= */
D.nova=(el,{mini}={})=>{
 const V=room(el,'nz',mini,b=>b===780?.84:1.02),R=V.r;
 R.innerHTML=`<div class="mon"><div class="wall"></div>${desk()}<div class="nw"><div class="am"><img alt=""><img alt=""></div><div class="sg"></div><div class="hd4"><span class="br">${novaIco}<b>SYRO</b> NOVA</span><span class="ti"><b></b><small></small></span><span class="rt"><em>PRO</em>${CTL}</span></div>
 <div class="tst" role="status"></div><div class="ib2"><button type="button" class="pv" aria-label="Предыдущее фото">${ico('<path d="M15 5l-7 7 7 7"/>')}</button><span class="ct"></span><button type="button" class="nx" aria-label="Следующее фото">${ico('<path d="M9 5l7 7-7 7"/>')}</button><u></u><button type="button" class="zo" aria-label="Уменьшить">${ico('<path d="M6 12h12"/>')}</button><button type="button" class="zl">По окну</button><button type="button" class="zi" aria-label="Увеличить">${ico('<path d="M12 6v12M6 12h12"/>')}</button><u class="u2"></u><button type="button" class="sv">Сохранить${ico('<path d="M6 9l6 6 6-6"/>')}</button></div>
 <div class="mn"><button type="button" class="m1">JPG рядом с фото<span>Ctrl+S</span></button><button type="button" class="m2">PNG без потерь</button><u></u><button type="button" class="ma">Вся папка → JPG<span>6</span></button></div></div>
 <div class="kys"><kbd>←</kbd><kbd>→</kbd><kbd>R</kbd><kbd>F</kbd></div>${task(novaIco)}</div>`;
 const mon=$('.mon',R),ex=explorer(),nw=$('.nw',R),sg=$('.sg',R),lab=$('.zl',R),mn=$('.mn',R),ts=$('.tst',R),sv=$('.sv',R),kys=$('.kys',R),am=$$('.am img',R),cur=cursor(mon),run=runner();
 mon.insertBefore(ex.e,nw);
 const cards=RP.map((p,i)=>{const m=document.createElement('img');m.alt='';m.draggable=false;m.decoding='async';sg.append(m);return m});
 let at=0,z=1,ox=0,oy=0,rot=0,pw=400,open=false,done=false,ai=0,tt;
 const load=i=>{for(const k of[i-1,i,i+1])if(cards[k]&&!cards[k].src)cards[k].src=src(k,mini?'m':'')};
 function size(){const f=R.classList.contains('full'),W=nw.offsetWidth,H=nw.offsetHeight;pw=Math.min(W*(mini?1.02:R.classList.contains('sm')?.86:.68)*(f?1.2:1),(H-(f||mini?0:146))*4/3);if(mini)pw=Math.max(W,H*4/3);sg.style.setProperty('--pw',pw+'px');place()}
 function place(){const W=nw.offsetWidth,G=26;cards.forEach((c,i)=>{const d=i-at,ad=Math.abs(d),s=Math.sign(d);if(!d){c.style.transform=`translate(${ox}px,${oy}px) scale(${z*(rot%180?.75:1)}) rotate(${rot}deg)`;c.style.opacity=1;c.style.zIndex=3;return}
   c.style.zIndex=3-ad;c.style.transform=`translate(${s*(pw/2+G+(ad===1?pw*.25:W*.6))}px,0) scale(.5) rotate(0deg)`;c.style.opacity=ad===1&&z===1?.5:0});
  lab.textContent=z===1?'По окну':Math.round(z*100)+'%';nw.classList.toggle('zm2',z>1)}
 function info(){const p=RP[at];$('.ti b',R).textContent=p[0]+(done===at?'.jpg':'.HEIC');$('.ti small',R).textContent=`4032 × 3024 · HEIC · ${p[2]} · 12.07.2026 ${p[1]}`;$('.ct',R).textContent=`${at+1} из 6`;ai^=1;am[ai].src=src(at,'s');am[ai].classList.add('on');am[ai^1].classList.remove('on')}
 function go(i){i=(i+6)%6;z=1;ox=oy=rot=0;at=i;load(i);place();info()}
 function zoom(k,fx=.5,fy=.5){const o=z;if(k===1){ox=oy=0}else{const X=(fx-.5)*pw,Y=(fy-.5)*pw*.75;ox=X*(1-k);oy=Y*(1-k)}z=k;if(k>2&&at===1&&!cards[1].big){cards[1].big=1;const b=new Image();b.src=src(1,'b');b.decode().then(()=>cards[1].src=b.src).catch(()=>{})}place()}
 const say=(t,p,link)=>{clearTimeout(tt);ts.innerHTML=`<span>${t}</span>${p===undefined?'':`<i><s style="width:${p*100}%"></s></i>`}${link?'<button type="button">Показать</button>':''}`;ts.classList.add('on');const a=$('button',ts);if(a)a.onclick=()=>{user();folder(true)};if(!link&&p===undefined)tt=setTimeout(()=>ts.classList.remove('on'),2200)};
 const hush=()=>{clearTimeout(tt);ts.classList.remove('on');mn.classList.remove('on');kys.classList.remove('on');R.classList.remove('full')};
 const holiday=()=>{ex.show('Отпуск',['Изображения','Отпуск'],3,[...(done?[{dir:1,n:'JPG'}]:[]),...RP.map((p,i)=>({i,heic:1,n:p[0]+'.HEIC'}))]);ex.e.classList.toggle('sub',false)};
 const jpgs=()=>{ex.show('JPG',['Изображения','Отпуск','JPG'],3,RP.map((p,i)=>({i,n:p[0]+'.jpg'})));ex.e.classList.toggle('sub',true)};
 function show(b){const f=b?rel(b,mon,V.s):{x:mon.offsetWidth/2,y:mon.offsetHeight/2,w:0,h:0};nw.style.transformOrigin=`${f.x+f.w/2-nw.offsetLeft}px ${f.y+f.h/2-nw.offsetTop}px`;open=true;nw.classList.add('on')}
 function hide(){open=false;hush();z=1;ox=oy=rot=0;place();nw.style.transformOrigin='50% 110%';nw.classList.remove('on')}
 function folder(j){hide();done=true;j?jpgs():holiday()}
 function need(i){hush();if(!open)show();if(i!==undefined&&at!==i)go(i);else{z=1;ox=oy=rot=0;place()}size()}
 async function toJpg(w){mn.classList.remove('on');for(let i=0;i<=6;i++){say(`Конвертирую HEIC в JPG: ${i} из 6`,i/6);await w(260)}done=true;say('Готово: 6 JPG в папке «JPG»',undefined,true)}
 const file=i=>$$('.fi',ex.g).find(b=>b.f.i===i);
 const steps=[
  async w=>{cur.hide();hush();done=false;hide();holiday();ex.pick();await w(700);const b=file(0);cur.jump([.62,.84]);cur.to(b);await w(620);cur.tap();ex.pick(b);await w(170);cur.tap();await w(120);go(0);size();show(b);await w(500);cur.hide()},
  async w=>{cur.hide();need(0);await w(700);cur.jump([.7,.75]);cur.to([.9,.47]);await w(560);for(let i=0;i<4;i++){cur.tap();go(at+1);await w(900)}cur.hide()},
  async w=>{cur.hide();need(1);await w(600);const c=[.5+(.825-.5)*pw/mon.offsetWidth,(nw.offsetTop+nw.offsetHeight/2+(.56-.5)*pw*.75)/mon.offsetHeight];cur.jump([.4,.75]);cur.to(c);await w(560);cur.say(WHEEL+'Колесо мыши');await w(350);for(const k of[1.5,2.2,3,4]){zoom(k,.825,.56);await w(230)}await w(1700);cur.say('');zoom(1);await w(500);cur.hide()},
  async w=>{cur.hide();need();done=false;await w(450);cur.jump([.5,.6]);cur.to(sv);await w(600);cur.tap();mn.classList.add('on');await w(420);cur.to($('.ma',mn));await w(560);cur.tap();await w(160);cur.hide();await toJpg(w);await w(600);const b=$('button',ts);cur.jump([.6,.7]);cur.to(b);await w(600);cur.tap();await w(180);folder(false);await w(750);const d=$('.fi',ex.g);cur.to(d);await w(560);cur.tap();ex.pick(d);await w(170);cur.tap();await w(160);jpgs();await w(700);cur.hide()},
  async w=>{cur.hide();need(2);kys.classList.add('on');const kb=$$('kbd',kys),hit=async(i,f,t=700)=>{kb[i].classList.add('dn');f();await w(150);kb[i].classList.remove('dn');await w(t)};await w(500);await hit(1,()=>go(at+1));await hit(1,()=>go(at+1));await hit(0,()=>go(at-1));await hit(2,()=>{rot=90;place()});await hit(2,()=>{rot=360;place()});cards[at].style.transition='none';rot=0;place();void sg.offsetWidth;cards[at].style.transition='';await hit(3,()=>{R.classList.add('full');size()},1500);await hit(3,()=>{R.classList.remove('full');size()},300);kys.classList.remove('on')}];
 const user=()=>{run.stop();cur.hide();kys.classList.remove('on');if(R.classList.contains('full')){R.classList.remove('full');size()}used(el)};
 ex.g.onclick=e=>{const b=e.target.closest('.fi');if(!b)return;user();ex.pick(b);if(b.f.dir)return jpgs();go(b.f.i);size();show(b)};
 $('.up',ex.e).onclick=()=>{user();if(ex.e.classList.contains('sub'))holiday()};
 $('.nw .x',R).onclick=()=>{user();hide()};
 $('.pv',R).onclick=()=>{user();go(at-1)};$('.nx',R).onclick=()=>{user();go(at+1)};
 $('.zi',R).onclick=()=>{user();zoom(Math.min(4,z*1.6))};$('.zo',R).onclick=()=>{user();zoom(z<1.7?1:z/1.6)};lab.onclick=()=>{user();zoom(z>1?1:2)};
 sv.onclick=e=>{user();mn.classList.toggle('on')};$('.m1',mn).onclick=()=>{user();mn.classList.remove('on');say(`Сохранено: ${RP[at][0]}.jpg`)};$('.m2',mn).onclick=()=>{user();mn.classList.remove('on');say(`Сохранено: ${RP[at][0]}.png`)};$('.ma',mn).onclick=()=>{used(el);cur.hide();run.go(toJpg)};
 let dr=null;sg.addEventListener('pointerdown',e=>{if(z>1)dr={x:e.clientX,y:e.clientY,ox,oy,m:0}});sg.addEventListener('pointermove',e=>{if(!dr)return;const dx=(e.clientX-dr.x)/V.s,dy=(e.clientY-dr.y)/V.s;dr.m=Math.max(dr.m,Math.abs(dx)+Math.abs(dy));const lx=pw*(z-1)/2,ly=lx*.75;ox=Math.max(-lx,Math.min(lx,dr.ox+dx));oy=Math.max(-ly,Math.min(ly,dr.oy+dy));sg.classList.add('dr');place()});
 const end=()=>{sg.classList.remove('dr');setTimeout(()=>dr=null)};sg.addEventListener('pointerup',end);sg.addEventListener('pointerleave',end);
 sg.onclick=e=>{if(dr&&dr.m>4)return;user();mn.classList.remove('on');const i=cards.indexOf(e.target);if(i>-1&&i!==at)return go(i);if(i<0)return;const q=e.target.getBoundingClientRect();z>1?zoom(1):zoom(4,(e.clientX-q.left)/q.width,(e.clientY-q.top)/q.height)};
 V.on=size;holiday();go(0);V.fit();if(mini)show();
 return{steps,run:i=>run.go(async w=>{hush();size();await steps[i](w)}),tick(){go(at+1)},stop:()=>run.stop()}};

/* ================= Vega ================= */
const QRR=(()=>{const r=rnd(5);let o='';for(let y=0;y<25;y++)for(let x=0;x<25;x++){const f=(a,b)=>x>=a&&x<a+8&&y>=b&&y<b+8;if(!(f(0,0)||f(17,0)||f(0,17))&&r()>.52)o+=`M${x} ${y}h1v1h-1z`}return`<svg viewBox="0 0 25 25" aria-hidden="true"><path d="${o}"/>${[[0,0],[18,0],[0,18]].map(([x,y])=>`<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zm1 1v5h5v-5zM${x+2} ${y+2}h3v3h-3z"/>`).join('')}</svg>`})();
const ARR='<svg class="ar" viewBox="-50 -50 100 100" aria-hidden="true"><path d="M0 24V-17.600M-17-1.800 0-18.800 17-1.800"/></svg>',CHEV='<svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/><path d="M6 19l6-6 6 6" opacity=".45"/></svg>';
const vbar=`<div class="vt"><span>${vegaIco}<b>SYRO</b> VEGA</span>${CTL}</div>`;
D.vega=(el,{mini}={})=>{
 const V=room(el,'vz',mini,b=>b===780?.83:b===560?1.12:1.08),R=V.r;
 R.innerHTML=`<div class="mon"><div class="wall"></div>${desk()}<div class="vw2 idle2">${vbar}<div class="vh"><div class="ring">${ARR}</div><b>iPhone на связи</b><small>Смахните файлы вверх на телефоне — они прилетят сюда</small></div><div class="vq"><div class="qq">${QRR}</div><div><b>Наведите камеру телефона на код</b><small>Один раз. Дальше телефон находит компьютер сам.</small></div></div><div class="vd"><div class="ring dn">${ARR}</div><b>Отпустите — полетит на iPhone</b></div></div>
 <div class="dlg">${vbar}<b>Разрешить телефон?</b><small>iPhone хочет отправлять файлы на этот компьютер.</small><span><button type="button" class="no">Нет</button><button type="button" class="ok">Разрешить</button></span></div>
 <div class="eg"></div><div class="fly2"><img alt=""><span><b></b><i><s></s></i></span></div>
 <div class="nt2"><img alt=""><span><b>${ico('<path d="M5 12.500 10 17 19 7.500"/>')}Прилетело с iPhone</b><small></small></span></div>
 <div class="wf"><span>${ico('<path d="M3 9.500a13 13 0 0 1 18 0M6.200 13a8.300 8.300 0 0 1 11.600 0M9.300 16.400a3.900 3.900 0 0 1 5.400 0"/><circle cx="12" cy="19" r=".6"/>')}</span><span><b>Домашний Wi-Fi</b><small>Подключено, без доступа к Интернету</small></span></div>
 ${task(vegaIco)}</div>
 <div class="tel"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="scr"><div class="sc2">
  <div class="pg thr"><div class="te"></div><div class="tl2"></div><div class="tho"></div><p class="caps">БРОСИТЬ НА</p><h4>DOM-PC</h4>${CHEV}<div class="cd2"></div><p class="hi">Смахните вверх</p></div>
  <div class="pg cat"><div class="te"></div><div class="tl2"></div><div class="tho"></div><p class="caps">ПРИЛЕТЕЛО С</p><h4>DOM-PC</h4>${CHEV}<div class="cd3"><img alt=""><i>${ico('<path d="M5 12.500 10 17 19 7.500"/>')}</i></div><button type="button" class="sb2" tabindex="-1">${ico('<path d="M12 4v11M6.500 9.500 12 15l5.500-5.500M5 20h14"/>')}<span>Сохранить</span></button></div>
  <div class="pg cam"><div class="vf"><div class="mq">${QRR}<i></i><i></i><i></i><i></i></div></div><span class="lk">Открыть SYRO Vega</span><div class="cb"><span></span><b></b><span></span></div></div>
  <div class="pg hom"><div class="tho"></div><p class="br2">SYRO · VEGA<span><i></i>DOM-PC · на связи</span></p><h3>Брось файл<br>на компьютер</h3><div class="ring">${ARR}</div><b class="ch">Выбрать</b><small>фото и видео</small></div>
  <div class="st2"><b>18:42</b><span>${ico('<path stroke="none" fill="#fff" d="M3 15h3v4H3zM8 12h3v7H8zM13 9h3v10h-3zM18 6h3v13h-3z"/>')}${ico('<path d="M3 9.500a13 13 0 0 1 18 0M6.200 13a8.300 8.300 0 0 1 11.600 0M9.300 16.400a3.900 3.900 0 0 1 5.400 0" stroke-width="2.400"/>')}<svg class="bt2" viewBox="0 0 28 14" aria-hidden="true"><rect x="1" y="1" width="23" height="12" rx="3.500" fill="none" stroke="#fff" opacity=".6"/><rect x="3" y="3" width="17" height="8" rx="2" fill="#fff"/><path d="M26 5v4" stroke="#fff" stroke-width="1.600" opacity=".6"/></svg></span></div><div class="hb"></div><div class="fg"></div></div></div><div class="gl"></div></div>`;
 const mon=$('.mon',R),tel=$('.tel',R),cd=$('.cd2',R),c3=$('.cd3',R),fly2=$('.fly2',R),nt=$('.nt2',R),fg=$('.fg',R),vw=$('.vw2',R),dlg=$('.dlg',R),wf=$('.wf',R),ex=explorer(),run=runner();
 mon.insertBefore(ex.e,vw);const cur=cursor(R);let k=0,mt,busy=0,dir=[4,5,3];
 const page=n=>{for(const c of['thr','cat','cam','hom'])tel.classList.toggle('p-'+c,c===n)};
 const card=i=>{cd.innerHTML=`<img src="${src(i,mini?'m':'')}" alt="" draggable="false"><span>${RP[i][0]}.jpg</span>`};
 const list=()=>ex.show('SYRO Vega',['Загрузки','SYRO Vega'],1,dir.map(i=>({i,n:RP[i][0]+'.jpg'})));
 const clear=()=>{clearTimeout(mt);nt.classList.remove('on');vw.className='vw2 idle2';dlg.classList.remove('on');wf.classList.remove('on');mon.classList.remove('go');fg.style.opacity=0;cur.hide()};
 const ready=()=>{clear();page('thr');cd.style.transform=''};
 V.on=()=>{const L=!R.classList.contains('sm')&&!R.classList.contains('md'),mh=mini?V.h*.86:Math.min(V.h*(L?.88:.74),V.w*(L?.68:.72)),th=mini?V.h*.8:L?Math.min(V.h-16,500):V.h*(R.classList.contains('md')?.62:.66),tw=th*.485;
  mon.style.height=mh+'px';tel.style.height=th+'px';tel.style.width=tw+'px';tel.style.setProperty('--k',(tw-(mini?6:16))/390);R.style.setProperty('--tw',tw+'px');R.style.setProperty('--sh',(th-(mini?6:16))/((tw-(mini?6:16))/390)+'px')};
 function toast(i){$('img',nt).src=src(i,'s');$('small',nt).textContent=RP[i][0]+'.jpg · Загрузки → SYRO Vega';nt.classList.add('on');clearTimeout(mt);mt=setTimeout(()=>nt.classList.remove('on'),2600)}
 const nap=ms=>new Promise(r=>setTimeout(r,calm()?0:ms));
 async function fly(dy=0){const i=k,me=++busy;page('thr');nt.classList.remove('on');const sh=tel.offsetHeight;
  tel.classList.add('sent');anim(cd,[{transform:`translateY(${dy}px)`},{transform:`translateY(-900px) scale(.86)`}],{duration:340,easing:'cubic-bezier(.4,0,.8,.5)'});
  k=(k+1)%6;new Image().src=src(k,mini?'m':'');await nap(300);mon.classList.add('go');cd.style.transform='';card(k);anim(cd,[{transform:'translateY(420px) scale(.92)'},{transform:'none'}],{duration:480,delay:calm()?0:420,fill:'backwards'});
  $('img',fly2).src=src(i,mini?'m':'');$('b',fly2).textContent=RP[i][0]+'.jpg';const bar=$('s',fly2);anim(bar,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:900,easing:'linear'});
  // встаёт в папку первым файлом
  dir=[i,...dir.filter(x=>x!==i)].slice(0,8);const H=mon.offsetHeight;let to={x:mon.offsetWidth*.5,y:H*.3,w:60};
  if(!mini){const old=$$('.fi',ex.g),pos=new Map(old.map(b=>[b.f.i,b.getBoundingClientRect()]));list();const c=$('.fi',ex.g),q=rel($('.th',c),mon,V.s);to={x:q.x+q.w/2,y:q.y+q.h/2,w:q.w};c.style.opacity=0;$$('.fi',ex.g).slice(1).forEach(b=>{const p=pos.get(b.f.i),n=b.getBoundingClientRect();if(p)anim(b,[{transform:`translate(${(p.left-n.left)/V.s}px,${(p.top-n.top)/V.s}px)`},{transform:'none'}],{duration:420,delay:calm()?0:900,fill:'backwards',easing:EIO})});
   setTimeout(()=>{c.style.opacity='';c.classList.add('new')},calm()?0:1480)}
  const cx=mini?mon.offsetWidth*.62:(rel(ex.e,mon,V.s).x+mon.offsetWidth)/2,fw=fly2.offsetWidth,fh=$('img',fly2).offsetHeight,X=cx-fw/2,Y=H*.5-fh/2-10;
  const last=`translate(${to.x-fw/2}px,${to.y-fh/2}px) scale(${to.w/fw})`;
  await anim(fly2,[{transform:`translate(${X}px,${H+20}px) rotate(-5deg) scale(.86)`,opacity:1},{transform:`translate(${X}px,${Y}px) rotate(-1.500deg)`,opacity:1,offset:.42,easing:'linear'},{transform:`translate(${X}px,${Y-5}px) rotate(0)`,opacity:1,offset:.7,easing:EIO},{transform:last,opacity:1,offset:.985},{transform:last,opacity:0}],{duration:1560}).finished.catch(()=>{});
  if(me===busy){mon.classList.remove('go');tel.classList.remove('sent');if(!mini)toast(i)}}
 async function down(b,i,drag){const me=++busy;clear();
  if(drag){vw.classList.add('on');await nap(450);const q=rel($('.th',b),R,V.s);const g=document.createElement('img');g.className='gh';g.src=src(i,'s');R.append(g);cur.jump([.6,.75]);cur.to(b);await nap(560);cur.tap();ex.pick(b);await nap(180);const t=rel(vw,R,V.s),X=t.x+t.w*.5,Y=t.y+t.h*.62;g.style.opacity=1;
   anim(g,[{transform:`translate(${q.x}px,${q.y}px)`},{transform:`translate(${X-20}px,${Y-20}px)`}],{duration:700,easing:EIO,fill:'forwards'});cur.to([X/R.offsetWidth,Y/R.offsetHeight]);await nap(420);if(me!==busy)return g.remove();vw.classList.replace('idle2','drop');await nap(700);cur.tap();g.remove();await nap(240);vw.classList.add('sent2');cur.hide();await nap(260);if(me!==busy)return}
  page('cat');tel.classList.remove('saved');$('img',c3).src=src(i);$('.sb2 span',R).textContent='Сохранить';
  await anim(c3,[{transform:'translateY(-620px) scale(.9)'},{transform:'none'}],{duration:760,delay:calm()?0:120,fill:'backwards',easing:'cubic-bezier(.2,.9,.25,1.040)'}).finished.catch(()=>{});tel.classList.add('saved');vw.classList.replace('drop','idle2')}
 const touch=async(x,y,w)=>{fg.style.transition='none';fg.style.transform=`translate(${x+60}px,${y+90}px)`;void fg.offsetWidth;fg.style.transition='';fg.style.opacity=1;fg.style.transform=`translate(${x}px,${y}px)`;await w(420);anim(fg,[{scale:1},{scale:.74},{scale:1}],{duration:260});await w(180)};
 // палец ложится на фото и смахивает его вверх
 const swipe=async w=>{const y=430;fg.style.transition='none';fg.style.transform=`translate(210px,${y+70}px)`;void fg.offsetWidth;fg.style.transition='';fg.style.opacity=1;fg.style.transform=`translate(195px,${y}px)`;await w(360);cd.style.transition='transform .16s';cd.style.transform='translateY(14px)';fg.style.transform=`translate(195px,${y+14}px)`;await w(170);cd.style.transition='';fg.style.transition='transform .3s cubic-bezier(.4,0,.8,.5),opacity .3s';fg.style.transform='translate(195px,60px)';fg.style.opacity=0;const p=fly(14);await w(320);fg.style.transition='';return p};
 const steps=[
  async w=>{ready();await w(500);await swipe(w);await w(50)},
  async w=>{ready();await w(300);const b=$('.fi',ex.g);await down(b,b.f.i,true);await w(700);await touch(195,690,w);$('.sb2 span',R).textContent='Сохранено';await w(500);fg.style.opacity=0},
  async w=>{ready();await w(300);for(let i=0;i<3;i++){await swipe(w);await w(250)}},
  async w=>{ready();vw.className='vw2 qrc on';page('cam');tel.classList.remove('see');await w(1000);tel.classList.add('see');await w(700);await touch(195,560,w);await w(150);fg.style.opacity=0;dlg.classList.add('on');await w(500);cur.jump([.7,.9]);cur.to($('.ok',dlg));await w(620);cur.tap();await w(200);dlg.classList.remove('on');cur.hide();vw.className='vw2 idle2 on';page('hom');await w(200)},
  async w=>{ready();await w(250);wf.classList.add('on');await w(1300);await swipe(w);await w(50)}];
 const user=()=>{run.stop();clear();used(el)};
 let y0=null,t0,dy=0;const K=()=>V.s*parseFloat(tel.style.getPropertyValue('--k'));
 cd.addEventListener('pointerdown',e=>{user();y0=e.clientY;t0=e.timeStamp;dy=0;try{cd.setPointerCapture(e.pointerId)}catch{}});
 cd.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.min(26,(e.clientY-y0)/K());cd.style.transform=`translateY(${dy}px)`});
 const end=e=>{if(y0===null)return;const px=dy*K(),sp=px/(e.timeStamp-t0+1);y0=null;if(px<-30||sp<-.35||Math.abs(px)<5)fly(dy);else{anim(cd,[{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:220});cd.style.transform=''}};
 cd.addEventListener('pointerup',end);cd.addEventListener('pointercancel',()=>{y0=null;cd.style.transform=''});
 cd.tabIndex=mini?-1:0;cd.setAttribute('role','button');cd.setAttribute('aria-label','Отправить фото на компьютер');cd.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();user();fly()}};
 $('.sb2',R).onclick=()=>{user();$('.sb2 span',R).textContent='Сохранено';setTimeout(()=>page('thr'),900)};
 ex.g.onclick=e=>{const b=e.target.closest('.fi');if(!b)return;user();ex.pick(b);down(b,b.f.i)};
 card(0);if(!mini)list();page('thr');V.fit();
 return{steps,run:i=>run.go(steps[i]),tick(){fly()},stop:()=>run.stop()}};
