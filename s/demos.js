// Пять живых сцен: Halo, Aurora, Pulsar, Nova, Vega. Без библиотек.
// Каждая сцена отдаёт { steps:[…5 показов…], tick, stop }. Пункты описания запускают показ в этой же сцене.
const STOP={};
function runner(){let t=0;return{async go(f){const my=++t;const w=async ms=>{await wait(ms);if(my!==t)throw STOP};try{await f(w)}catch(e){if(e!==STOP)throw e}},stop(){t++}}}
const again=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
const EO='cubic-bezier(.23,1,.32,1)',EIO='cubic-bezier(.77,0,.175,1)';
const anim=(e,k,o)=>e.animate(k,{easing:EO,...o,duration:calm()?1:o.duration});
function cursor(el){
 const c=document.createElement('div');c.className='cur';c.innerHTML='<i></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2v17l4.6-4.2 3 6.7 3-1.3-3-6.6H17z" fill="#fff" stroke="#000" stroke-width="1.2"/></svg><span></span>';el.append(c);
 const at=t=>{const r=el.getBoundingClientRect(),k=r.width/el.offsetWidth||1;if(Array.isArray(t))return[t[0]*el.offsetWidth,t[1]*el.offsetHeight];const b=t.getBoundingClientRect();return[(b.left-r.left+b.width*.56)/k,(b.top-r.top+b.height*.56)/k]};
 return{jump(t){c.style.transition='none';const[x,y]=at(t);c.style.transform=`translate(${x}px,${y}px)`;void c.offsetWidth;c.style.transition='';c.style.opacity=1},
  to(t){const[x,y]=at(t);c.style.transform=`translate(${x}px,${y}px)`;c.style.opacity=1},tap(){again(c,'tap')},
  say(h){c.classList.toggle('say',!!h);if(h)c.lastChild.innerHTML=h},hide(){c.style.opacity=0;c.classList.remove('say')}}}
const WHEEL='<u></u>',D={};

/* ---------- Halo ---------- */
const IC={
 pc:'<path d="M7 7h34a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z" fill="#1b86c9"/><path d="M4 28 26 7H7a3 3 0 0 0-3 3z" fill="#2aa7e8"/><path d="M19 34h10l2 7H17z" fill="#8d98a5"/>',
 doc:'<path d="M4 12a3 3 0 0 1 3-3h11l4 5h19a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#5b8bd0"/><path d="M4 19h40v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#78a7ea"/><path d="M15 26h18M15 32h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 dl:'<path d="M4 12a3 3 0 0 1 3-3h11l4 5h19a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#0f8f6d"/><path d="M4 19h40v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#1cb98d"/><path d="M24 22v12m0 0-5-5m5 5 5-5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
 bin:'<path d="M9 12h30l-4 29a3 3 0 0 1-3 2H16a3 3 0 0 1-3-2z" fill="#8fb7d6"/><path d="M7 8h34v5H7z" fill="#b9d6ea"/><path d="M19 20l1 15M29 20l-1 15" stroke="#4d7ea3" stroke-width="3" stroke-linecap="round"/>',
 sun:'<rect x="4" y="4" width="40" height="40" rx="9" fill="#f0a531"/><circle cx="24" cy="24" r="7" fill="#fff"/><path d="M24 10v3m0 22v3M10 24h3m22 0h3M14.1 14.1l2.1 2.1m15.6 15.6 2.1 2.1m0-19.8-2.1 2.1M16.2 31.8l-2.1 2.1" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 note:'<rect x="8" y="4" width="32" height="40" rx="5" fill="#5aa9e6"/><path d="M16 15h16M16 23h16M16 31h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 calc:'<rect x="8" y="4" width="32" height="40" rx="6" fill="#7b61d9"/><rect x="14" y="10" width="20" height="8" rx="2" fill="#fff"/><g fill="#fff"><circle cx="17" cy="26" r="2.6"/><circle cx="24" cy="26" r="2.6"/><circle cx="31" cy="26" r="2.6"/><circle cx="17" cy="35" r="2.6"/><circle cx="24" cy="35" r="2.6"/><circle cx="31" cy="35" r="2.6"/></g>',
 film:'<rect x="4" y="8" width="40" height="32" rx="6" fill="#e2524d"/><path d="m20 17 11 7-11 7z" fill="#fff"/>',
 song:'<rect x="4" y="4" width="40" height="40" rx="9" fill="#d957a8"/><path d="M20 32V15l13-3v17" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="16.500" cy="32" r="4" fill="#fff"/><circle cx="29.500" cy="29" r="4" fill="#fff"/>',
 mail:'<rect x="4" y="9" width="40" height="30" rx="5" fill="#3e8ef0"/><path d="m8 14 16 12 16-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'};
