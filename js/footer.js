/* MAHQuant — rich bilingual footer */
(function(){
  'use strict';
  var css=document.createElement('style');
  css.textContent='.foot-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:28px;margin:30px 0 10px;text-align:start}'
   +'.foot-col h3{color:var(--gold);font-size:13px;margin-bottom:12px;letter-spacing:1.5px;text-transform:uppercase}'
   +'.foot-col a{display:block;color:var(--muted);font-size:14px;margin-bottom:9px;transition:color .2s}'
   +'.foot-col a:hover{color:var(--gold)}'
   +'.foot-social{display:flex;gap:14px;flex-wrap:wrap}'
   +'.foot-social a{color:var(--muted);display:inline-flex}'
   +'.foot-social a:hover{color:var(--gold)}'
   +'.foot-social svg{width:20px;height:20px}'
   +'.foot-bottom{border-top:1px solid var(--border);margin-top:24px;padding-top:18px;font-size:13px;color:var(--muted)}'
   +'.foot-legal{display:flex;gap:20px;justify-content:center;flex-wrap:wrap;margin-top:10px}'
   +'.foot-legal a{color:var(--gold)}';
  document.head.appendChild(css);

  var TXT={
    en:{products:"Products",free:"Free Tools",paid:"Premium Tools",suite:"Analysis Suite",purchase:"Purchase",guides:"Guides",blog:"Trading Guides",daily:"Daily Gold (Live)",updates:"Updates",connect:"Connect",about:"About",contact:"Contact",support:"Support / Donate",telegram:"Telegram Channel",follow:"Follow",tag1:"MAHQuant Innovation Hub — Professional Infrastructure for Systematic Trading.",tag2:"© 2025–2026 MAHQuant Trading System. All rights reserved.",terms:"Terms of Service",risk:"Risk Disclosure"},
    fa:{products:"محصولات",free:"ابزارهای رایگان",paid:"ابزارهای پولی",suite:"مجموعه تحلیل",purchase:"خرید",guides:"راهنماها",blog:"راهنماهای معاملاتی",daily:"دیلی گلد (زنده)",updates:"تازه‌ها",connect:"ارتباط",about:"درباره ما",contact:"تماس",support:"حمایت / دونیت",telegram:"کانال تلگرام",follow:"ما را دنبال کنید",tag1:"مرکز نوآوری MAHQuant — زیرساخت حرفه‌ای برای معاملات سیستماتیک.",tag2:"© ۲۰۲۵–۲۰۲۶ سیستم معاملاتی MAHQuant. تمامی حقوق محفوظ است.",terms:"شرایط استفاده",risk:"هشدار ریسک"}
  };
  var SOC=[
    {u:"https://www.youtube.com/@MAHQuant2025",s:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>'},
    {u:"https://www.tradingview.com/u/MAHQuant/",s:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h2v10H7V7zm4 0h2v6H11V7zm4 0h2v4h-2V7z"/></svg>'},
    {u:"https://t.me/MAHQuantTradingSystem",s:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>'},
    {u:"https://www.instagram.com/m.a.h.quant/",s:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38.66-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.93 19.86.63 19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>'},
    {u:"https://www.tiktok.com/@mahquant",s:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'}
  ];
  function lang(){ return localStorage.getItem('MAHQ_LANG')||'fa'; }
  var foot=document.querySelector('footer');
  function render(){
    var t=TXT[lang()];
    var soc=''; for(var i=0;i<SOC.length;i++) soc+='<a href="'+SOC[i].u+'" target="_blank" rel="noopener">'+SOC[i].s+'</a>';
    foot.innerHTML='<div class="container">'
      +'<img src="images/logo.png" alt="MAHQuant" class="footer-logo">'
      +'<div class="foot-cols">'
      +'<div class="foot-col"><h3>'+t.products+'</h3><a href="#products">'+t.free+'</a><a href="#paid">'+t.paid+'</a><a href="analysis-suite.html">'+t.suite+'</a><a href="purchase.html">'+t.purchase+'</a></div>'
      +'<div class="foot-col"><h3>'+t.guides+'</h3><a href="#blog">'+t.blog+'</a><a href="daily-gold.html">'+t.daily+'</a><a href="updates.html">'+t.updates+'</a></div>'
      +'<div class="foot-col"><h3>'+t.connect+'</h3><a href="about.html">'+t.about+'</a><a href="#contact">'+t.contact+'</a><a href="#donate">'+t.support+'</a><a href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener">'+t.telegram+'</a></div>'
      +'<div class="foot-col"><h3>'+t.follow+'</h3><div class="foot-social">'+soc+'</div></div>'
      +'</div>'
      +'<div class="foot-bottom"><p>'+t.tag1+'</p><p style="margin-top:6px">'+t.tag2+'</p>'
      +'<div class="foot-legal"><a href="#" onclick="openLegalModal(\'terms\'); return false;">'+t.terms+'</a><a href="#" onclick="openLegalModal(\'risk\'); return false;">'+t.risk+'</a></div>'
      +'</div></div>';
  }
  render();
  var lb=document.getElementById('langBtn');
  if(lb) lb.addEventListener('click',function(){ setTimeout(render,0); });
})();
