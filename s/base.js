// Общий код двух вариантов. Без библиотек.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
// телефон или планшет — «Отправить ссылку на компьютер», любой компьютер — «Скачать»
const mode=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)?'phone':'pc';
root.classList.add(mode);
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('calm');
const setCalm=()=>root.classList.toggle('calm',mq.matches);
setCalm();mq.addEventListener('change',setCalm);
const wait=ms=>new Promise(r=>setTimeout(r,calm()?0:ms));

const P={
 halo:{n:'Halo',d:'Круговое меню по колесу мыши',w:'Halo'},
 aurora:{n:'Aurora',d:'Цвет и значок для папок'},
 pulsar:{n:'Pulsar',d:'Календарь дел'},
 nova:{n:'Nova',d:'Просмотр HEIC, TIFF и RAW'},
 vega:{n:'Vega',d:'Файлы с iPhone на ПК и обратно'}};
let app='halo';
const SIGN={
 halo:'<g class="m"><path stroke-width="2.15" d="M9.43 4.53A7.9 7.9 0 0 1 14.57 4.53M17.18 6.04A7.9 7.9 0 0 1 19.75 10.49M19.75 13.51A7.9 7.9 0 0 1 17.18 17.96M14.57 19.47A7.9 7.9 0 0 1 9.43 19.47M6.82 17.96A7.9 7.9 0 0 1 4.25 13.51M4.25 10.49A7.9 7.9 0 0 1 6.82 6.04"/></g>',
 aurora:'<path d="M3.5 7.2a1.6 1.6 0 0 1 1.6-1.6h4.2l2 2.1h7.6a1.6 1.6 0 0 1 1.6 1.6v8.3a1.6 1.6 0 0 1-1.6 1.6H5.1a1.6 1.6 0 0 1-1.6-1.6Z"/><path class="m" pathLength="1" d="M7.2 14.6c1.6-2 3.2-2 4.8 0s3.2 2 4.8 0"/>',
 pulsar:'<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><circle class="m" cx="12" cy="12" r="5.2"/><path d="M16.24 5.94 18.19 3.15M7.76 18.06 5.81 20.85"/>',
 nova:'<path class="m" d="M12 3.2C12.8 8.6 15.4 11.2 20.8 12 15.4 12.8 12.8 15.4 12 20.8 11.2 15.4 8.6 12.8 3.2 12 8.6 11.2 11.2 8.6 12 3.2Z"/>',
 vega:'<circle cx="12" cy="12" r="8.4"/><path class="m" d="M12 16.4V7.8M8.6 11.2 12 7.8l3.4 3.4"/>'};
