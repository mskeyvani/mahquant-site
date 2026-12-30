/* موتور رندر راهنماها — متن از ARTFULL، قالب مشترک */
(function(){
"use strict";
var CFG=window.MQ_GUIDE_CFG||{};
function el(i){return document.getElementById(i);}
function isFa(){return document.documentElement.classList.contains('fa');}
function faN(n){return isFa()?String(n).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):String(n);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

var CH={
en:{allGuides:"← All guides",kicker:"MAHQuant Research · Trading Guide",copy:"Copy link",copied:"Link copied ✓",tocT:"On this page",
 supT:"Support us",sup1:'Join our <a href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener">Telegram channel</a> for updates',sup2:'Watch the tutorials on <a href="https://www.youtube.com/@MAHQuant2025" target="_blank" rel="noopener">YouTube</a>',sup3:'Questions? <a href="mailto:mahquant.trading@gmail.com">mahquant.trading@gmail.com</a>',
 moreT:"Want more? Renko, SMC, ORB, DCA, risk management and more — in the Guides library.",moreBtn:"Browse all guides →",
 home:"Home",guides:"Guides",portal:"My Licenses",buy:"Purchase"},
fa:{allGuides:"همه راهنماها ←",kicker:"پژوهش ماه‌کوانت · راهنمای معاملاتی",copy:"کپی لینک",copied:"لینک کپی شد ✓",tocT:"در این صفحه",
 supT:"حمایت از ما",sup1:'برای به‌روزرسانی‌ها عضو <a href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener">کانال تلگرام</a> شوید',sup2:'آموزش‌ها را در <a href="https://www.youtube.com/@MAHQuant2025" target="_blank" rel="noopener">یوتیوب</a> ببینید',sup3:'سؤال؟ <a href="mailto:mahquant.trading@gmail.com">mahquant.trading@gmail.com</a>',
 moreT:"بیشتر می‌خواهید؟ رنکو، SMC، ORB، DCA، مدیریت ریسک و بیشتر — در کتابخانه راهنماها.",moreBtn:"مشاهده همه راهنماها ←",
 home:"خانه",guides:"راهنماها",portal:"لایسنس‌های من",buy:"خرید"}
};
function t(){return CH[isFa()?'fa':'en'];}

/* ---------- آیکون hero ---------- */
var ART={
zones:'<rect x="20" y="30" width="150" height="34" rx="6" fill="var(--bear)" opacity=".28"/><rect x="20" y="120" width="150" height="34" rx="6" fill="var(--bull)" opacity=".28"/><path d="M30 120 60 96 90 108 120 60 150 72 168 40" stroke="var(--gold)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="60" r="5" fill="var(--cyan)"/>',
range:'<rect x="40" y="60" width="90" height="60" rx="6" fill="none" stroke="var(--cyan)" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M130 78 176 44m0 0h-16m16 0v16" stroke="var(--bull)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 150h150" stroke="var(--border)" stroke-width="2"/>',
shield:'<path d="M90 18 34 40v46c0 34 24 60 56 70 32-10 56-36 56-70V40z" fill="none" stroke="var(--gold)" stroke-width="4" stroke-linejoin="round"/><path d="m66 88 17 18 31-35" fill="none" stroke="var(--bull)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
pillars:'<rect x="30" y="96" width="30" height="60" rx="5" fill="var(--gold)"/><rect x="75" y="66" width="30" height="90" rx="5" fill="var(--cyan)"/><rect x="120" y="36" width="30" height="120" rx="5" fill="var(--bull)"/><path d="M24 26h132" stroke="var(--bear)" stroke-width="3" stroke-dasharray="7 6"/>',
trail:'<path d="M24 150 56 118 88 126 120 84 152 92 176 46" stroke="var(--bull)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 130h20M88 138h20M120 96h20M152 104h16" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/>',
cycle:'<circle cx="90" cy="90" r="52" fill="none" stroke="var(--cyan)" stroke-width="3.5" stroke-dasharray="10 8"/><path d="M90 52v76M70 70h26a10 10 0 0 1 0 20H74a10 10 0 0 0 0 20h28" stroke="var(--gold)" stroke-width="4" fill="none" stroke-linecap="round"/>'
};

/* ---------- مارک‌داون → HTML ---------- */
function inline(s){
  return esc(s)
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
    .replace(/_([^_]+)_/g,'<em>$1</em>');
}
function mdToHTML(src){
  var lines=String(src||'').split(/\r?\n/),out=[],i=0,n=0,list=null,tbl=null;
  function closeList(){ if(list){out.push('</'+list+'>');list=null;} }
  function closeTbl(){ if(tbl){out.push('</table></div>');tbl=null;} }
  while(i<lines.length){
    var L=lines[i],trim=L.replace(/^\s+|\s+$/g,'');
    if(!trim){ closeList();closeTbl(); i++; continue; }
    if(/^#{3,4}\s/.test(trim)){
      closeList();closeTbl();
      var lvl=(trim.indexOf('####')===0)?3:2, txt=trim.replace(/^#+\s*/,'');
      if(lvl===2){ n++; out.push('<section id="sec'+n+'" class="rv"><h2><span class="no">'+(isFaNum()?faDigits(n):('0'+n).slice(-2))+'</span>'+inline(txt)+'</h2>'); out.push('</section>'); /* placeholder replaced below */ }
      i++; continue;
    }
    i++;
  }
  /* ساده‌تر: رندر خط‌به‌خط با بخش‌بندی درست */
  out=[];n=0;list=null;tbl=null;i=0;
  var buf=[];
  function flushP(){ if(buf.length){ var p=buf.join(' '); buf=[];
    var m=/^_(.+)_$/.exec(p);
    if(m) out.push('<div class="pull">'+inline(m[1])+'</div>');
    else out.push('<p>'+inline(p)+'</p>'); } }
  function faNo(x){ return String(x).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}); }
  function isFaNum(){ return isFa(); }
  function faDigits(x){ return ('0'+x).slice(-2).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}); }
  while(i<lines.length){
    var ln=lines[i],tr=ln.replace(/^\s+|\s+$/g,'');
    if(!tr){ flushP();closeList();closeTbl(); i++; continue; }
    if(/^###\s/.test(tr)&&tr.indexOf('####')!==0){
      flushP();closeList();closeTbl();n++;
      out.push('<section id="sec'+n+'" class="rv"><h2><span class="no">'+(isFa()?faDigits(n):('0'+n).slice(-2))+'</span>'+inline(tr.replace(/^###\s*/,''))+'</h2>');
      i++; continue;
    }
    if(/^####\s/.test(tr)){ flushP();closeList();closeTbl(); out.push('<h3>'+inline(tr.replace(/^####\s*/,''))+'</h3>'); i++; continue; }
    if(tr.charAt(0)==='|'){
      flushP();closeList();
      var cells=tr.split('|').slice(1,-1).map(function(c){return c.replace(/^\s+|\s+$/g,'');});
      if(!tbl){ tbl={head:cells,rows:[]}; }
      else if(/^[-:\s]+$/.test(cells.join(''))) { /* separator */ }
      else tbl.rows.push(cells);
      if(lines[i+1]&&lines[i+1].replace(/^\s+|\s+$/g,'').charAt(0)!=='|'){
        var h='<div class="tbl"><table><tr>';
        for(var a=0;a<tbl.head.length;a++) h+='<th>'+inline(tbl.head[a])+'</th>';
        h+='</tr>';
        for(var b=0;b<tbl.rows.length;b++){ h+='<tr>'; for(var c=0;c<tbl.rows[b].length;c++) h+='<td>'+inline(tbl.rows[b][c])+'</td>'; h+='</tr>'; }
        out.push(h+'</table></div>'); tbl=null;
      }
      i++; continue;
    }
    if(/^[-*]\s+/.test(tr)){ flushP();closeTbl(); if(list!=='ul'){closeList();out.push('<ul>');list='ul';} out.push('<li>'+inline(tr.replace(/^[-*]\s+/,''))+'</li>'); i++; continue; }
    if(/^\d+[.)]\s+/.test(tr)){ flushP();closeTbl(); if(list!=='ol'){closeList();out.push('<ol>');list='ol';} out.push('<li>'+inline(tr.replace(/^\d+[.)]\s+/,''))+'</li>'); i++; continue; }
    closeList();closeTbl(); buf.push(tr); i++;
  }
  flushP();closeList();closeTbl();
  /* بستن section ها */
  var html=out.join(''),parts=html.split('<section '),res='';
  for(var s=0;s<parts.length;s++){
    if(s===0){ res+=parts[s]; continue; }
    var chunk=parts[s];
    var nextSec=chunk.indexOf('<section ');
    res+='<section '+chunk+'</section>';
  }
  return res;
}

/* ---------- یافتن متن مقاله ---------- */
function findArticle(){
  var A=window.ARTFULL||{},id=CFG.id;
  if(A[id]) return A[id];
  for(var k in A){ if(k.indexOf(id)>-1||id.indexOf(k)>-1) return A[k]; }
  return null;
}

/* ---------- فهرست مطالب ---------- */
function buildToc(html){
  var re=/<h2><span class="no">([^<]*)<\/span>([^<]*(?:<[^/][^>]*>[^<]*<\/[^>]*>)*)<\/h2>/g,m,items=[],idx=0;
  var tmp=document.createElement('div'); tmp.innerHTML=html;
  var h2s=tmp.querySelectorAll('h2');
  var box='<div class="toc-t">'+t().tocT+'</div>';
  for(var i=0;i<h2s.length;i++){
    var sec=h2s[i].parentNode, sid=sec.id||('sec'+(i+1)); sec.id=sid;
    var txt=h2s[i].textContent.replace(/^\s*[\d۰-۹]{1,2}\s*/,'');
    box+='<a href="#'+sid+'" data-sec="'+sid+'"><b>'+faN(i+1)+'</b><span>'+esc(txt)+'</span></a>';
    items.push(sid);
  }
  el('toc').innerHTML=box;
  if('IntersectionObserver' in window){
    if(buildToc.spy) buildToc.spy.disconnect();
    buildToc.spy=new IntersectionObserver(function(en){
      for(var i=0;i<en.length;i++) if(en[i].isIntersecting){
        var links=el('toc').querySelectorAll('a');
        for(var j=0;j<links.length;j++) links[j].classList.toggle('on',links[j].getAttribute('data-sec')===en[i].target.id);
      }
    },{rootMargin:'-40% 0px -55% 0px'});
    for(var k=0;k<items.length;k++){ var n=el(items[k]); if(n) buildToc.spy.observe(n); }
  }
}

/* ---------- منطقه CTA ---------- */
function ctaCard(c,free){
  if(!c) return '';
  return '<div class="cta-card'+(free?' free':'')+'"><span class="ptag">'+esc(isFa()?c.tagFa:c.tag)+'</span>'
    +'<h3>'+esc(isFa()?c.titleFa:c.titleEn||c.title)+'</h3>'
    +'<p>'+esc(isFa()?c.descFa:c.descEn||c.desc)+'</p>'
    +'<a class="cta-btn'+(free?' line':'')+'" href="'+c.href+'"'+(/^(https?:|mailto:)/.test(c.href)?' target="_blank" rel="noopener"':'')+'>'+esc(isFa()?c.btnFa:c.btnEn||c.btn)+'</a></div>';
}
function buildCta(){
  var a=CFG.cta,b=CFG.alt,wrap='<div class="cta-wrap'+(b?'':' single')+'">'+ctaCard(a,false)+ctaCard(b,true)+'</div>';
  wrap+='<div class="support"><b>'+t().supT+'</b><ul><li><i style="background:var(--bull)"></i><span>'+t().sup1+'</span></li><li><i style="background:var(--cyan)"></i><span>'+t().sup2+'</span></li><li><i style="background:var(--gold)"></i><span>'+t().sup3+'</span></li></ul></div>';
  wrap+='<div class="moreguides"><span>'+t().moreT+'</span><a href="/index.html#blog">'+t().moreBtn+'</a></div>';
  el('ctaZone').innerHTML=wrap;
}

/* ---------- کروم و رویدادها ---------- */
function applyChrome(){
  var x=t(),nodes=document.querySelectorAll('[data-i18n]');
  for(var i=0;i<nodes.length;i++){ var k=nodes[i].getAttribute('data-i18n'); if(x[k]!=null) nodes[i].innerHTML=x[k]; }
  el('langBtn').textContent=isFa()?'EN':'فا';
  var nc=el('navCta'); if(nc&&CFG.cta){ nc.href=CFG.cta.href; if(/^(https?:)/.test(CFG.cta.href)){nc.target='_blank';nc.rel='noopener';} nc.textContent=isFa()?(CFG.cta.navFa||CFG.cta.btnFa):(CFG.cta.navEn||CFG.cta.btnEn||CFG.cta.btn); }
  var mc=el('metaChips');
  mc.innerHTML='<span class="chip"><i></i>'+(isFa()?CFG.dateFa:CFG.dateEn)+'</span>'
    +'<span class="chip"><i></i>'+(isFa()?CFG.readFa:CFG.readEn)+'</span>'
    +'<span class="chip lv"><i></i>'+(isFa()?CFG.levelFa:CFG.levelEn)+'</span>'
    +'<button class="copybtn" id="copyLink" type="button"><svg viewBox="0 0 24 24" width="13" height="13"><path fill="currentColor" d="M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"/></svg>'+x.copy+'</button>';
  el('copyLink').addEventListener('click',function(){
    var u=CFG.canon;
    function ok(){toast(x.copied);}
    function fb(){var ta=document.createElement('textarea');ta.value=u;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(ta);}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,fb);else fb();
  });
  var ha=el('heroArt'); if(ha) ha.innerHTML='<svg viewBox="0 0 190 180" fill="none" aria-hidden="true">'+(ART[CFG.art]||ART.shield)+'</svg>';
  var y=new Date().getFullYear(),r=(y<=2025)?'2025':('2025–'+y);
  el('yr').textContent=isFa()?r.replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):r;
}
var toastTm=null;
function toast(m){var tt=el('toast');tt.textContent=m;tt.classList.add('show');if(toastTm)clearTimeout(toastTm);toastTm=setTimeout(function(){tt.classList.remove('show');},1700);}
function revealWatch(){
  var items=document.querySelectorAll('.rv:not(.in)');
  if(!('IntersectionObserver' in window)){for(var i=0;i<items.length;i++)items[i].classList.add('in');return;}
  if(!revealWatch.ro) revealWatch.ro=new IntersectionObserver(function(en){for(var i=0;i<en.length;i++)if(en[i].isIntersecting){en[i].target.classList.add('in');revealWatch.ro.unobserve(en[i].target);}},{threshold:.08});
  for(var j=0;j<items.length;j++) if(items[j].offsetParent!==null) revealWatch.ro.observe(items[j]);
}
var ticking=false,reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
    var h=document.documentElement,max=h.scrollHeight-window.innerHeight;
    el('readProgress').style.width=(max>0?((h.scrollTop||0)/max)*100:0)+'%';
    el('toTop').classList.toggle('show',(h.scrollTop||0)>600);
    if(!reduce){var a=el('heroArt');if(a)a.style.transform='translateY('+Math.min((h.scrollTop||0)*.06,30)+'px)';}
    ticking=false;
  });
}

