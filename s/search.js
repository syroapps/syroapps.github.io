// Поиск по программам. Работает прямо в браузере: запрос никуда не отправляется.
// Строка: [программа, что показать (номер пункта 0–4, 'pro' или 'all'), подпись, слова, по которым ищут]
const FIND=[
['halo','all','Круговое меню по колесу мыши','halo хало гало круг круговое меню кольцо быстрый быстро запуск запускать ланчер launcher пуск ярлык ярлыки панель рабочий стол launch menu колесо колесико мышь мышка клик курсор программа открыть'],
['halo',0,'Всё нужное — вокруг курсора','ярлык ярлыки искать рабочий стол свернуть сворачивать окна колесо мышь курсор найти иконки значки порядок захламлен'],
['halo',1,'Открыть одним движением','запуск запустить быстро открыть программу приложение жест движение цифры клавиши'],
['halo',2,'Что угодно в меню','сайт сайты папка файл документы загрузки корзина параметры избранное закладки браузер игры'],
['halo',3,'Внешний вид — как вам нравится','размер цвет значки иконки серые цветные внешний вид оформление тема'],
['halo',4,'Настройка за минуту','настройка настроить порядок пункты поменять изменить'],
['halo','pro','Своё меню для каждого дела','несколько меню работа игры монтаж наборы профиль'],
['halo','pro','Подменю','подменю вложенное второй круг папка внутри'],
['halo','pro','Действия одним движением','громкость звук музыка пауза трек блокировка заблокировать сон скриншот снимок экрана spotify'],
['aurora','all','Цвет и значок для папок','aurora аврора папка папки цвет цветные покрасить раскрасить перекрасить окрасить иконка значок проводник windows складывать порядок folder color icon'],
['aurora',0,'Нужное видно с первого взгляда','найти папку быстро видеть отличать различать порядок навести организовать видео фото музыка работа'],
['aurora',1,'Два движения','alt колесо правая кнопка контекстное меню как покрасить'],
['aurora',2,'Подскажет сама','подсказка сама автоматически предложит набор содержимое'],
['aurora',3,'11 цветов и 32 значка','цвет цвета красный синий зеленый розовый фиолетовый черный белый палитра значки иконки набор'],
['aurora',4,'Вернуть как было — одна кнопка','вернуть сбросить отменить стандартная желтая убрать цвет обратно'],
['aurora','pro','Целый архив — за один раз','много папок сразу все папки внутри архив массово вложенные'],
['aurora','pro','Любой цвет — не только 11','свой цвет код hex палитра любой оттенок'],
['aurora','pro','Надпись, эмодзи или картинка','надпись текст эмодзи смайлик картинка своя иконка логотип буква'],
['pulsar','all','Календарь дел','pulsar пульсар календарь дела дело задача задачи план планы планер планировщик ежедневник органайзер список todo туду расписание заметки calendar task reminder'],
['pulsar',0,'Месяц на одном экране','месяц календарь декабрь январь обзор неделя даты'],
['pulsar',1,'Задача за полминуты','добавить задачу записать дело создать время событие встреча'],
['pulsar',2,'День — в одном окне','день сегодня список дел отметить сделано выполнено галочка'],
['pulsar',3,'Ничего не забудется','напоминание напомнить напоминалка напоминания забыть забываю уведомление будильник не забыть таймер день рождения оплатить лекарства'],
['pulsar',4,'Свои проекты','проект проекты работа учеба дом ремонт школа категории'],
['pulsar','pro','Повторы и чек-листы','повтор повторять каждый день неделю регулярно чеклист чек лист подзадачи привычка'],
['pulsar','pro','Целый план — одним нажатием','шаблон шаблоны план набор задач'],
['pulsar','pro','Видно, как идут дела','поиск фильтр статистика сколько сделал отчет'],
['pulsar','pro','Календарь — туда, где удобно','google гугл телефон печать распечатать экспорт ics выгрузить'],
['nova','all','Просмотр HEIC, TIFF и RAW','nova нова фото фотография фотографии фотки картинка картинки изображение снимок просмотр посмотреть смотреть просмотрщик галерея heic heif raw tiff tif cr3 nef arw dng webp avif png jpg jpeg gif photo viewer convert не открывается'],
['nova',0,'HEIC с iPhone — двойным щелчком','heic heif хеик хейк открыть открыть heic айфон iphone формат не открывается фото камера raw cr3 nef arw dng tiff расширение кодек'],
['nova',1,'Вся папка — одной лентой','листать папка лента следующее галерея просмотр много фото'],
['nova',2,'Любая деталь — крупно','приблизить увеличить зум zoom масштаб лупа крупно деталь'],
['nova',3,'Вся папка в JPG — за раз','jpg jpeg конвертер конвертировать конвертация перевести преобразовать превратить сохранить heic в jpg джипег из heic формат'],
['nova',4,'Всё — с клавиатуры','клавиши клавиатура горячие стрелки повернуть поворот весь экран'],
['nova','pro','Конвертер','конвертер png webp размер уменьшить сжать переименовать качество пакетно'],
['nova','pro','Отбор фото','отбор отобрать выбрать лучшие удалить лишние разобрать фото корзина'],
['nova','pro','Сведения о фото','сведения exif метаданные геолокация место съемки камера дата убрать данные'],
['nova','pro','Слайд-шоу','слайдшоу слайд шоу презентация показ телевизор'],
['vega','all','Файлы с iPhone на ПК и обратно','vega вега айфон iphone телефон файл файлы передать передача перекинуть скинуть перенести отправить закинуть переслать компьютер пк ноутбук airdrop аирдроп эйрдроп wifi вайфай без провода кабель transfer scan'],
['vega',0,'Смахнули вверх — и фото на компьютере','фото видео с телефона айфон iphone на компьютер пк скинуть перекинуть перенести без провода кабеля usb облако telegram'],
['vega',1,'С компьютера на телефон — бросьте в окно','с компьютера на телефон айфон отправить файл пк обратно'],
['vega',2,'Прилёт, на который приятно смотреть','прилет анимация'],
['vega',3,'Подключить — один раз','подключить подключение qr код камера соединить связать'],
['vega',4,'Только ваш Wi-Fi','wifi вайфай сеть безопасность без интернета приватность локальная'],
['vega','pro','Сканер документов','сканер сканировать скан отсканировать документ документы лист паспорт pdf пдф бумага'],
['vega','pro','Подпись пальцем','подпись подписать договор пальцем роспись электронная'],
['vega','pro','Голос и общий буфер','голос диктовка диктовать надиктовать буфер обмена копировать вставить текст ссылка'],
['vega','pro','Большой перенос','много фото сотни все фото сразу обрыв докачка большие файлы']];
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/wi-?fi/g,'wifi').replace(/[^a-zа-я0-9]+/g,' ').trim();
const stem=w=>{if(w.length<5||/[a-z0-9]/.test(w))return w;if(/[бвгджзклмнпрстфхцчшщ]ок$/.test(w))return w.slice(0,-2)+'к';const r=w.replace(/(иями|ями|ами|ого|его|ому|ему|ыми|ими|ать|ять|ить|еть|уть|ешь|ишь|ет|ит|ют|ят|ов|ев|ей|ой|ый|ий|ая|яя|ое|ее|ые|ие|ую|юю|ам|ям|ах|ях|ом|ем|ым|им|ых|их|а|я|ы|и|у|ю|е|о|ь)$/,'');return r.length>2?r:w};
const SKIP=new Set('как для на в во с со из и или по не что чтобы мне нужно надо хочу где можно это к от до за у о об бы ли the to программа программу программы программка приложение утилита syro windows виндовс виндоус винда скачать бесплатно'.split(' '));
const SOFT=new Set(['открыт','открыва','сдела','найт','быстр','удобн','комп','компьютер','пк','папк','фото','файл','телефон','сраз','все','мног'].map(x=>x));
function near(a,b,m){if(Math.abs(a.length-b.length)>m)return false;let p=Array.from({length:b.length+1},(_,i)=>i),pp;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(pp&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}pp=p;p=c}return p[b.length]<=m}
function hit(t,k){if(k===t)return 3;if(k.startsWith(t))return t.length<2?0:2.3;if(k.length>3&&t.startsWith(k)&&t.length-k.length<4)return 1.8;if(t.length>3&&k.length>3&&near(t,k.slice(0,t.length+1),t.length>6?2:1))return 1.2;if(t.length>3&&k.length>3&&near(t,k,t.length>6?2:1))return 1.2;return 0}
const IDX=FIND.map(([k,at,label,words])=>({k,at,label,w:[...new Set(norm(words+(at==='pro'?' pro про платно':'')).split(' ').map(stem))],l:norm(label).split(' ').filter(x=>!SKIP.has(x)).map(stem)}));
const EN="qwertyuiop[]asdfghjkl;'zxcvbnm,.`",RU='йцукенгшщзхъфывапролджэячсмитьбюё';
const flip=q=>{const a=/[a-z]/.test(q)?EN:RU,b=a===EN?RU:EN;return[...q].map(c=>{const i=a.indexOf(c);return i<0?c:b[i]}).join('')};
// каждая программа попадает в ответ один раз — своей самой подходящей строкой
function look(q){const ts=norm(q).split(' ').filter(x=>x&&!SKIP.has(x)).map(stem);if(!ts.length)return[];
 const out=[];for(const e of IDX){let s=0,n=0,hard=0;for(const t of ts){let b=0;for(const w of e.l)b=Math.max(b,hit(t,w)*1.15);for(const w of e.w)b=Math.max(b,hit(t,w));const soft=SOFT.has(t)&&ts.length>1;if(b){n++;if(!soft)hard++;s+=b*(soft?.45:1)}else s-=soft?.2:1.1}
  if(s>1&&n>=ts.length/2&&(hard||ts.every(t=>SOFT.has(t))))out.push({...e,s:s+(e.at==='all'?(ts.length>1?-.2:.6):e.at==='pro'?-.15:0)})}
 out.sort((a,b)=>b.s-a.s);const best=out[0]?out[0].s:0,c={};return out.filter(e=>e.s>best*.5&&!c[e.k]&&(c[e.k]=1))}
