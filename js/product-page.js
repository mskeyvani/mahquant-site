/* موتور صفحه‌های محصول — محتوا از PCONTENT، قالب مشترک */
(function(){
"use strict";
var CFG=window.MQ_PRODUCT_CFG||{};
var C=(window.PCONTENT||{})[CFG.id]||{};
function $(i){return document.getElementById(i);}
function isFa(){return document.documentElement.classList.contains('fa');}
function L(o){if(!o)return '';return isFa()?(o.fa||o.en||''):(o.en||o.fa||'');}
function t(k){return CH[isFa()?'fa':'en'][k]||'';}

var CH={
en:{home:"Home",products:"Products",copy:"Copy link",copied:"Link copied ✓",feat:"Key features",vid:"Videos & tutorials",
 tv:"View on TradingView →",tvnote:"Official script page with live chart and community comments.",guide:"Deep-dive guide",
 sup:"Questions? We answer within 48 business hours.",supMail:"Email support",supTg:"Telegram support",
 portal:"My Licenses",buy:"Purchase",guides:"Guides"},
fa:{home:"خانه",products:"محصولات",copy:"کپی لینک",copied:"لینک کپی شد ✓",feat:"قابلیت‌های کلیدی",vid:"ویدیوها و آموزش‌ها",
 tv:"مشاهده در تریدینگ‌ویو ←",tvnote:"صفحه‌ی رسمی اسکریپت با چارت زنده و کامنت‌های جامعه.",guide:"راهنمای تخصصی",
 sup:"سؤالی دارید؟ حداکثر ظرف ۴۸ ساعت کاری پاسخ می‌دهیم.",supMail:"ایمیل پشتیبانی",supTg:"پشتیبانی تلگرام",
 portal:"لایسنس‌های من",buy:"خرید",guides:"راهنماها"}
};

var ICONS={
panel:'<rect x="30" y="30" width="130" height="120" rx="10" fill="none" stroke="var(--gold)" stroke-width="4"/><line x1="30" y1="62" x2="160" y2="62" stroke="var(--gold)" stroke-width="3"/><rect x="44" y="76" width="46" height="26" rx="5" fill="var(--bull)" opacity=".8"/><rect x="100" y="76" width="46" height="26" rx="5" fill="var(--bear)" opacity=".8"/><rect x="44" y="112" width="102" height="22" rx="5" fill="var(--cyan)" opacity=".7"/>',
signal:'<path d="M25 120h30l14-50 18 80 16-60 12 30h50" stroke="var(--bull)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="165" cy="120" r="6" fill="var(--gold)"/>',
renko:'<rect x="34" y="120" width="26" height="26" rx="3" fill="var(--bull)"/><rect x="62" y="94" width="26" height="26" rx="3" fill="var(--bull)"/><rect x="90" y="68" width="26" height="26" rx="3" fill="var(--bull)"/><rect x="118" y="94" width="26" height="26" rx="3" fill="var(--bear)"/><line x1="131" y1="92" x2="131" y2="60" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/>',
fractal:'<path d="M60 110 95 50l35 60z" fill="none" stroke="var(--bull)" stroke-width="4" stroke-linejoin="round"/><path d="M60 80 95 140l35-60z" fill="none" stroke="var(--bear)" stroke-width="4" stroke-linejoin="round" opacity=".7"/>',
zones:'<rect x="25" y="34" width="140" height="30" rx="6" fill="var(--bear)" opacity=".3"/><rect x="25" y="116" width="140" height="30" rx="6" fill="var(--bull)" opacity=".3"/><path d="M35 116 70 92 100 104 130 62 155 74" stroke="var(--gold)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
clock:'<circle cx="95" cy="90" r="56" fill="none" stroke="var(--cyan)" stroke-width="4"/><path d="M95 56v34l26 16" stroke="var(--gold)" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="95" cy="90" r="5" fill="var(--gold)"/>',
levels:'<path d="M30 50h130M30 90h130M30 130h130" stroke="var(--gold)" stroke-width="3.5" stroke-linecap="round"/><path d="M60 70v-12m0 0-6 6m6-6 6 6M130 110v12m0 0-6-6m6 6 6-6" stroke="var(--cyan)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
diverg:'<path d="M30 130 70 100l40 20 50-40" stroke="var(--gold)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 70 70 95l40-25 50 45" stroke="var(--violet)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6"/>',
strat:'<rect x="45" y="70" width="18" height="46" rx="3" fill="var(--bull)"/><rect x="86" y="50" width="18" height="46" rx="3" fill="var(--bull)" opacity=".8"/><rect x="127" y="84" width="18" height="46" rx="3" fill="var(--bear)"/><rect x="80" y="104" width="30" height="18" rx="4" fill="none" stroke="var(--amber)" stroke-width="2.5" stroke-dasharray="5 4"/>',
rainbow:'<path d="M35 140a60 60 0 0 1 120 0" fill="none" stroke="var(--bear)" stroke-width="6" stroke-linecap="round"/><path d="M50 140a45 45 0 0 1 90 0" fill="none" stroke="var(--amber)" stroke-width="6" stroke-linecap="round"/><path d="M65 140a30 30 0 0 1 60 0" fill="none" stroke="var(--bull)" stroke-width="6" stroke-linecap="round"/>',
edge:'<path d="M30 140 70 100l26 22 40-52 24 18" stroke="var(--bull)" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 68v-24m0 0h-14m14 0-5 6m5-6-5-6" stroke="var(--gold)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(14 160 56)"/>',
whale:'<path d="M25 110c18-16 34 16 52 0s34 16 52 0 34 16 46 4" stroke="var(--cyan)" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="95" cy="62" r="16" fill="var(--gold)" opacity=".9"/><path d="M95 46v-14m0 0-7 8m7-8 7 8" stroke="var(--gold)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
btc:'<circle cx="95" cy="90" r="55" fill="none" stroke="var(--gold)" stroke-width="5"/><text x="95" y="112" text-anchor="middle" font-size="58" font-weight="800" fill="var(--gold)" font-family="Inter,sans-serif">₿</text>'
};
function icon(k){return '<svg viewBox="0 0 190 180" fill="none" aria-hidden="true">'+(ICONS[k]||ICONS.panel)+'</svg>';}

var LINK_SVG='<svg viewBox="0 0 24 24" width="13" height="13"><path fill="currentColor" d="M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"/></svg>';

function ctasHTML(){
  var h='',arr=C.ctas||[];
  for(var i=0;i<arr.length;i++){
    var c=arr[i],ext=/^https?:/.test(c.href);
    h+='<a class="btn-'+(c.kind||'gold')+'" href="'+c.href+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+(isFa()?c.fa:c.en)+'</a>';
  }
  return h;
}

function renderHero(){
  var h='<div class="p-hero-in">'
   +'<div class="crumbs ent"><a href="/">'+t('home')+'</a><span>/</span><a href="/index.html#products">'+t('products')+'</a><span>/</span><b>'+L(C.name)+'</b></div>'
   +'<div class="p-hero-grid"><div>'
   +'<span class="kicker ent d1"><i></i>'+L(C.tag)+'</span>'
   +'<h1 class="ent d2">'+L(C.name)+(C.badge?' <span class="pbadge'+(C.badgeKind==='paid'?' paid':'')+'">'+L(C.badge)+'</span>':'')+'</h1>'
   +'<p class="stand ent d3">'+L(C.tagline)+'</p>'
   +'<div class="p-ctas ent d4">'+ctasHTML()+'</div>'
   +'<div class="p-meta ent d4">'+(C.price?'<span class="chip price">'+L(C.price)+'</span>':'')
   +'<button class="copybtn" id="copyLink" type="button">'+LINK_SVG+t('copy')+'</button></div>'
   +'</div><div class="p-art ent d3">'+icon(CFG.icon||'panel')+'</div></div></div>';
  $('pHero').innerHTML=h;
  var cb=$('copyLink');
  if(cb) cb.addEventListener('click',copyLink);
}

function renderMain(){
  var m='',i;
  if(C.features&&C.features.length){
    m+='<section class="p-sec rv"><h2>'+t('feat')+'</h2><div class="p-feats">';
    for(i=0;i<C.features.length;i++) m+='<div class="p-feat"><i>'+((isFa()?faDigits(i+1):String(i+1)))+'</i><p>'+L(C.features[i])+'</p></div>';
    m+='</div></section>';
  }
  var secs=C.sections||[];
  for(i=0;i<secs.length;i++){
    var s=secs[i];
    m+='<section class="p-sec rv"><h2>'+L(s.h)+'</h2><p>'+L(s.p)+'</p>';
    if(s.list&&s.list.length){ m+='<ul>'; for(var j=0;j<s.list.length;j++) m+='<li>'+L(s.list[j])+'</li>'; m+='</ul>'; }
    m+='</section>';
  }
  if(C.videos&&C.videos.length){
    m+='<section class="p-sec rv"><h2>'+t('vid')+'</h2>'
     +'<div class="p-video"><iframe src="https://www.youtube-nocookie.com/embed/'+C.videos[0].yt+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="'+L(C.name)+'"></iframe></div>';
    if(C.videos.length>1){
      m+='<div class="p-vidbtns">';
      for(i=1;i<C.videos.length;i++) m+='<a class="btn-line" href="https://www.youtube.com/watch?v='+C.videos[i].yt+'" target="_blank" rel="noopener">'+(isFa()?C.videos[i].fa:C.videos[i].en)+'</a>';
      m+='</div>';
    }
    m+='</section>';
  }
  if(C.tv){
    m+='<section class="p-sec rv"><div class="p-tv"><div><b>'+L(C.name)+'</b><p>'+t('tvnote')+'</p></div>'
     +'<a class="btn-gold" href="'+C.tv+'" target="_blank" rel="noopener">'+t('tv')+'</a></div></section>';
  }
  if(C.guide){
    m+='<a class="p-guide rv" href="'+C.guide.href+'"><span>'+t('guide')+'</span><b>'+(isFa()?C.guide.fa:C.guide.en)+(isFa()?' ←':' →')+'</b></a>';
  }
  m+='<section class="p-sup rv"><p>'+t('sup')+'</p><div>'
   +'<a href="mailto:mahquant.trading@gmail.com">'+t('supMail')+'</a>'
   +'<a href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener">'+t('supTg')+'</a></div></section>';
  $('pMain').innerHTML=m;
  revealWatch();
}

function faDigits(n){return String(n).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];});}

