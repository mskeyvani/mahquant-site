/* ============================================================
   MAHQuant — seasonal.js (v2)
   تقویم فصلیِ خودکار: برف کریسمس + گل نیلوفر نوروز + تزئین لوگو
   فقط روی صفحه‌ی اصلی (index.html) فعال است. کاملاً افزودنی.
   ✅ اصلاح: فونتِ یکسان در فارسی/انگلیسی + برفِ هوشمند (بعد از ۲۰ ثانیه بی‌حرکتی)
   ============================================================ */
(function(){
"use strict";

/* ── منطقِ تقویم (بدون وابستگی به کتابخانه) ── */
function season(){
  var n=new Date(), m=n.getMonth()+1, d=n.getDate(); // m: 1..12
  /* کریسمس/سال نو: 10 دسامبر تا 5 ژانویه */
  if((m===12&&d>=10)||(m===1&&d<=5)) return "christmas";
  /* نوروز: ~4 مارس تا 4 آوریل (معادل 15 اسفند تا 15 فروردین) */
  if((m===3&&d>=4)||(m===4&&d<=4)) return "nowruz";
  return null;
}

/* ── SVGها ── */
var SANTA_HAT='<svg class="mq-santa" viewBox="0 0 72 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
 '<defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d4d"/><stop offset="1" stop-color="#c81e1e"/></linearGradient></defs>'+
 '<path d="M8 46 Q12 10 50 8 Q66 8 66 18 Q66 28 46 33 Q24 38 14 48 Z" fill="url(#shg)"/>'+
 '<path d="M6 42 q3 -4 8 -3 q4 1 6 4 q4 -3 9 -2 q5 1 7 5 l-2 6 q-2 -4 -6 -4 q-4 0 -6 3 q-3 -3 -7 -3 q-5 0 -7 4 z" fill="#ffffff"/>'+
 '<circle cx="64" cy="16" r="8" fill="#ffffff"/>'+
 '<circle cx="64" cy="16" r="8" fill="none" stroke="#f0f0f0" stroke-width="1" opacity=".6"/>'+
 '</svg>';

var HAFTSIN='<svg class="mq-haftsin" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
 '<ellipse cx="32" cy="50" rx="26" ry="8" fill="#1e2538"/>'+
 '<ellipse cx="32" cy="48" rx="26" ry="8" fill="#2a3350"/>'+
 '<g stroke="#3ddc84" stroke-width="2.4" stroke-linecap="round" fill="none">'+
 '<path d="M32 46 C30 34 26 30 24 24"/><path d="M32 46 C32 34 32 28 32 22"/>'+
 '<path d="M32 46 C34 34 38 30 40 24"/><path d="M32 46 C28 36 22 34 18 30"/>'+
 '<path d="M32 46 C36 36 42 34 46 30"/></g>'+
 '<path d="M26 46 L38 46 L36 54 L28 54 Z" fill="#c99711"/>'+
 '<circle cx="14" cy="46" r="6" fill="#e23b3b"/>'+
 '<path d="M14 40 q2 -3 4 -2" stroke="#3ddc84" stroke-width="1.6" fill="none"/>'+
 '<g transform="translate(46,44)"><ellipse rx="6" ry="3.4" fill="#39d0d8"/>'+
 '<path d="M5 0 l4 -3 v6 z" fill="#39d0d8"/><circle cx="-2.5" cy="-.6" r=".8" fill="#0a0e1a"/></g>'+
 '</svg>';

var LOTUS='<svg viewBox="0 0 24 24" width="%S%" height="%S%"><defs><radialGradient id="lg"><stop offset="0%" stop-color="#7feaf0" stop-opacity=".9"/><stop offset="100%" stop-color="#39d0d8" stop-opacity=".5"/></radialGradient></defs><g fill="url(#lg)" opacity=".7"><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(51.4 12 12)"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(102.8 12 12)"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(154.2 12 12)"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(205.6 12 12)"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(257 12 12)"/><path d="M12 3 C8 3 8 12 12 12 C16 12 16 3 12 3 Z" transform="rotate(308.4 12 12)"/></g><circle cx="12" cy="12" r="2.2" fill="#d4af37" opacity=".8"/><circle cx="12" cy="12" r="1" fill="#f5e6a8" opacity=".9"/></svg>';

var SNOW_CHARS=['\u2744','\u2745','\u2746','\u2022'];

/* ── CSS (تزریقِ یک‌باره) ── */
function injectCSS(){
  var s=document.createElement("style");
  s.textContent=''
  +'.logo-link{position:relative;display:inline-flex;align-items:center}'           /* اطمینان از لنگر برای کلاه */
  +'.mq-santa{position:absolute;top:-16px;left:50%;transform:translateX(-46%) rotate(-8deg);width:44px;height:auto;z-index:6;filter:drop-shadow(0 3px 6px rgba(0,0,0,.45));pointer-events:none}'
  +'.mq-haftsin{width:46px;height:46px;flex:0 0 auto;margin-inline-end:10px;opacity:.95;pointer-events:none}'
  +'.logo-text{font-size:21px!important;line-height:1;letter-spacing:.5px}'          /* حلِ اختلافِ سایز فارسی/انگلیسی */
  +'[dir="rtl"] .logo-text{font-size:21px!important}'                               /* تأکید برای حالت فارسی */
  +'#mqSeasonField{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}'
  +'.mq-flake{position:absolute;top:-30px;color:var(--snow,#fff);text-shadow:0 0 6px rgba(255,255,255,.5);will-change:transform}'
  +'.mq-lotus{position:absolute;top:-30px;will-change:transform;animation:mqFall linear infinite;opacity:.55}'
  +'@keyframes mqFall{0%{transform:translateY(-30px) translateX(0) rotate(0);opacity:0}10%{opacity:.55}100%{transform:translateY(110vh) translateX(var(--sway)) rotate(220deg);opacity:0}}'
  +'@media(prefers-reduced-motion:reduce){.mq-lotus{animation:none!important;opacity:.5}}';
  document.head.appendChild(s);
}

/* ── ذرات: برف ── */
function spawnSnow(field,count){
  for(var i=0;i<count;i++){
    var f=document.createElement("div");
    f.className="mq-flake";
    f.textContent=SNOW_CHARS[Math.floor(Math.random()*SNOW_CHARS.length)];
    f.style.left=(Math.random()*100)+"vw";
    f.style.animation="fall linear infinite";
    f.style.animationDuration=(Math.random()*6+5)+"s";
    f.style.animationDelay=(-Math.random()*8)+"s";
    f.style.opacity=(Math.random()*0.6+0.35).toFixed(2);
    f.style.fontSize=(Math.random()*12+8)+"px";
    field.appendChild(f);
  }
}

/* ── ذرات: گل نیلوفر ── */
function spawnLotus(field,count){
  for(var i=0;i<count;i++){
    var d=document.createElement("div");
    d.className="mq-lotus";
    var sz=Math.floor(Math.random()*10+12);
    d.innerHTML=LOTUS.replace(/%S%/g,sz);
    d.style.left=(Math.random()*100)+"vw";
    d.style.setProperty("--sway",(Math.random()*40-20)+"px");
    d.style.animationDuration=(Math.random()*8+12)+"s";   /* خیلی آرام */
    d.style.animationDelay=(-Math.random()*15)+"s";
    field.appendChild(d);
  }
}

/* ── تزئینِ لوگو ── */
function decorateLogo(link,mode){
  if(!link) return;
  if(mode==="christmas"){
    if(!link.querySelector(".mq-santa")) link.insertAdjacentHTML("beforeend",SANTA_HAT);
  }else if(mode==="nowruz"){
    if(!link.parentNode.querySelector(".mq-haftsin")){
      link.insertAdjacentHTML("beforebegin",HAFTSIN);     /* بیرونِ گروه، سمتِ چپِ لوگو (LTR) */
    }
  }
}

/* ── مدیریتِ idle/resume برای برف (مثل pro.js قدیم) ── */
var snowBox=null, idleTimer=null;
function goIdle(){ if(snowBox) snowBox.classList.remove("paused"); }
function onActivity(){
  if(!snowBox) return;
  snowBox.classList.add("paused");
  if(idleTimer) clearTimeout(idleTimer);
  idleTimer=setTimeout(goIdle,20000);                     /* ۲۰ ثانیه بعد از آخرین حرکت */
}
function initSnowControl(){
  snowBox=document.getElementById("mqSeasonField");
  if(!snowBox) return;
  window.addEventListener("mousemove",onActivity,{passive:true});
  window.addEventListener("mousedown",onActivity,{passive:true});
  window.addEventListener("wheel",onActivity,{passive:true});
  window.addEventListener("touchstart",onActivity,{passive:true});
  window.addEventListener("keydown",onActivity);
  onActivity();                                           /* شروع با pause */
}

/* ── اجرای اصلی ── */
function init(){
  var mode=season();
  if(!mode) return;                                        /* خارج از بازه: هیچ کاری نکن */
  injectCSS();

  /* میدانِ ذرات */
  var field=document.getElementById("mqSeasonField");
  if(!field){ field=document.createElement("div"); field.id="mqSeasonField"; document.body.appendChild(field); }
  if(mode==="christmas") spawnSnow(field,45);
  else spawnLotus(field,16);                               /* گل‌ها کمتر و لطیف‌تر */

  /* لوگو: پیدا کردنِ لینکِ لوگو در نوبار */
  var link=document.querySelector("nav .logo-link")||document.querySelector(".logo-link");
  decorateLogo(link,mode);

  /* کنترلِ idle برای برف */
  if(mode==="christmas") initSnowControl();
}

if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init);
else init();
})();
