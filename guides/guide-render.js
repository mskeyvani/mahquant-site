/* موتور رندر راهنماها — نسخه ۲: تشخیص خودکار HTML / مارک‌داون */
(function(){
"use strict";
var CFG=window.MQ_GUIDE_CFG||{};
function el(i){return document.getElementById(i);}
function isFa(){return document.documentElement.classList.contains('fa');}
function faN(n){return isFa()?String(n).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):String(n);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function pad(n,fa){var s=('0'+n).slice(-2);return fa?s.replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):s;}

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

var ART={
zones:'<rect x="20" y="30" width="150" height="34" rx="6" fill="var(--bear)" opacity=".28"/><rect x="20" y="120" width="150" height="34" rx="6" fill="var(--bull)" opacity=".28"/><path d="M30 120 60 96 90 108 120 60 150 72 168 40" stroke="var(--gold)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="60" r="5" fill="var(--cyan)"/>',
range:'<rect x="40" y="60" width="90" height="60" rx="6" fill="none" stroke="var(--cyan)" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M130 78 176 44m0 0h-16m16 0v16" stroke="var(--bull)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 150h150" stroke="var(--border)" stroke-width="2"/>',
shield:'<path d="M90 18 34 40v46c0 34 24 60 56 70 32-10 56-36 56-70V40z" fill="none" stroke="var(--gold)" stroke-width="4" stroke-linejoin="round"/><path d="m66 88 17 18 31-35" fill="none" stroke="var(--bull)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
pillars:'<rect x="30" y="96" width="30" height="60" rx="5" fill="var(--gold)"/><rect x="75" y="66" width="30" height="90" rx="5" fill="var(--cyan)"/><rect x="120" y="36" width="30" height="120" rx="5" fill="var(--bull)"/><path d="M24 26h132" stroke="var(--bear)" stroke-width="3" stroke-dasharray="7 6"/>',
trail:'<path d="M24 150 56 118 88 126 120 84 152 92 176 46" stroke="var(--bull)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 130h20M88 138h20M120 96h20M152 104h16" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/>',
cycle:'<circle cx="90" cy="90" r="52" fill="none" stroke="var(--cyan)" stroke-width="3.5" stroke-dasharray="10 8"/><path d="M90 52v76M70 70h26a10 10 0 0 1 0 20H74a10 10 0 0 0 0 20h28" stroke="var(--gold)" stroke-width="4" fill="none" stroke-linecap="round"/>'
};

/* ---------- تشخیص: HTML آماده یا مارک‌داون؟ ---------- */
function isHTML(src){return /<\/?(h3|h4|table|strong|p)[\s>]/i.test(String(src||''));}

/* ---------- مارک‌داون → HTML ---------- */
function inline(s){
  return esc(s)
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
    .replace(/_([^_]+)_/g,'<em>$1</em>');
}
function mdToHTML(src,pfx,fa){
  var lines=String(src||'').split(/\r?\n/),out=[],i=0,n=0,list=null,tbl=null,buf=[];
  function closeList(){if(list){out.push('</'+list+'>');list=null;}}
  function closeTbl(){if(tbl){out.push('</table></div>');tbl=null;}}
  function flushP(){if(buf.length){var p=buf.join(' ');buf=[];var m=/^_(.+)_$/.exec(p);if(m)out.push('<div class="pull">'+inline(m[1])+'</div>');else out.push('<p>'+inline(p)+'</p>');}}
  while(i<lines.length){
    var tr=lines[i].replace(/^\s+|\s+$/g,'');
    if(!tr){flushP();closeList();closeTbl();i++;continue;}
    if(tr.indexOf('####')===0){flushP();closeList();closeTbl();out.push('<h3>'+inline(tr.replace(/^####\s*/,''))+'</h3>');i++;continue;}
    if(tr.indexOf('###')===0){flushP();closeList();closeTbl();n++;out.push('</section><section id="'+pfx+n+'" class="rv"><h2><span class="no">'+pad(n,fa)+'</span>'+inline(tr.replace(/^###\s*/,''))+'</h2>');i++;continue;}
    if(tr.charAt(0)==='|'){
      flushP();closeList();
      var cells=tr.split('|').slice(1,-1).map(function(c){return c.replace(/^\s+|\s+$/g,'');});
      if(!tbl){tbl={head:cells,rows:[]};}
      else if(/^[-:\s]+$/.test(cells.join(''))){/* جداکننده */}
      else tbl.rows.push(cells);
      var nx=lines[i+1]?lines[i+1].replace(/^\s+|\s+$/g,''):'';
      if(nx.charAt(0)!=='|'){
        var h='<div class="tbl"><table><tr>';
        for(var a=0;a<tbl.head.length;a++)h+='<th>'+inline(tbl.head[a])+'</th>';
        h+='</tr>';
        for(var b=0;b<tbl.rows.length;b++){h+='<tr>';for(var c=0;c<tbl.rows[b].length;c++)h+='<td>'+inline(tbl.rows[b][c])+'</td>';h+='</tr>';}
        out.push(h+'</table></div>');tbl=null;
      }
      i++;continue;
    }
    if(/^[-*]\s+/.test(tr)){flushP();closeTbl();if(list!=='ul'){closeList();out.push('<ul>');list='ul';}out.push('<li>'+inline(tr.replace(/^[-*]\s+/,''))+'</li>');i++;continue;}
    if(/^\d+[.)]\s+/.test(tr)){flushP();closeTbl();if(list!=='ol'){closeList();out.push('<ol>');list='ol';}out.push('<li>'+inline(tr.replace(/^\d+[.)]\s+/,''))+'</li>');i++;continue;}
    closeList();closeTbl();buf.push(tr);i++;
  }
  flushP();closeList();closeTbl();
  var html=out.join('');
  if(html.indexOf('</section>')===0)html=html.slice(10);
  if(n>0)html+='</section>';
  return html;
}

/* ---------- HTML آماده → قالب استاندارد ---------- */
function normalizeHTML(src,pfx,fa){
  var s=String(src);
  s=s.replace(/<table>/gi,'<div class="tbl"><table>').replace(/<\/table>/gi,'</table></div>');
  s=s.replace(/<h4>([\s\S]*?)<\/h4>/gi,'<h3>$1</h3>');
  var out='',n=0,last=0,open=false,re=/<h3>([\s\S]*?)<\/h3>/gi,m;
  while((m=re.exec(s))){
    out+=s.slice(last,m.index);
    if(open)out+='</section>';
    n++;open=true;
    out+='<section id="'+pfx+n+'" class="rv"><h2><span class="no">'+pad(n,fa)+'</span>'+m[1]+'</h2>';
    last=re.lastIndex;
  }
  out+=s.slice(last);
  if(open)out+='</section>';
  return out;
}

function findArticle(){
  var A=window.ARTFULL||{},id=CFG.id;
  if(A[id])return A[id];
  for(var k in A){if(k.indexOf(id)>-1||id.indexOf(k)>-1)return A[k];}
  return null;
}
function renderArticle(){
  var A=findArticle();
  if(!A){
    el('artEn').innerHTML='<section class="rv"><h2><span class="no">!</span>Content not found</h2><p>Return to <a href="/index.html#blog" style="color:var(--gold);text-decoration:underline">Guides</a>.</p></section>';
    el('artFa').innerHTML='<section class="rv"><h2><span class="no">!</span>متن پیدا نشد</h2><p>به <a href="/index.html#blog" style="color:var(--gold);text-decoration:underline">راهنماها</a> برگردید.</p></section>';
    return;
  }
  el('artEn').innerHTML=isHTML(A.en)?normalizeHTML(A.en,'s-en-',false):mdToHTML(A.en,'s-en-',false);
  el('artFa').innerHTML=isHTML(A.fa)?normalizeHTML(A.fa,'s-fa-',true):mdToHTML(A.fa,'s-fa-',true);
}

/* ---------- فهرست مطالب ---------- */
var spy=null;
function buildToc(){
  var cont=isFa()?el('artFa'):el('artEn');
  var secs=cont.querySelectorAll('section.rv');
  var box='<div class="toc-t">'+t().tocT+'</div>';
  for(var i=0;i<secs.length;i++){
    var h=secs[i].querySelector('h2');if(!h)continue;
    var txt=h.textContent.replace(/^\s*[\d۰-۹]{1,2}\s*/,'');
    box+='<a href="#'+secs[i].id+'" data-sec="'+secs[i].id+'"><b>'+faN(i+1)+'</b><span>'+esc(txt)+'</span></a>';
  }
  el('toc').innerHTML=box;
  if(spy)spy.disconnect();
  if('IntersectionObserver' in window){
    spy=new IntersectionObserver(function(en){
      for(var i=0;i<en.length;i++)if(en[i].isIntersecting){
        var links=el('toc').querySelectorAll('a');
        for(var j=0;j<links.length;j++)links[j].classList.toggle('on',links[j].getAttribute('data-sec')===en[i].target.id);
      }
    },{rootMargin:'-40% 0px -55% 0px'});
    for(var k=0;k<secs.length;k++)spy.observe(secs[k]);
  }
}

/* ---------- کارت‌های پایین صفحه ---------- */
function ctaCard(c,free){
  if(!c)return '';
  return '<div class="cta-card'+(free?' free':'')+'"><span class="ptag">'+esc(isFa()?c.tagFa:c.tag)+'</span>'
    +'<h3>'+esc(isFa()?c.titleFa:(c.titleEn||c.title))+'</h3>'
    +'<p>'+esc(isFa()?c.descFa:(c.descEn||c.desc))+'</p>'
    +'<a class="cta-btn'+(free?' line':'')+'" href="'+c.href+'"'+(/^https?:/.test(c.href)?' target="_blank" rel="noopener"':'')+'>'+esc(isFa()?c.btnFa:(c.btnEn||c.btn))+'</a></div>';
}
function buildCta(){
  var wrap='<div class="cta-wrap'+(CFG.alt?'':' single')+'">'+ctaCard(CFG.cta,false)+ctaCard(CFG.alt,true)+'</div>';
  wrap+='<div class="support"><b>'+t().supT+'</b><ul><li><i style="background:var(--bull)"></i><span>'+t().sup1+'</span></li><li><i style="background:var(--cyan)"></i><span>'+t().sup2+'</span></li><li><i style="background:var(--gold)"></i><span>'+t().sup3+'</span></li></ul></div>';
  wrap+='<div class="moreguides"><span>'+t().moreT+'</span><a href="/index.html#blog">'+t().moreBtn+'</a></div>';
  el('ctaZone').innerHTML=wrap;
}

/* ---------- کروم (منو، چیپ‌ها، آیکون، سال) ---------- */
function applyChrome(){
  var x=t(),nodes=document.querySelectorAll('[data-i18n]');
  for(var i=0;i<nodes.length;i++){var k=nodes[i].getAttribute('data-i18n');if(x[k]!=null)nodes[i].innerHTML=x[k];}
  el('langBtn').textContent=isFa()?'EN':'فا';
  var nc=el('navCta');
  if(nc&&CFG.cta){nc.href=CFG.cta.href;if(/^https?:/.test(CFG.cta.href)){nc.target='_blank';nc.rel='noopener';}nc.textContent=isFa()?(CFG.cta.navFa||CFG.cta.btnFa):(CFG.cta.navEn||CFG.cta.btnEn||CFG.cta.btn);}
  el('metaChips').innerHTML='<span class="chip"><i></i>'+(isFa()?CFG.dateFa:CFG.dateEn)+'</span>'
    +'<span class="chip"><i></i>'+(isFa()?CFG.readFa:CFG.readEn)+'</span>'
    +'<span class="chip lv"><i></i>'+(isFa()?CFG.levelFa:CFG.levelEn)+'</span>'
    +'<button class="copybtn" id="copyLink" type="button"><svg viewBox="0 0 24 24" width="13" height="13"><path fill="currentColor" d="M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"/></svg>'+x.copy+'</button>';
  el('copyLink').addEventListener('click',function(){
    function ok(){toast(x.copied);}
    function fb(){var ta=document.createElement('textarea');ta.value=CFG.canon;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(ta);}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(CFG.canon).then(ok,fb);else fb();
  });
  var ha=el('heroArt');if(ha)ha.innerHTML='<svg viewBox="0 0 190 180" fill="none" aria-hidden="true">'+(ART[CFG.art]||ART.shield)+'</svg>';
  var y=new Date().getFullYear(),r=(y<=2025)?'2025':('2025–'+y);
  el('yr').textContent=isFa()?r.replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):r;
}
var toastTm=null;
function toast(m){var tt=el('toast');tt.textContent=m;tt.classList.add('show');if(toastTm)clearTimeout(toastTm);toastTm=setTimeout(function(){tt.classList.remove('show');},1700);}

/* ---------- اسکرول و ظاهرشدن ---------- */
function revealWatch(){
  var items=document.querySelectorAll('.rv:not(.in)');
  if(!('IntersectionObserver' in window)){for(var i=0;i<items.length;i++)items[i].classList.add('in');return;}
  if(!revealWatch.ro)revealWatch.ro=new IntersectionObserver(function(en){for(var i=0;i<en.length;i++)if(en[i].isIntersecting){en[i].target.classList.add('in');revealWatch.ro.unobserve(en[i].target);}},{threshold:.08});
  for(var j=0;j<items.length;j++)if(items[j].offsetParent!==null)revealWatch.ro.observe(items[j]);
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
  var st=document.createElement('style');
  st.textContent='.art a{color:var(--gold);text-decoration:underline}.art h3{font-size:17.5px;font-weight:700;margin:20px 0 8px}';
  document.head.appendChild(st);
  renderArticle();
  buildToc();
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
    buildToc();buildCta();applyChrome();revealWatch();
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
