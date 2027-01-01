/* موتور صفحه‌های محصول — نسخه ۹: بسته‌ی schema (FAQ + Breadcrumb + Video) */
(function(){
"use strict";
var CFG=window.MQ_PRODUCT_CFG||{};
var C=(window.PCONTENT||{})[CFG.id]||{};
function $(i){return document.getElementById(i);}
function isFa(){return document.documentElement.classList.contains('fa');}
function L(o){if(!o)return '';return isFa()?(o.fa||o.en||''):(o.en||o.fa||'');}
function E(o){return (o&&(o.en||o.fa))||'';} /* همیشه انگلیسی برای schema */
function t(k){return (CH[isFa()?'fa':'en']||{})[k]||'';}
function faD(n){return String(n).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];});}
function num(n){return isFa()?faD(n):String(n);}
function attr(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

var CH={
en:{home:"Home",products:"Products",copy:"Copy link",copied:"Link copied ✓",feat:"Key features",how:"How it works",specs:"Technical specifications",example:"Real-world example",faq:"Questions & answers",vid:"Videos & tutorials",tv:"View on TradingView →",tvnote:"Official script page with live chart and community comments.",guide:"Deep-dive guide",sup:"Questions? We answer within 48 business hours.",supMail:"Email support",supTg:"Telegram support",portal:"My Licenses",buy:"Purchase",zoom:"Click to enlarge",play:"Play video"},
fa:{home:"خانه",products:"محصولات",copy:"کپی لینک",copied:"لینک کپی شد ✓",feat:"قابلیت‌های کلیدی",how:"نحوه‌ی کار",specs:"مشخصات فنی",example:"مثال واقعی",faq:"پرسش و پاسخ",vid:"ویدیوها و آموزش‌ها",tv:"مشاهده در تریدینگ‌ویو ←",tvnote:"صفحه‌ی رسمی اسکریپت با چارت زنده و کامنت‌های جامعه.",guide:"راهنمای تخصصی",sup:"سؤالی دارید؟ حداکثر ظرف ۴۸ ساعت کاری پاسخ می‌دهیم.",supMail:"ایمیل پشتیبانی",supTg:"پشتیبانی تلگرام",portal:"لایسنس‌های من",buy:"خرید",zoom:"کلیک برای بزرگ‌نمایی",play:"پخش ویدیو"}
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
edge:'<path d="M30 140 70 100l26 22 40-52 24 18" stroke="var(--bull)" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="60" r="8" fill="var(--gold)"/>',
whale:'<path d="M25 110c18-16 34 16 52 0s34 16 52 0 34 16 46 4" stroke="var(--cyan)" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="95" cy="62" r="16" fill="var(--gold)" opacity=".9"/><path d="M95 46v-14m0 0-7 8m7-8 7 8" stroke="var(--gold)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
btc:'<circle cx="95" cy="90" r="55" fill="none" stroke="var(--gold)" stroke-width="5"/><text x="95" y="112" text-anchor="middle" font-size="58" font-weight="800" fill="var(--gold)" font-family="Inter,sans-serif">₿</text>'
};
function icon(k){return '<svg viewBox="0 0 190 180" fill="none" aria-hidden="true">'+(ICONS[k]||ICONS.panel)+'</svg>';}
var LINK_SVG='<svg viewBox="0 0 24 24" width="13" height="13"><path fill="currentColor" d="M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"/></svg>';
var PLUS_SVG='<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>';
var ZOOM_SVG='<svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14zM12 10h-2v2H9v-2H7V9h2V7h1v2h2z"/></svg>';
var PLAY_SVG='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';

/* ── تصاویر محصول ── */
function images(){
  if(C.images&&C.images.length) return C.images;
  return ['/images/products/'+(C.img||CFG.id)+'.png'];
}
function shotHTML(){
  var imgs=images(),main=imgs[0],h='<div class="p-shotwrap ent d3">';
  h+='<div class="p-shot" data-lb="0" tabindex="0" role="button" aria-label="'+attr(t('zoom'))+'">'
    +'<img src="'+main+'" alt="'+attr(L(C.name))+'" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
    +'<span class="p-shot-fb" style="display:none">'+icon(C.icon||'panel')+'</span>'
    +'<span class="p-shot-zoom">'+ZOOM_SVG+t('zoom')+'</span></div>';
  if(imgs.length>1){
    h+='<div class="p-thumbs">';
    for(var i=0;i<imgs.length;i++){
      h+='<div class="p-thumb'+(i===0?' on':'')+'" data-lb="'+i+'" tabindex="0" role="button">'
        +'<img src="'+imgs[i]+'" alt="'+attr(L(C.name))+' '+(i+1)+'" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></div>';
    }
    h+='</div>';
  }
  return h+'</div>';
}
function ctasHTML(){
  var h='',a=C.ctas||[];
  for(var i=0;i<a.length;i++){
    var c=a[i],ext=/^https?:/.test(c.href);
    h+='<a class="btn-'+(c.kind||'gold')+'" href="'+c.href+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+(isFa()?c.fa:c.en)+'</a>';
  }
  return h;
}
function renderHero(){
  var h='<div class="p-hero-in">'
   +'<div class="crumbs ent"><a href="/">'+t('home')+'</a><span>/</span><a href="/index.html#products">'+t('products')+'</a><span>/</span><b>'+attr(L(C.name))+'</b></div>'
   +'<div class="p-hero-grid"><div>'
   +'<span class="kicker ent d1"><i></i>'+attr(L(C.tag))+'</span>'
   +'<h1 class="ent d2">'+attr(L(C.name))+(C.badge?' <span class="pbadge'+(C.badgeKind==='paid'?' paid':'')+'">'+attr(C.badgeKind==='paid'?L(C.badge):(isFa()?'رایگان':'FREE'))+'</span>':'')+'</h1>'
   +'<p class="stand ent d3">'+L(C.tagline)+'</p>'
   +'<div class="p-ctas ent d4">'+ctasHTML()+'</div>'
   +'<div class="p-meta ent d4">'+(C.price?'<span class="chip price">'+attr(L(C.price))+'</span>':'')
   +'<button class="copybtn" id="copyLink" type="button">'+LINK_SVG+t('copy')+'</button></div>'
   +'</div>'+shotHTML()+'</div></div>';
  $('pHero').innerHTML=h;
  var cb=$('copyLink'); if(cb) cb.addEventListener('click',copyLink);
  wireGallery();
}
function tableHTML(rows){
  var h='<div class="p-table"><table>';
  for(var i=0;i<rows.length;i++) h+='<tr><td>'+L(rows[i][0])+'</td><td>'+L(rows[i][1])+'</td></tr>';
  return h+'</table></div>';
}
/* ── ویدیو: انتخاب زبانه (با fallback به متنِ برچسب) ── */
function pickVideos(){
  var v=(C.videos||[]).slice(),cur=isFa()?'fa':'en',embed=null,i;
  for(i=0;i<v.length;i++){ if(v[i].lang===cur){embed=v[i];break;} }
  if(!embed){
    for(i=0;i<v.length;i++){
      var lab=String(v[i].en||'')+' '+String(v[i].fa||'');
      var per=/persian|فارسی/i.test(lab), eng=/english|انگلیسی/i.test(lab);
      if(cur==='fa'&&per&&!eng){embed=v[i];break;}
      if(cur==='en'&&eng&&!per){embed=v[i];break;}
    }
  }
  if(!embed&&v.length) embed=v[0];
  var rest=[]; for(i=0;i<v.length;i++){ if(v[i]!==embed) rest.push(v[i]); }
  return {embed:embed,rest:rest,all:v};
}
function renderMain(){
  var m='',i,j;
  if(C.features&&C.features.length){
    m+='<section class="p-sec rv"><h2>'+t('feat')+'</h2><div class="p-feats">';
    for(i=0;i<C.features.length;i++) m+='<div class="p-feat"><i>'+num(i+1)+'</i><p>'+L(C.features[i])+'</p></div>';
    m+='</div></section>';
  }
  if(C.how&&C.how.length){
    m+='<section class="p-sec rv"><h2>'+t('how')+'</h2><div class="p-steps">';
    for(i=0;i<C.how.length;i++) m+='<div class="p-step"><h3>'+L(C.how[i].h)+'</h3><p>'+L(C.how[i].p)+'</p></div>';
    m+='</div></section>';
  }
  if(C.specs&&C.specs.rows&&C.specs.rows.length) m+='<section class="p-sec rv"><h2>'+t('specs')+'</h2>'+tableHTML(C.specs.rows)+'</section>';
  var blocks=(C.deep||[]).concat(C.sections||[]);
  for(i=0;i<blocks.length;i++){
    m+='<section class="p-sec rv"><h2>'+L(blocks[i].h)+'</h2><p>'+L(blocks[i].p)+'</p>';
    if(blocks[i].list&&blocks[i].list.length){ m+='<ul>'; for(j=0;j<blocks[i].list.length;j++) m+='<li>'+L(blocks[i].list[j])+'</li>'; m+='</ul>'; }
    m+='</section>';
  }
  if(C.example&&C.example.rows&&C.example.rows.length){
    m+='<section class="p-sec rv"><h2>'+t('example')+'</h2><div class="p-ticket"><div class="p-ticket-h">'+L(C.example.title)+'</div><div class="p-ticket-g">';
    for(i=0;i<C.example.rows.length;i++) m+='<div><span>'+L(C.example.rows[i][0])+'</span><b>'+L(C.example.rows[i][1])+'</b></div>';
    m+='</div></div></section>';
  }
  var pv=pickVideos();
  if(pv.embed){
    m+='<section class="p-sec rv"><h2>'+t('vid')+'</h2>'
     +'<div class="p-video" data-yt="'+pv.embed.yt+'"><img class="p-poster" src="https://i.ytimg.com/vi/'+pv.embed.yt+'/hqdefault.jpg" alt="'+attr(L(C.name))+'" loading="lazy"><button class="p-play" type="button" aria-label="'+attr(t('play'))+'">'+PLAY_SVG+'</button></div>';
    if(pv.all.length>1){
      m+='<div class="p-vidbtns">';
      for(i=0;i<pv.all.length;i++){
        var lab=(isFa()?pv.all[i].fa:pv.all[i].en)||('Video '+(i+1));
        m+='<a class="btn-line" href="https://www.youtube.com/watch?v='+pv.all[i].yt+'" target="_blank" rel="noopener">'+attr(lab)+'</a>';
      }
      m+='</div>';
    }
    m+='</section>';
  }
  if(C.tv) m+='<section class="p-sec rv"><div class="p-tv"><div><b>'+attr(L(C.name))+'</b><p>'+t('tvnote')+'</p></div><a class="btn-gold" href="'+C.tv+'" target="_blank" rel="noopener">'+t('tv')+'</a></div></section>';
  if(C.faq&&C.faq.length){
    m+='<section class="p-sec rv"><h2>'+t('faq')+'</h2><div class="p-faq">';
    for(i=0;i<C.faq.length;i++) m+='<div class="p-faq-item"><button type="button" class="p-faq-q" aria-expanded="false"><span>'+L(C.faq[i].q)+'</span>'+PLUS_SVG+'</button><div class="p-faq-a"><p>'+L(C.faq[i].a)+'</p></div></div>';
    m+='</div></section>';
  }
  if(C.guide) m+='<a class="p-guide rv" href="'+C.guide.href+'"><span>'+t('guide')+'</span><b>'+(isFa()?C.guide.fa:C.guide.en)+'</b></a>';
  m+='<section class="p-sup rv" style="margin-top:20px"><p>'+t('sup')+'</p><div>'
   +'<a href="mailto:mahquant.trading@gmail.com">'+t('supMail')+'</a>'
   +'<a href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener">'+t('supTg')+'</a></div></section>';
  $('pMain').innerHTML=m;
  revealWatch();
}
/* ── گالری + lightbox ── */
function wireGallery(){
  var zone=$('pHero'); if(!zone) return;
  zone.addEventListener('click',function(e){
    var el=(e.target&&e.target.closest)?e.target.closest('[data-lb]'):null;
    if(!el) return; openLB(parseInt(el.getAttribute('data-lb'),10));
  });
  zone.addEventListener('keydown',function(e){
    if(e.key!=='Enter'&&e.key!==' ') return;
    var el=(e.target&&e.target.closest)?e.target.closest('[data-lb]'):null;
    if(!el) return; e.preventDefault(); openLB(parseInt(el.getAttribute('data-lb'),10));
  });
}
function openLB(idx){
  var imgs=images(),src=imgs[idx]||imgs[0],lb=$('pLightbox');
  if(!lb) return;
  lb.querySelector('img').src=src;
  lb.querySelector('.lb-cap').textContent=L(C.name)+' · '+(idx+1)+' / '+imgs.length;
  lb.classList.add('open'); document.body.style.overflow='hidden';
  var ths=document.querySelectorAll('.p-thumb');
  for(var i=0;i<ths.length;i++) ths[i].classList.toggle('on',i===idx);
  var main=document.querySelector('.p-shot img');
  if(main&&imgs[idx]) main.src=imgs[idx];
}
function closeLB(){
  var lb=$('pLightbox'); if(!lb) return;
  lb.classList.remove('open'); document.body.style.overflow='';
}
/* ═══ بسته‌ی schema: SoftwareApplication + Breadcrumb + FAQ + Video ═══ */
function injectSchema(){
  var old=document.getElementById('mqProdSchema'); if(old) old.remove();
  var imgs=images(), base='https://mahquant.com', url=base+'/products/?id='+CFG.id;
  var nm=E(C.name)||CFG.id, desc=E(C.tagline);
  var app={"@context":"https://schema.org","@type":"SoftwareApplication",
    "name":nm,"description":desc,
    "applicationCategory":"FinanceApplication",
    "operatingSystem":C.tv?"TradingView":"MetaTrader 5",
    "brand":{"@type":"Organization","name":"MAHQuant Trading System","url":base+"/"},
    "url":url,
    "image":imgs.map(function(s){return base+s;}),
    "inLanguage":["en","fa"],
    "breadcrumb":{"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Home","item":base+"/"},
      {"@type":"ListItem","position":2,"name":"Products","item":base+"/index.html#products"},
      {"@type":"ListItem","position":3,"name":nm,"item":url}
    ]}};
  if(C.priceNum) app.offers={"@type":"Offer","price":C.priceNum,"priceCurrency":"USD","availability":"https://schema.org/InStock","url":base+"/purchase.html"};
  if(false){
    app.video=C.videos.map(function(v){
      return {"@type":"VideoObject",
        "name":(E(v)||'video')+" — "+nm,
        "description":desc,
        "thumbnailUrl":"https://i.ytimg.com/vi/"+v.yt+"/hqdefault.jpg",
        "embedUrl":"https://www.youtube.com/embed/"+v.yt,
        "contentUrl":"https://www.youtube.com/watch?v="+v.yt};
    });
  }
  var arr=[app];
  if(C.faq&&C.faq.length){
    arr.push({"@context":"https://schema.org","@type":"FAQPage","mainEntity":C.faq.map(function(f){
      return {"@type":"Question","name":E(f.q),"acceptedAnswer":{"@type":"Answer","text":E(f.a)}};
    })});
  }
  var s=document.createElement('script'); s.type='application/ld+json'; s.id='mqProdSchema';
  s.textContent=JSON.stringify(arr); document.head.appendChild(s);
}
function applyChrome(){
  var first=(C.ctas&&C.ctas[0])||null,nc=$('navCta');
  if(nc&&first){ nc.href=first.href; if(/^https?:/.test(first.href)){nc.target='_blank';nc.rel='noopener';} nc.textContent=isFa()?first.fa:first.en; }
  $('langBtn').textContent=isFa()?'EN':'فا';
  var fh=$('footerHome'); if(fh) fh.textContent=t('home');
  var fp=$('footerProducts'); if(fp) fp.textContent=t('products');
  var fo=$('footerPortal'); if(fo) fo.textContent=t('portal');
  var fb=$('footerBuy'); if(fb) fb.textContent=t('buy');
  var nb=$('navBack');
  if(nb){
    nb.textContent=isFa()?'مجموعه تحلیل ←':'← Analysis Suite';
    var suiteIds=['keylevel','ichiradar','ichimquality','structureflow','divergencescope'];
    nb.href=(suiteIds.indexOf(CFG.id)>=0)?'/analysis-suite.html':'/index.html#products';
  }
  var y=new Date().getFullYear(),r=(y<=2025)?'2025':('2025–'+y);
  var yr=$('yr'); if(yr) yr.textContent=isFa()?r.replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}):r;
  document.title=L(C.name)+' — MAHQuant';
  var cn=document.querySelector('link[rel="canonical"]');
  if(cn) cn.href='https://mahquant.com/products/?id='+CFG.id;
  var md=document.querySelector('meta[name="description"]');
  if(md&&C.tagline) md.setAttribute('content',L(C.tagline));
}
var toastTm=null;
function toast(m){var tt=$('toast');if(!tt)return;tt.textContent=m;tt.classList.add('show');if(toastTm)clearTimeout(toastTm);toastTm=setTimeout(function(){tt.classList.remove('show');},1700);}
function copyLink(){
  var u='https://mahquant.com/products/?id='+CFG.id;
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
  var h=document.documentElement,tt=$('toTop');
  if(tt) tt.classList.toggle('show',(h.scrollTop||0)>500);
}
function boot(){
  renderHero(); renderMain(); applyChrome(); injectSchema(); onScroll();
  $('pMain').addEventListener('click',function(e){
    var q=(e.target&&e.target.closest)?e.target.closest('.p-faq-q'):null;
    if(!q)return;
    var item=q.parentNode,a=item.querySelector('.p-faq-a');
    var open=item.classList.toggle('open');
    q.setAttribute('aria-expanded',open?'true':'false');
    a.style.maxHeight=open?(a.scrollHeight+'px'):'0px';
  });
  $('pMain').addEventListener('click',function(e){
    var v=(e.target&&e.target.closest)?e.target.closest('.p-video[data-yt]'):null;
    if(!v||v.getAttribute('data-loaded')) return;
    v.setAttribute('data-loaded','1');
    var ytid=v.getAttribute('data-yt');
    v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+ytid+'?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="'+attr(L(C.name))+'"></iframe>';
  });
  var lb=$('pLightbox');
  if(lb){
    lb.addEventListener('click',function(e){ if(e.target===lb||e.target.classList.contains('lb-close')) closeLB(); });
    var lc=lb.querySelector('.lb-close'); if(lc) lc.addEventListener('click',closeLB);
  }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeLB(); });
  $('langBtn').addEventListener('click',function(){
    var fa=!isFa();
    document.documentElement.classList.toggle('fa',fa);
    document.documentElement.lang=fa?'fa':'en';
    document.documentElement.dir=fa?'rtl':'ltr';
    try{localStorage.setItem('MAHQ_LANG',fa?'fa':'en');}catch(e){}
    renderHero();renderMain();applyChrome();injectSchema();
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
