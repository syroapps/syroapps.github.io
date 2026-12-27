// Окно «Что даёт Pro» и цены: те же тексты, картинки, цены и адреса покупки, что были на сайте.
// Открывается по нажатию и по адресам #buy, #pro, #pro-halo … (их открывают программы, бот и страницы покупки).
(function(){
 const d=document.createElement('dialog');d.className='pw';d.setAttribute('aria-label','Что даёт Pro');
 const X='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',tabs=[...KEYS,'all'];
 d.innerHTML=`<div class="veil"></div><div class="pb" tabindex="-1"><header><div class="ptabs" role="tablist" aria-label="Программы"><i aria-hidden="true"></i>${tabs.map(k=>`<button type="button" role="tab" data-v="${k}">${k==='all'?'Цены<span> от 199 ₽</span>':P[k].n}</button>`).join('')}</div><button type="button" class="px" aria-label="Закрыть">${X}</button></header><div class="pv0"></div></div>`;
 document.body.append(d);
 const body=$('.pv0',d),line=$('.ptabs i',d),phone=()=>innerWidth<900;let from,cur;
 const one=k=>{const q=PRO[k];return`<section class="po"><div class="pf"><h2>SYRO ${P[k].n} Pro</h2><div class="pfs">${q.f.map((f,i)=>`<button type="button" class="ptn" aria-pressed="${!i}" data-i="${i}"><b>${f[1]}</b><span>${f[2]}</span></button>`).join('')}</div></div><div class="psh"><img src="/${q.f[0][0]}" width="1600" height="1200" alt="SYRO ${P[k].n} Pro: ${f0(q)}"></div><div class="pbuy"><p class="pp"><b>${q.p}</b><span>${q.s}</span></p><a class="cta" href="/buy/${k}">Купить</a><p class="fine">${q.n} <a href="#buy">Как купить</a></p></div></section>`};
 const f0=q=>q.f[0][1];
 const all=()=>`<section class="pa"><h2>${ALL.h}</h2><p class="pl0">${ALL.l}</p><div class="pcs2">${ALL.c.map(c=>`<div class="pcd${c[0]}"><h3>${c[6]!=='all'?`<span class="pl">${sign(c[6])}</span>`:''}${c[1]}</h3><p class="pp"><b>${c[2]}</b><span>${c[3]}</span></p><p class="pt">${c[4]}</p><a class="cta" href="${c[5]}">Купить</a></div>`).join('')}</div><div class="phow"><h3>Как купить</h3><ol>${ALL.how.map(h=>`<li>${h}</li>`).join('')}</ol><p class="fine">${ALL.small}</p></div></section>`;
 function show(v){cur=v;$$('.ptabs button',d).forEach(b=>{const on=b.dataset.v===v;b.setAttribute('aria-selected',on);if(on){line.style.width=b.offsetWidth+'px';line.style.transform=`translateX(${b.offsetLeft}px)`;const t=b.parentNode;t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth/2,behavior:calm()?'instant':'smooth'})}});
  body.innerHTML=v==='all'?all():one(v);body.scrollTop=0;
  if(v!=='all'){const q=PRO[v],im=$('.psh img',body);q.f.slice(1).forEach(f=>{new Image().src='/'+f[0]});
   $$('.ptn',body).forEach(b=>b.onclick=()=>{$$('.ptn',body).forEach(x=>x.setAttribute('aria-pressed',x===b));const f=q.f[b.dataset.i];const n=im.cloneNode();n.src='/'+f[0];n.alt=`SYRO ${P[v].n} Pro: ${f[1]}`;const go=()=>{im.src=n.src;im.alt=n.alt;calm()||im.animate([{opacity:0,transform:'translateY(10px) scale(.985)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'})};n.decode?n.decode().then(go,go):go()})}}
 function open(v){if(v==='cur')v=app;if(d.open)return show(v);from=document.activeElement;d.showModal();show(v);void d.offsetWidth;d.classList.add('on');$('.pb',d).focus({preventScroll:true});if(phone())history.pushState({...history.state,pro:1},'')}
 function hide(){if(!d.open)return;d.classList.remove('on');setTimeout(()=>{d.close();from&&from.focus&&from.focus({preventScroll:true})},calm()?0:170)}
 const shut=()=>{if(history.state&&history.state.pro)history.back();else hide()};
 addEventListener('popstate',e=>{if(d.open&&!(e.state&&e.state.pro))hide()});
 $('.px',d).onclick=$('.veil',d).onclick=shut;d.addEventListener('cancel',e=>{e.preventDefault();shut()});
 $$('.ptabs button',d).forEach(b=>b.onclick=()=>show(b.dataset.v));
 $('.ptabs',d).onkeydown=e=>{const i=tabs.indexOf(cur),n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n===null)return;e.preventDefault();show(tabs[(n+6)%6]);$('.ptabs [aria-selected=true]',d).focus()};
 const fit=()=>{const b=$('.ptabs [aria-selected=true]',d);if(d.open&&b){line.style.width=b.offsetWidth+'px';line.style.transform=`translateX(${b.offsetLeft}px)`}};
 const ro=new ResizeObserver(fit);$$('.ptabs button',d).forEach(b=>ro.observe(b));document.fonts&&document.fonts.ready.then(fit);
 // true — адрес относится к окну Pro
 window.proHash=h=>{const m=/^#(buy|pro)(?:-(halo|aurora|pulsar|nova|vega))?$/.exec(h);if(!m)return false;open(m[1]==='buy'?'all':m[2]||'cur');return true};
 window.openPro=open;
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#buy"],a[href^="#pro"]');if(a&&!/^#programs/.test(a.getAttribute('href'))&&proHash(a.getAttribute('href')))e.preventDefault()});
})();
