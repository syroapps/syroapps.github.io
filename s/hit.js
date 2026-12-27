// «Скачать»: файл — с самого сайта; счётчику SYRO — только название программы.
// Из России наш сервер без VPN не отвечает: тогда (и для российского часового пояса) сигнал идёт ещё и через Google.
(function(){
var A='https://api.syroapps.com/hit/',G='https://script.google.com/macros/s/AKfycbyALCSF9at4uKJZ8W-668XklWZ5wN8TxxV4IOQ5BZtv56HJuLBVcmuypaX6Oqd12CycQg/exec?p=/hit/';
var RU=/^(Europe\/(Moscow|Kaliningrad|Samara|Saratov|Volgograd|Astrakhan|Ulyanovsk|Kirov)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr))$/;
function ru(){try{return RU.test(Intl.DateTimeFormat().resolvedOptions().timeZone)?1:0}catch(e){return 0}}
function hit(app){
  var done=0,r=ru();
  function google(direct){if(done)return;done=1;if(direct&&!r)return;
    try{fetch(G+app,{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body:JSON.stringify({ua:navigator.userAgent,lang:navigator.language||'',ru:r,direct:direct,robot:navigator.webdriver?1:0})}).catch(function(){})}catch(e){}}
  setTimeout(function(){google(0)},7000);
  addEventListener('pagehide',function(){google(0)});
  try{fetch(A+app,{method:'POST',mode:'no-cors',credentials:'include',keepalive:true}).then(function(){google(1)},function(){google(0)})}catch(e){google(0)}
}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-dl]');if(a&&!e.defaultPrevented)hit(a.dataset.dl)});
})();