const sign=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${SIGN[k]}</svg>`;
$$('[data-sign]').forEach(e=>e.innerHTML=sign(e.dataset.sign));

// надпись уезжает вверх, новая выезжает снизу
function roll(el,text){
 const old=el.lastElementChild;if(old&&old.textContent===text)return;
 const s=document.createElement('span');s.textContent=text;
 if(calm()||!old){el.replaceChildren(s);return}
 [...el.children].slice(0,-1).forEach(x=>x.remove());
 old.setAttribute('aria-hidden','true');el.append(s);
 const o={duration:240,easing:'cubic-bezier(.23,1,.32,1)',fill:'both'};
 old.animate([{transform:'none',opacity:1},{transform:'translateY(-90%)',opacity:0}],o).onfinish=()=>old.remove();
 s.animate([{transform:'translateY(90%)',opacity:0},{transform:'none',opacity:1}],o);
}

// ---------- «Скачать» (компьютер) ----------
// ссылка настоящая: файл качает сам браузер, счётчик — hit.js
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('.get');if(!b)return;
 if(b.classList.contains('act')){e.preventDefault();return}
 const r=$('.roll',b),slot=b.closest('.buy')?.querySelector('.slot');
 b.classList.remove('done');b.classList.add('act');await wait(300);b.classList.add('done');roll(r,'Файл скачивается');
 slot&&slot.classList.add('got');
 await new Promise(r=>setTimeout(r,2600));b.classList.remove('act','done');roll(r,'Скачать бесплатно')});

// ---------- «Отправить ссылку на компьютер» (телефон) ----------
const sheet=document.createElement('dialog');sheet.className='sheet';sheet.setAttribute('aria-label','Отправить ссылку на компьютер');
sheet.innerHTML=`<div class="veil"></div><div class="card"><h2>Отправьте ссылку себе и откройте её на компьютере</h2>
<button class="x" type="button" aria-label="Закрыть"><svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
<div class="fly"><svg width="48" height="84" viewBox="0 0 48 84"><rect x="2" y="2" width="44" height="80" rx="9"/><path d="M19 75h10"/></svg><svg width="116" height="80" viewBox="0 0 116 80"><rect x="16" y="2" width="84" height="58" rx="6"/><path d="M2 74h112l-9-14H11z"/><path class="ok" d="m47 31 8 8 15-16" stroke-width="3"/></svg><span class="env"><svg viewBox="0 0 34 26"><path d="M2 3h30v20H2zM2 4l15 11L32 4"/></svg></span></div>
<div class="ways"><button type="button" class="main share"><svg class="ic" viewBox="0 0 24 24"><path d="M12 15V4m0 0L8 8m4-4 4 4M6 12H5v8h14v-8h-1"/></svg><span class="roll"><span>Выбрать, куда отправить</span></span></button>
<a class="mailto"><svg class="ic" viewBox="0 0 24 24"><path d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5"/></svg>Письмом на свою почту</a>
<button type="button" class="copy"><svg class="ic" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg><span class="roll"><span>Скопировать ссылку</span></span></button></div>
<p class="fine">Или наберите на компьютере <b>syroapps.com</b></p></div>`;
document.body.append(sheet);
const url=()=>'https://syroapps.com/#'+app;
let backTo;
function openSheet(from){backTo=from;const f=$('.fly',sheet);f.classList.remove('sent');roll($('.copy .roll',sheet),'Скопировать ссылку');
 $('.mailto',sheet).href=`mailto:?subject=${encodeURIComponent('SYRO '+P[app].n+' для Windows')}&body=${encodeURIComponent('Открыть на компьютере: '+url())}`;
 sheet.showModal();void sheet.offsetWidth;sheet.classList.add('on');setTimeout(fly,calm()?0:420)}
function closeSheet(){sheet.classList.remove('on');setTimeout(()=>{sheet.close();backTo&&backTo.focus({preventScroll:true})},calm()?0:260)}
function fly(){const f=$('.fly',sheet),e=$('.env',f);f.classList.remove('sent');if(calm()){f.classList.add('sent');return}
 const d=f.clientWidth*.68-7-34-41;
 e.animate([{transform:'none',opacity:1,easing:'cubic-bezier(.23,1,.32,1)'},{transform:'translate(-9px,3px) rotate(-6deg)',opacity:1,offset:.22,easing:'cubic-bezier(.77,0,.175,1)'},{transform:`translate(${d*.5}px,-46px) rotate(6deg)`,offset:.6,opacity:1,easing:'cubic-bezier(.23,1,.32,1)'},{transform:`translate(${d}px,-13px) scale(.6)`,opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>f.classList.add('sent')}
document.addEventListener('click',e=>{const b=e.target.closest('.send');if(b){if(b.dataset.k)app=b.dataset.k;openSheet(b)}});
$('.x',sheet).addEventListener('click',closeSheet);$('.veil',sheet).addEventListener('click',closeSheet);
sheet.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
$('.copy',sheet).addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(url())}catch(e){ok=false}
 roll($('.copy .roll',sheet),ok?'Ссылка скопирована':url().replace('https://',''))});
if(!navigator.share){$('.share',sheet).remove();$('.copy',sheet).classList.add('main')}
else $('.share',sheet).addEventListener('click',()=>{navigator.share({title:'SYRO '+P[app].n,text:'Открыть на компьютере',url:url()}).catch(()=>{})});

// ---------- тексты (с нынешнего сайта) ----------
const T={
halo:{h:'Всё нужное — в одном круге вокруг курсора',hint:'Нажмите на любой пункт',pr:249,x:'На рабочем столе нажмите колесо мыши.',p:[['Всё нужное — вокруг курсора','Нажмите колесо мыши на рабочем столе — круг откроется там, где курсор.'],['Открыть одним движением','Наведите и нажмите. Или зажмите колесо, потяните к пункту и отпустите.'],['Что угодно в меню','Программы, папки, файлы, сайты, разделы Windows.'],['Внешний вид — как вам нравится','Серые значки или всегда цветные. Три размера круга.'],['Настройка за минуту','Меняйте порядок пунктов, изменения применяются сразу.']],pro:[['Своё меню для каждого дела','До 5 меню, от 3 до 8 пунктов в каждом'],['Подменю','Пункт-папка открывает ещё один круг'],['Действия одним движением','Музыка, громкость, блокировка, скриншот']]},
aurora:{h:'Папки, которые находишь с первого взгляда',hint:'Выберите папку и цвет',pr:199,x:'Наведите на папку, зажмите Alt и нажмите колесо мыши.',p:[['Нужное видно с первого взгляда','Видео, фото, музыка, работа — у каждой папки свой цвет и значок.'],['Два движения','Наведите на папку, зажмите Alt и нажмите колесо мыши.'],['Подскажет сама','Aurora смотрит, что внутри папки, и предлагает подходящий набор.'],['11 цветов и 32 значка','Восемь готовых наборов — можно сразу для нескольких папок.'],['Вернуть как было — одна кнопка','Папка снова станет стандартной жёлтой.']],pro:[['Целый архив — за один раз','И все папки внутри — по содержимому'],['Любой цвет — не только 11','Палитра или код цвета, «Мои цвета» — до 10'],['Надпись, эмодзи или картинка','И 6 новых наборов по 6 значков']]},
pulsar:{h:'Календарь дел на каждый день',hint:'Нажмите на день или отметьте дело',pr:249,x:'Нажмите на день и впишите первое дело.',p:[['Месяц на одном экране','Все дела по дням, у каждого проекта свой цвет.'],['Задача за полминуты','Нажмите на день, напишите коротко, что сделать, и поставьте время.'],['День — в одном окне','Все задачи дня рядом. Сделали — отметьте.'],['Ничего не забудется','Напомнит заранее, а утром покажет, что сегодня по плану.'],['Свои проекты','«Работа», «Учёба», «Дом» — назовите как удобно; бесплатно до трёх.']],pro:[['Повторы и чек-листы','Любой ритм, пункты внутри задачи, проекты без лимита'],['Целый план — одним нажатием','Шаблоны: сохраните дни и ставьте с любой даты'],['Видно, как идут дела','Поиск, фильтр по проекту, статистика месяца']]},
nova:{h:'Фото с телефона и камеры открываются сразу',hint:'Нажмите на фото — приблизится',pr:199,x:'Откройте любое фото двойным щелчком.',p:[['HEIC с iPhone — двойным щелчком','Без конвертеров и расширений. А ещё RAW с камер, TIFF и все обычные форматы.'],['Вся папка — одной лентой','Стрелки листают фото. Нажмите на соседнее — Nova перелистнёт к нему.'],['Любая деталь — крупно','Колесо мыши приближает туда, где курсор.'],['Вся папка в JPG — за раз','Одно нажатие — и все HEIC сохраняются в JPG рядом. Оригиналы остаются.'],['Всё — с клавиатуры','Стрелки листают, R поворачивает, F — на весь экран.']],pro:[['Конвертер','JPG, PNG или WebP — сразу для всей папки'],['Отбор фото','Клавишами: оставить или в корзину'],['Слайд-шоу','На весь экран, в своём ритме или вперемешку']]},
vega:{h:'Файлы между iPhone и компьютером — одним движением',hint:'Смахните фото вверх',pr:249,x:'Наведите камеру iPhone на QR-код.',p:[['Смахнули вверх — и фото на компьютере','Без провода, облаков и пересылки самому себе.'],['С компьютера на телефон — бросьте в окно','Файл опустится на iPhone сверху. Нажмите «Сохранить».'],['Прилёт, на который приятно смотреть','Файл поднимается снизу экрана в синем свете и встаёт на место.'],['Подключить — один раз','Наведите камеру iPhone на QR-код и нажмите «Разрешить».'],['Только ваш Wi-Fi','Файлы идут напрямую по домашней сети — без интернета и чужих серверов.']],pro:[['Сканер документов','Лист камерой iPhone — ровный PDF на компьютере'],['Подпись пальцем','С прозрачным фоном — сразу в договор'],['Большой перенос','Сотни фото за раз, после обрыва — с того же места']]}};
const KEYS=Object.keys(P);
const cta=k=>`<button type="button" class="cta send" data-k="${k}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9.500 10h5m0 0-2-2m2 2-2 2"/></svg>Отправить ссылку на компьютер</button><a class="cta get" href="/files/SYRO-${P[k].n}-Setup.exe" download data-dl="${k}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19h14"/><path class="arrow" d="M12 4v11m0 0-4.500-4.500M12 15l4.500-4.500"/><path class="ok" d="m6 10 4.500 4.500L18 6"/></svg><span class="roll"><span>Скачать бесплатно</span></span></a>`;
const proCard=k=>`<section class="pro" aria-label="${P[k].n} Pro"><header>${P[k].n} Pro</header><ul>${T[k].pro.map(p=>`<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ul><footer><p><b>${T[k].pr} ₽</b><span>один раз, навсегда</span></p><a class="link" href="#pro-${k}">Что даёт Pro</a></footer></section>`;
const slot=k=>`<div class="slot">${proCard(k)}<section class="after pc-only" aria-live="polite"><h3>Файл скачивается. Что дальше</h3><ol><li>Откройте SYRO-${P[k].n}-Setup.exe.</li><li>Если Windows покажет предупреждение, нажмите «Подробнее», затем «Выполнить в любом случае».</li><li>${T[k].x}</li></ol><p class="love">Если ${P[k].n} пригодится, <a href="/support">поддержите SYRO</a>.</p></section></div>`;
const FACT='Бесплатно, без рекламы и регистрации. Для Windows 10 и 11.';
const soc=`<div class="soc">${SOC.map(s=>`<a target="_blank" rel="noopener" href="${s[0]}" aria-label="${s[1]}" title="${s[2]}">${s[3]}</a>`).join('')}</div>`;
const foot=`<div class="wrap"><span class="mail">hello@syroapps.com</span><a href="#buy">Pro и цены</a><a href="/terms.html">Условия покупки</a><a href="/privacy.html">Конфиденциальность</a><a href="/support">Поддержать SYRO</a><a href="https://boosty.to/syroapps" target="_blank" rel="noopener">Boosty</a><a href="https://t.me/syroapps_bot" target="_blank" rel="noopener">Бот SYRO</a>${soc}<span class="cp">© 2026 SYRO. Программы для Windows.</span></div>`;
$$('.foot').forEach(f=>f.innerHTML=foot);$$('.hbt').forEach(h=>h.insertAdjacentHTML('beforeend',soc));
function used(el){el.dispatchEvent(new Event('used',{bubbles:true}))}
// пункты описания: управляют живой сценой. follow — пункт включается сам, когда доходит до места чтения
function points(box,k,get,{follow}={}){
 box.innerHTML=T[k].p.map((p,i)=>`<button type="button" class="ptn" aria-pressed="false"><b>${p[0]}</b><span>${p[1]}</span></button>`).join('');
 const bs=$$('.ptn',box);let on=-1,lock=0,t;
 const go=i=>{if(i===on&&lock)return;on=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));get().run(i)};
 bs.forEach((b,i)=>b.onclick=()=>{lock=Date.now()+1500;on=-1;go(i)});
 let io;if(follow){io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&Date.now()>lock){const i=bs.indexOf(e.target);clearTimeout(t);t=setTimeout(()=>{if(i!==on&&Date.now()>lock)go(i)},160)}},{root:document,rootMargin:follow});bs.forEach(b=>io.observe(b))}
 return{go,clear(){on=-1;bs.forEach(b=>b.setAttribute('aria-pressed','false'))},stop(){io&&io.disconnect();clearTimeout(t)}}}
function hint(host,k){const h=document.createElement('p');h.className='hint';h.textContent=T[k].hint;host.append(h);host.addEventListener('used',()=>h.classList.add('gone'),{once:true});return h}