function search(q){let r=look(q);if(!r.length||r[0].s<1.5){const f=look(flip(q.toLowerCase()));if(f.length&&(!r.length||f[0].s>r[0].s+.5))r=f}return r}
if(typeof module!=='undefined')module.exports={search};
else{
const TRY=['открыть heic','цвет папки','напоминания','фото с айфона','быстрый запуск','скан в pdf'];
const dlg=document.createElement('dialog');dlg.className='find';dlg.setAttribute('aria-label','Поиск программы');
dlg.innerHTML=`<div class="veil"></div><div class="fb"><div class="fi"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></svg><input type="text" inputmode="search" enterkeyhint="go" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Что нужно сделать?" aria-label="Что нужно сделать?" role="combobox" aria-expanded="true" aria-controls="fr" aria-autocomplete="list"><button type="button" class="fx" aria-label="Закрыть поиск"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="ft"></div><p class="fm" role="status"></p><ul id="fr" role="listbox" aria-label="Найдено"></ul></div>`;
document.body.append(dlg);
const inp=$('input',dlg),ul=$('ul',dlg),fm=$('.fm',dlg),ft=$('.ft',dlg);let res=[],sel=0,from;
const ALLP=KEYS.map(k=>({...IDX.find(e=>e.k===k&&e.at==='all')}));
// подчёркиваем в подписи то, что совпало
function mark(label,q){const ts=[...norm(q).split(' '),...norm(flip(q.toLowerCase())).split(' ')].filter(x=>x.length>1&&!SKIP.has(x)).map(stem);const f=document.createDocumentFragment();
 label.split(/(\s+)/).forEach(w=>{const s=stem(norm(w).split(' ')[0]||'');if(s.length>1&&ts.some(t=>hit(t,s)>1.5)){const m=document.createElement('mark');m.textContent=w;f.append(m)}else f.append(w)});return f}
function draw(){const q=inp.value.trim();const found=q?search(q):[];res=found.length?found:ALLP;sel=0;ft.hidden=!!q;
 fm.replaceChildren();if(norm(q).length>2&&!found.length){fm.append('Такого наши программы пока не умеют. Напишите нам, чего не хватает: ');const b=document.createElement('b');b.textContent='hello@syroapps.com';fm.append(b)}fm.hidden=!(norm(q).length>2&&!found.length);
 ul.replaceChildren(...res.map((e,i)=>{const l=document.createElement('li');l.id='fr'+i;l.setAttribute('role','option');l.innerHTML=`<span class="pl">${sign(e.k)}</span><span class="tx"><b>${P[e.k].n}</b><span></span></span>`;
  const t=$('.tx span',l);t.append(mark(e.label,q));if(e.at==='pro'){const m=document.createElement('em');m.textContent='Pro';t.append(' ',m)}l.onclick=()=>pick(i);l.onpointermove=()=>{if(sel!==i){sel=i;foc()}};return l}));foc()}
function foc(){[...ul.children].forEach((l,i)=>l.setAttribute('aria-selected',i===sel));inp.setAttribute('aria-activedescendant','fr'+sel);ul.children[sel]&&ul.children[sel].scrollIntoView({block:'nearest'})}
function pick(i){const e=res[i];if(!e)return;hideFind(true);goTo(e.k,e.at)}
function showFind(btn,key){if(dlg.open)return;from=btn;inp.value='';draw();dlg.classList.toggle('now',!!key);dlg.showModal();inp.focus();void dlg.offsetWidth;dlg.classList.add('on')}
function hideFind(chosen){dlg.classList.remove('on');const end=()=>{dlg.close();if(!chosen&&from)from.focus({preventScroll:true})};chosen||calm()||dlg.classList.contains('now')?end():setTimeout(end,150)}
ft.append(...TRY.map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{inp.value=t;draw();inp.focus()};return b}));
inp.oninput=draw;$('.fx',dlg).onclick=()=>hideFind();$('.veil',dlg).onclick=()=>hideFind();dlg.addEventListener('cancel',e=>{e.preventDefault();hideFind()});
inp.onkeydown=e=>{const d=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(d){e.preventDefault();sel=(sel+d+res.length)%res.length;foc()}else if(e.key==='Enter'){e.preventDefault();inp.value.trim()&&!fm.hidden?0:pick(sel)}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='л')||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){if($('dialog[open]')&&!dlg.open)return;e.preventDefault();showFind(null,true)}});
window.showFind=showFind;
}