/* ---------- شروع ---------- */
function boot(){
  var A=findArticle();
  if(A){
    el('artEn').innerHTML=mdToHTML.call(null,A.en||'');
    el('artFa').innerHTML=mdToHTML.call(null,A.fa||'');
  } else {
    el('artEn').innerHTML='<section class="rv"><h2><span class="no">!</span>Content not found</h2><p>Please return to the <a href="/index.html#blog" style="color:var(--gold);text-decoration:underline">Guides library</a>.</p></section>';
    el('artFa').innerHTML='<section class="rv"><h2><span class="no">!</span>متن پیدا نشد</h2><p>لطفاً به <a href="/index.html#blog" style="color:var(--gold);text-decoration:underline">کتابخانه راهنماها</a> برگردید.</p></section>';
  }
  buildToc((el('artEn').innerHTML||'')+(el('artFa').innerHTML||''));
  buildCta();
  applyChrome();
  revealWatch();
  onScroll();
  el('langBtn').addEventListener('click',function(){
    var fa=!isFa();
    document.documentElement.classList.toggle('fa',fa);
    document.documentElement.lang=fa?'fa':'en';
    document.documentElement.dir=fa?'rtl':'ltr';
    try{localStorage.setItem('MAHQ_LANG',fa?'fa':'en');}catch(e){}
    buildToc(el('artEn').innerHTML+el('artFa').innerHTML);
    buildCta();applyChrome();revealWatch();
  });
  el('themeBtn').addEventListener('click',function(){
    var light=!document.documentElement.classList.contains('light');
    document.documentElement.classList.toggle('light',light);
    try{localStorage.setItem('MAHQ_THEME',light?'light':'dark');}catch(e){}
    el('themeBtn').textContent=light?'☾':'☀';
  });
  el('themeBtn').textContent=document.documentElement.classList.contains('light')?'☾':'☀';
  el('toTop').addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
  window.addEventListener('scroll',onScroll,{passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
