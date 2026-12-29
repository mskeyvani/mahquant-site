/* MAHQuant — enhance.js : منوی موبایل، نوار آمار، پیشرفت اسکرول، دکمه بالا، هایلایت منو */
(function(){
'use strict';
function lang(){ return localStorage.getItem('MAHQ_LANG')||'en'; }
function el(id){ return document.getElementById(id); }

function init(){
  var nav=document.querySelector('nav');
  var tools=document.querySelector('.tools');
  var heroC=document.querySelector('.hero .container');
  if(!nav||!tools||!heroC) return;

  var css=document.createElement('style');
  css.textContent='.menu-btn{display:none;align-items:center;justify-content:center}'
   +'.mobile-menu{position:fixed;left:0;right:0;background:var(--bg);border-bottom:1px solid var(--border);z-index:98;display:none;flex-direction:column;padding:8px 24px 14px;box-shadow:0 18px 40px rgba(0,0,0,.45)}'
   +'.mobile-menu.open{display:flex}'
   +'.mobile-menu a{padding:13px 6px;font-size:15px;font-weight:600;color:var(--text);border-bottom:1px solid var(--border)}'
   +'.mobile-menu a:last-child{border-bottom:none}'
   +'.mobile-menu a:hover{color:var(--gold)}'
   +'.stat-strip{display:flex;justify-content:center;align-items:stretch;margin-top:48px;flex-wrap:wrap;row-gap:14px}'
   +'.stat-item{padding:0 30px;text-align:center}'
   +'.stat-item .v{font-size:24px;font-weight:800;color:var(--gold);line-height:1.3}'
   +'.stat-item .l{font-size:12.5px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-top:2px}'
   +'.stat-div{width:1px;align-self:stretch;background:linear-gradient(180deg,transparent,var(--gold) 50%,transparent);opacity:.55}'
   +'#scrollProgress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,var(--gold),#f5e6a8);z-index:1002;pointer-events:none}'
   +'#toTop{position:fixed;bottom:22px;inset-inline-end:22px;width:44px;height:44px;border-radius:12px;background:var(--card);border:1px solid var(--border);color:var(--gold);cursor:pointer;display:none;align-items:center;justify-content:center;z-index:999;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:border-color .2s,transform .2s}'
   +'#toTop.show{display:flex}'
   +'#toTop:hover{border-color:var(--gold);transform:translateY(-3px)}'
   +'.nav-links a.nav-active{color:var(--gold)}'
   +'@media(max-width:820px){.menu-btn{display:inline-flex}.stat-item{padding:0 16px}.stat-item .v{font-size:19px}.stat-strip{margin-top:34px}}';
  document.head.appendChild(css);

  /* ---------- 1) منوی موبایل ---------- */
  var ICO_MENU='<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>';
  var ICO_X='<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg>';
  var menuBtn=document.createElement('button');
  menuBtn.className='tbtn menu-btn'; menuBtn.id='menuBtn';
  menuBtn.setAttribute('aria-label','Menu');
  menuBtn.innerHTML=ICO_MENU;
  tools.insertBefore(menuBtn, tools.firstChild);
  var mm=document.createElement('div'); mm.className='mobile-menu'; mm.id='mobileMenu';
  document.body.appendChild(mm);
  function placeMenu(){ mm.style.top=nav.getBoundingClientRect().bottom+'px'; }
  function buildMenu(){
    var links=document.querySelectorAll('.nav-links a'), h='';
    for(var i=0;i<links.length;i++) h+='<a href="'+links[i].getAttribute('href')+'">'+links[i].textContent+'</a>';
    mm.innerHTML=h;
    mm.setAttribute('dir', document.documentElement.dir||'ltr');
  }
  function closeMenu(){ mm.classList.remove('open'); menuBtn.innerHTML=ICO_MENU; }
  menuBtn.addEventListener('click',function(e){
    e.stopPropagation();
    if(mm.classList.contains('open')){ closeMenu(); return; }
    buildMenu(); placeMenu(); mm.classList.add('open'); menuBtn.innerHTML=ICO_X;
  });
  mm.addEventListener('click',function(e){ if(e.target.tagName==='A') closeMenu(); });
  document.addEventListener('click',function(e){
    if(mm.classList.contains('open') && !mm.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeMenu(); });
  window.addEventListener('resize',function(){
    if(window.innerWidth>820) closeMenu();
    else if(mm.classList.contains('open')) placeMenu();
  });

   /* ---------- 1.5) لید انگلیسیِ فشرده در موبایل (دوخطی) ---------- */
  var leadEl=document.querySelector('.hero p.lead');
  var LEAD_FULL_EN="We are a specialized research and development studio dedicated to building professional-grade tools for traders, quantitative analysts, and systematic investors.";
  var LEAD_SHORT_EN="Professional-grade tools for traders, quantitative analysts & systematic investors.";
  var mqNarrow=window.matchMedia('(max-width:640px)');
  function fixLead(){
    if(!leadEl||lang()!=='en') return;
    var want=mqNarrow.matches?LEAD_SHORT_EN:LEAD_FULL_EN;
    if(leadEl.textContent!==want) leadEl.textContent=want;
  }
  if(mqNarrow.addEventListener) mqNarrow.addEventListener('change',fixLead);
  else if(mqNarrow.addListener) mqNarrow.addListener(fixLead);
  fixLead();

  /* ---------- 2) نوار آمار واقعی ---------- */
  var strip=document.createElement('div'); strip.className='stat-strip';
  heroC.appendChild(strip);
  function renderStats(){
    var fa=(lang()==='fa');
    var items=[
      {v:fa?'۲۰۲۵':'2025', l:fa?'سال تأسیس':'Founded'},
      {v:fa?'۱۴':'14',     l:fa?'محصول':'Products'},
      {v:fa?'۷':'7',       l:fa?'راهنما':'Guides'},
      {v:'MT5 + TV',       l:fa?'پلتفرم':'Platforms'}
    ];
    var h='';
    for(var i=0;i<items.length;i++){
      if(i) h+='<div class="stat-div"></div>';
      h+='<div class="stat-item"><div class="v">'+items[i].v+'</div><div class="l">'+items[i].l+'</div></div>';
    }
    strip.innerHTML=h;
    var tt=el('toTop'); if(tt) tt.title=fa?'بازگشت به بالا':'Back to top';
  }

  /* ---------- 3) پیشرفت اسکرول + دکمه بالا ---------- */
  var prog=document.createElement('div'); prog.id='scrollProgress'; document.body.appendChild(prog);
  var toTop=document.createElement('button'); toTop.id='toTop';
  toTop.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 5l-7 7 1.4 1.4L11 8.8V19h2V8.8l4.6 4.6L18 12z"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  renderStats();

  /* ---------- 4) هایلایت بخش فعال (Scrollspy) ---------- */
  var spyIds=['home','products','paid','blog','contact'];
  var spyLinks={};
  var nl=document.querySelectorAll('.nav-links a');
  for(var i=0;i<nl.length;i++){
    var href=nl[i].getAttribute('href')||'';
    if(href.charAt(0)==='#') spyLinks[href.substring(1)]=nl[i];
  }
  var ticking=false;
  function onScroll(){
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      var y=window.scrollY||document.documentElement.scrollTop;
      var max=document.documentElement.scrollHeight-window.innerHeight;
      prog.style.width=(max>0?(y/max*100):0)+'%';
      if(y>600) toTop.classList.add('show'); else toTop.classList.remove('show');
      var pos=y+130, active='home';
      for(var s=0;s<spyIds.length;s++){
        var sec=el(spyIds[s]);
        if(sec && sec.offsetTop<=pos) active=spyIds[s];
      }
      for(var k in spyLinks) spyLinks[k].classList.toggle('nav-active', k===active);
      if(mm.classList.contains('open')) placeMenu();
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  /* هماهنگی با سوییچ زبان */
  var lb=el('langBtn');
  if(lb) lb.addEventListener('click',function(){
    setTimeout(function(){ renderStats(); fixLead(); if(mm.classList.contains('open')) buildMenu(); },0);
  });
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