const H1=[['Этот компьютер','pc',['Диск C','Диск D','Флешка']],['Документы','doc',['Договор.docx','Резюме.docx','Отчёт.xlsx']],['Загрузки','dl',['Билеты.pdf','Фото отпуска.zip','Музыка.mp3']],['Корзина','bin',['Старый список.txt','Копия (3).jpg','Черновик.docx']],['Погода','sun',['Сегодня −3°','Завтра −1°','Вторник +2°']]];
const H2=[['Блокнот','note',['Купить хлеб','Позвонить маме']],['Калькулятор','calc',['1 290 + 450','1 740']],['Фильм','film',['Новогодний вечер.mp4']],['Музыка','song',['Играет «Утро»']],['Почта','mail',['Новых писем: 2']]];
const pt=(a,r)=>[200+r*Math.cos(a*Math.PI/180),200+r*Math.sin(a*Math.PI/180)];
let hid=0;
D.halo=(el,{free,mini}={})=>{
 const id='h'+(++hid),R=190,r=65,q=(a,b)=>pt(a,b).join(' ');
 el.classList.toggle('free',!!free);
 el.innerHTML=`<div class="halo"><div class="disc"><svg class="ring" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="${R}" fill="#121215" stroke="#ffffff2e" stroke-width="1.5"/><path d="${[0,1,2,3,4].map(k=>`M${q(-54+72*k,r)}L${q(-54+72*k,R)}`).join('')}" stroke="#ffffff1c"/><circle cx="200" cy="200" r="${r}" fill="#070709" stroke="#ffffff1f"/></svg>
 <svg class="wedge" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d4d4d8"/></linearGradient></defs><path fill="url(#${id})" d="M${q(-126,R)}A${R} ${R} 0 0 1 ${q(-54,R)}L${q(-54,r)}A${r} ${r} 0 0 0 ${q(-126,r)}Z"/></svg>
 ${[0,1,2,3,4].map(i=>{const[x,y]=pt(-90+72*i,129);return`<button type="button" class="it" style="left:${x/4}%;top:${y/4}%"></button>`}).join('')}<div class="hub"><span class="roll wrapok"></span></div></div>
 <div class="win panel"><b></b><ul></ul></div></div>`;
 const h=$('.halo',el),its=$$('.it',h),wedge=$('.wedge',h),win=$('.win',h),nm=$('.hub .roll',h),cur=cursor(el),run=runner();
 let set=H1.slice(),at=-1,deg=0,wt;
 const put=(b,it)=>b.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[it[1]]}</svg>${it[0]}`;
 its.forEach((b,i)=>put(b,set[i]));
 function hot(i){if(i===at)return;its.forEach((b,k)=>b.classList.toggle('on',k===i));
  if(i<0){at=-1;h.classList.remove('hot');roll(nm,'');return}
  const fresh=at<0,to=72*i,d=((to-deg)%360+540)%360-180;deg+=d;at=i;
  if(fresh)wedge.style.transitionProperty='opacity';wedge.style.transform=`rotate(${deg}deg)`;if(fresh){void wedge.offsetWidth;wedge.style.transitionProperty=''}
  h.classList.add('hot');roll(nm,set[i][0])}
 function show(i){$('b',win).textContent=set[i][0];$('ul',win).replaceChildren(...set[i][2].map(t=>{const l=document.createElement('li');l.textContent=t;return l}));
  const[x,y]=pt(-90+72*i,129);win.style.transformOrigin=`${x/4}% ${y/4}%`;win.classList.add('show');h.classList.add('dim')}
 const hide=()=>{win.classList.remove('show');h.classList.remove('dim')};
 const open=()=>h.classList.add('open'),shut=()=>{hide();hot(-1);h.classList.remove('open')};
 const place=(fx,fy)=>{if(!free)return;const w=h.offsetWidth/2+4,W=el.offsetWidth,H=el.offsetHeight,c=(v,m)=>Math.max(w,Math.min(m-w,v));h.style.left=(W>2*w?c(fx*W,W):W/2)+'px';h.style.top=(H>2*w?c(fy*H,H):H/2)+'px'};
 const mid=()=>[(h.offsetLeft||el.offsetWidth/2)/el.offsetWidth,(h.offsetTop||el.offsetHeight/2)/el.offsetHeight];
 const reset=()=>{h.classList.remove('tint');h.style.setProperty('--sz',1);if(set.some((x,i)=>x!==H1[i])){set=H1.slice();its.forEach((b,i)=>put(b,set[i]))}};
 async function call(w,fx=.5,fy=.5){shut();await w(180);place(fx,fy);const m=mid();cur.jump([Math.max(.05,m[0]-.12),Math.min(.95,m[1]+.12)]);cur.to(m);cur.say(WHEEL+'Колесо мыши');await w(520);cur.tap();open();await w(560);cur.say('')}
 const steps=[
  w=>(reset(),call(w)).then(async()=>{if(free){await w(500);await call(w,.3,.35)}await w(500);cur.hide()}),
  async w=>{reset();await call(w);cur.to(its[2]);await w(260);hot(2);await w(600);cur.tap();show(2);await w(1600);hide();await w(250);cur.hide()},
  async w=>{cur.hide();hide();hot(-1);reset();open();await w(300);for(let i=0;i<5;i++){set[i]=H2[i];const b=its[i];anim(b,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:110});await w(110);put(b,set[i]);anim(b,[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:200});await w(90)}hot(2)},
  async w=>{cur.hide();hide();hot(-1);open();await w(250);h.classList.add('tint');await w(900);h.style.setProperty('--sz',.72);await w(750);h.style.setProperty('--sz',.86);await w(750);h.style.setProperty('--sz',1)},
  async w=>{cur.hide();hide();reset();open();hot(1);await w(450);for(const[i,j]of[[1,2],[2,3]]){const a=pt(-90+72*i,129),b=pt(-90+72*j,129),k=h.offsetWidth/400,x=(b[0]-a[0])*k,y=(b[1]-a[1])*k;[set[i],set[j]]=[set[j],set[i]];put(its[i],set[i]);put(its[j],set[j]);anim(its[j],[{transform:`translate(${-x}px,${-y}px)`},{transform:'none'}],{duration:360,easing:EIO});anim(its[i],[{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:360,easing:EIO});hot(j);await w(760)}}];
 const user=()=>{run.stop();clearTimeout(wt);cur.hide();hide();used(el)};
 its.forEach((b,i)=>{b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&h.classList.contains('open')){user();hot(i)}});b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){user();open();hot(i)}});
  b.addEventListener('click',e=>{e.stopPropagation();user();open();hot(i);show(i);wt=setTimeout(hide,1500)})});
 if(free)el.addEventListener('click',e=>{const R=el.getBoundingClientRect(),k=R.width/el.offsetWidth;user();shut();setTimeout(()=>{place((e.clientX-R.left)/R.width,(e.clientY-R.top)/R.height);open()},calm()?0:130)});
 if(mini){open();hot(2)}
 let n=2;return{steps,run:i=>run.go(steps[i]),tick(){n=(n+1)%5;hot(n)},stop:()=>run.stop()}};

/* ---------- Aurora ---------- */
const COL=['#F6BF4F','#F58A4B','#F05A56','#EC6BB0','#9A6BF0','#4A8CF5','#2FBFB4','#4BC66E','#7A7A86','#ECECF0','#3A3A42'];
const GL={film:'<path d="m9 6 9 6-9 6z"/>',cam:'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.2"/>',note:'<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>',doc:'<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',work:'<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',game:'<path d="M7 8h10a4 4 0 0 1 4 5l-1 4a2 2 0 0 1-3 1l-2-2H9l-2 2a2 2 0 0 1-3-1l-1-4a4 4 0 0 1 4-5zM8 11v3M6.500 12.500h3"/>'};
const FD=[['Видео','film',2],['Фото','cam',5],['Музыка','note',4],['Документы','doc',0],['Работа','work',1],['Игры','game',7]];
D.aurora=(el,{mini}={})=>{
 const lay=(c,g)=>`<div class="lay" style="--c:${COL[c]}"><svg viewBox="0 0 94 80" aria-hidden="true"><path d="M6 14a7 7 0 0 1 7-7h22a7 7 0 0 1 5 2l7 7h34a7 7 0 0 1 7 7v44a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7z" style="fill:color-mix(in srgb,var(--c) 78%,#000)"/><path d="M6 29a7 7 0 0 1 7-7h68a7 7 0 0 1 7 7v38a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7z" style="fill:var(--c)"/></svg>${g?`<svg class="gl" viewBox="0 0 24 24" ${c>9||c===8?'style="stroke:#fff;stroke-opacity:.85"':''} aria-hidden="true">${GL[g]}</svg>`:''}</div>`;
 el.innerHTML=`<div class="aur"><div class="fs">${FD.map(f=>`<button type="button" class="fd"><span class="ico">${lay(0)}</span><span>${f[0]}</span></button>`).join('')}</div>
 <div class="pal panel"><div class="tip"><span></span><button type="button"></button></div><div class="cs">${COL.map((c,i)=>`<button type="button" style="--c:${c}" aria-label="Цвет ${i+1}"><i></i></button>`).join('')}</div></div></div>`;
 const fs=$$('.fd',el),cs=$$('.cs button',el),tip=$('.tip span',el),tb=$('.tip button',el),cur=cursor(el),run=runner();
 const st=FD.map(()=>[0,null]);let sel=1;
 function paint(i,c,g){if(st[i][0]===c&&st[i][1]===g)return;st[i]=[c,g];const o=$('.ico',fs[i]);o.insertAdjacentHTML('beforeend',lay(c,g));const n=o.lastElementChild;const olds=[...o.children].slice(0,-1);
  anim(n,[{clipPath:'circle(0% at 50% 90%)'},{clipPath:'circle(110% at 50% 90%)'}],{duration:380}).onfinish=()=>olds.forEach(x=>x.remove());anim(o,[{transform:'none'},{transform:'scale(1.06)',offset:.4},{transform:'none'}],{duration:320});if(i===sel)mark()}
 function mark(){fs.forEach((f,i)=>f.classList.toggle('sel',i===sel&&!mini));cs.forEach((b,i)=>{b.classList.toggle('on',i===st[sel][0]);b.setAttribute('aria-pressed',i===st[sel][0])});
  const done=st[sel][1];tip.textContent=done?`Папка «${FD[sel][0]}»`:`Похоже на папку: ${FD[sel][0].toLowerCase()}`;tb.textContent=done?'Вернуть как было':`Набор «${FD[sel][0]}»`}
 const all=async(w,on)=>{for(let i=0;i<6;i++){on?paint(i,FD[i][2],FD[i][1]):paint(i,0,null);await w(80)}};
 const steps=[
  async w=>{cur.hide();if(st.some(s=>s[1])){await all(w,0);await w(450)}await all(w,1);await w(300);mark()},
  async w=>{sel=1;paint(1,0,null);mark();cur.jump([.8,.75]);cur.to(fs[1]);await w(560);cur.say(`Alt + ${WHEEL}`);await w(700);cur.tap();anim($('.pal',el),[{transform:'translateY(14px)',opacity:.2},{transform:'none',opacity:1}],{duration:300});await w(500);cur.say('');cur.to(cs[5]);await w(560);cur.tap();paint(1,5,'cam');await w(700);cur.hide()},
  async w=>{sel=4;paint(4,0,null);mark();cur.jump(fs[4]);await w(400);cur.to(tb);await w(620);cur.tap();paint(4,1,'work');mark();await w(700);cur.hide()},
  async w=>{cur.hide();sel=0;for(const c of[2,3,4,5,6,7,1,2]){paint(0,c,'film');mark();await w(330)}},
  async w=>{if(!st.some(s=>s[1])){await all(w,1);await w(400)}cur.jump([.5,.4]);cur.to(tb);await w(600);cur.tap();await all(w,0);mark();await w(500);cur.hide()}];
 const user=()=>{run.stop();cur.hide();used(el)};
 fs.forEach((f,i)=>f.onclick=()=>{user();sel=i;mark()});cs.forEach((b,i)=>b.onclick=()=>{user();paint(sel,i,i===0&&!st[sel][1]?null:FD[sel][1]);mark()});
 tb.onclick=()=>{user();st[sel][1]?paint(sel,0,null):paint(sel,FD[sel][2],FD[sel][1]);mark()};
 mark();if(mini)FD.forEach((f,i)=>i<3&&paint(i,f[2],f[1]));
 let n=0;return{steps,run:i=>run.go(steps[i]),tick(){n++;const i=n%3;paint(i,[2,5,4,7,1,3,6][(n*2+i)%7],FD[i][1])},stop:()=>run.stop()}};

/* ---------- Pulsar ---------- */
const PR={w:'#F05A56',s:'#F58A4B',h:'#F6BF4F'};
D.pulsar=(el,{mini}={})=>{
 const T={2:[['Врач','h','09:00']],3:[['Собрание','w','11:00']],7:[['Платёж','h','10:00']],9:[['Английский','s','19:00']],14:[['Сдать отчёт','w','18:00'],['Подарок маме','h','18:30']],16:[['Английский','s','19:00']],18:[['Стоматолог','h','15:00']],23:[['Английский','s','19:00']],24:[['Забрать торт','h','12:00'],['Отпуск: билеты','w','16:00']],30:[['Нарядить ёлку','h','17:00']]};
 const NEW=[['Позвонить бабушке','h','20:00'],['Повторить слова','s','21:00'],['Созвон','w','10:30']];
 const WD=['пн','вт','ср','чт','пт','сб','вс'];
 const cells=[30,...Array.from({length:31},(_,i)=>i+1),1,2,3];
 el.innerHTML=`<div class="pul panel"><div class="mo"><div class="hd"><span>Декабрь 2026</span><div class="prj"><span style="--c:${PR.w}"><i></i>Работа</span><span style="--c:${PR.s}"><i></i>Учёба</span><span style="--c:${PR.h}"><i></i>Дом</span></div></div><div class="gr"><span class="sq"></span>${cells.map((d,i)=>`<button type="button" class="${i<1||i>31?'out':''}" ${i<1||i>31?'tabindex="-1" aria-hidden="true"':''}>${d}<span class="d"></span></button>`).join('')}</div></div>
 <div class="dy"><header><span class="roll"></span><button type="button" class="add">Добавить дело</button></header><ul></ul></div><div class="nt" role="status"><span class="pl">${sign('pulsar')}</span><span><b></b><span></span></span></div></div>`;
 const g=$('.gr',el),bs=$$('button',g),sq=$('.sq',el),ul=$('ul',el),ttl=$('.dy .roll',el),nt=$('.nt',el),run=runner(),cur=cursor(el);let day=14,nn=0;
 const dots=d=>{const x=$('.d',bs[d]);x.innerHTML=(T[d]||[]).map(t=>`<i style="--c:${PR[t[1]]}" class="${t[3]?'ok':''}"></i>`).join('')};
 for(let d=1;d<32;d++)dots(d);
 function list(fly){ul.replaceChildren(...(T[day]||[]).map((t,i)=>{const l=document.createElement('li');l.style.setProperty('--c',PR[t[1]]);l.className=t[3]?'ok':'';l.innerHTML=`<button type="button" aria-pressed="${!!t[3]}"><span class="ck"><svg viewBox="0 0 24 24"><path d="m5 12.500 5 5 9-11"/></svg></span><span class="tx">${t[0]}</span><time>${t[2]}</time></button>`;
   l.firstChild.onclick=()=>{user();tick(i)};if(fly&&(fly===1||i===T[day].length-1))anim(l,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:260,delay:calm()?0:i*50,fill:'backwards'});return l}));
  if(!(T[day]||[]).length)ul.innerHTML='<li class="none">Свободный день</li>'}
 function tick(i){const t=T[day][i];t[3]=!t[3];const l=ul.children[i];l.classList.toggle('ok',t[3]);l.firstChild.setAttribute('aria-pressed',t[3]);dots(day)}
 function go(d){day=d;const i=d;bs.forEach((b,k)=>b.classList.toggle('on',k===i));sq.style.transform=`translate(${i%7*100}%,${Math.floor(i/7)*100}%)`;roll(ttl,`${d} декабря, ${WD[d%7]}`);list(1)}
 function add(){const t=NEW[nn++%3];const a=T[day]=(T[day]||[]);if(a.length>2)a.shift();a.push([t[0],t[1],t[2]]);dots(day);list(2)}
 const say=(b,s)=>{$('b',nt).textContent=b;$('span span',nt).textContent=s;nt.classList.add('show')};
 const steps=[
  async w=>{cur.hide();nt.classList.remove('show');const all=$$('.d',g);for(const d of all)anim(d,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'none'}],{duration:260,delay:calm()?0:[...bs].indexOf(d.parentNode)*22,fill:'backwards'});await w(900);go(14)},
  async w=>{nt.classList.remove('show');cur.jump(bs[14]);cur.to(bs[17]);await w(560);cur.tap();go(17);await w(500);const b=$('.add',el);cur.to(b);await w(560);cur.tap();add();const x=$('.tx',ul.lastElementChild),s=x.textContent;for(let i=1;i<=s.length;i++){x.textContent=s.slice(0,i);await w(38)}await w(500);cur.hide()},
  async w=>{cur.hide();nt.classList.remove('show');go(24);await w(800);if(!T[24][0][3])tick(0);await w(500);go(24)},
  async w=>{cur.hide();nt.classList.remove('show');go(14);await w(400);say('Сдать отчёт','Через 15 минут, в 18:00');await w(3400);nt.classList.remove('show')},
  async w=>{cur.hide();nt.classList.remove('show');for(const p of'wsh'){$$('.d',g).forEach(d=>d.style.opacity='');bs.forEach((b,i)=>{const has=(T[i]||[]).some(t=>t[1]===p)&&i>0&&i<32;$('.d',b).style.opacity=has?1:.12});$$('.prj span',el).forEach((s,i)=>s.style.opacity='wsh'[i]===p?1:.35);await w(850)}$$('.d',g).forEach(d=>d.style.opacity='');$$('.prj span',el).forEach(s=>s.style.opacity='')}];
 const user=()=>{run.stop();cur.hide();nt.classList.remove('show');$$('.d,.prj span',el).forEach(d=>d.style.opacity='');used(el)};
 bs.forEach((b,i)=>{if(i>0&&i<32)b.onclick=()=>{user();go(i)}});$('.add',el).onclick=()=>{user();add()};
 go(14);const ds=[16,9,3,18,7,14];let n=0;return{steps,run:i=>run.go(steps[i]),tick(){go(ds[n++%6])},stop:()=>run.stop()}};

const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