function applyChrome(){
  var nc=$('navCta'),first=(C.ctas&&C.ctas[0])||null;
  if(nc&&first){ nc.href=first.href; if(/^https?:/.test(first.href)){nc.target='_blank';nc.rel='noopener';} nc.textContent=isFa()?first.fa:first.en; }
  $('langBtn').textContent=isFa()?'EN':'فا';
  var y=new Date().getFullYear(),r=(y<=2025)?'2025':('2025–'+y);
  var yr=$('yr'); if(yr) yr.textContent=isFa()?r.replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):r;
  document.title=L(C.name)+' — MAHQuant';
  var md=document.querySelector('meta[name="description"]');
  if(md&&C.tagline) md.setAttribute('content',L(C.tagline));
}

var toastTm=null;
function toast(m){var tt=$('toast');if(!tt)return;tt.textContent=m;tt.classList.add('show');if(toastTm)clearTimeout(toastTm);toastTm=setTimeout(function(){tt.classList.remove('show');},1700);}
function copyLink(){
  var u=CFG.canon||location.href;
  function ok(){toast(t('copied'));}
  function fb(){var ta=document.createElement('textarea');ta.value=u;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(ta);}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,fb);else fb();
}

var ro=null;
function revealWatch(){
  var items=document.querySelectorAll('.rv:not(.in)');
  if(!('IntersectionObserver' in window)){for(var i=0;i<items.length;i++)items[i].classList.add('in');return;}
  if(!ro)ro=new IntersectionObserver(function(en){for(var i=0;i<en.length;i++)if(en[i].isIntersecting){en[i].target.classList.add('in');ro.unobserve(en[i].target);}},{threshold:.08});
  for(var j=0;j<items.length;j++)if(items[j].offsetParent!==null)ro.observe(items[j]);
}
function onScroll(){
  var h=document.documentElement;
  var tt=$('toTop'); if(tt) tt.classList.toggle('show',(h.scrollTop||0)>500);
}

function boot(){
  renderHero();
  renderMain();
  applyChrome();
  onScroll();
  $('langBtn').addEventListener('click',function(){
    var fa=!isFa();
    document.documentElement.classList.toggle('fa',fa);
    document.documentElement.lang=fa?'fa':'en';
    document.documentElement.dir=fa?'rtl':'ltr';
    try{localStorage.setItem('MAHQ_LANG',fa?'fa':'en');}catch(e){}
    renderHero();renderMain();applyChrome();
  });
  $('themeBtn').addEventListener('click',function(){
    var light=!document.documentElement.classList.contains('light');
    document.documentElement.classList.toggle('light',light);
    try{localStorage.setItem('MAHQ_THEME',light?'light':'dark');}catch(e){}
    $('themeBtn').textContent=light?'☾':'☀';
  });
  $('themeBtn').textContent=document.documentElement.classList.contains('light')?'☾':'☀';
  $('toTop').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  window.addEventListener('scroll',onScroll,{passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
