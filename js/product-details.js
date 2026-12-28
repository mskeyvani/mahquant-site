/* MAHQuant — product full-details modal */
(function(){
  'use strict';
  var css=document.createElement('style');
  css.textContent='.card-details{display:block;width:100%;margin-top:12px;background:var(--gold-soft);border:1px solid var(--gold);color:var(--gold);border-radius:9px;padding:9px 12px;font-weight:700;font-size:13.5px;cursor:pointer;font-family:inherit;transition:background .2s}'
   +'.card-details:hover{background:var(--gold);color:#0a0e1a}'
   +'.pd-bg{position:fixed;inset:0;background:rgba(4,7,14,.82);backdrop-filter:blur(4px);display:none;z-index:10002;align-items:flex-start;justify-content:center;padding:44px 16px;overflow:auto}'
   +'.pd-bg.open{display:flex}'
   +'.pd-box{background:var(--bg);border:1px solid var(--border);border-radius:16px;max-width:820px;width:100%;padding:36px;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.55)}'
   +'.pd-close{position:absolute;top:14px;inset-inline-end:14px;background:var(--card);border:1px solid var(--border);color:var(--text);width:36px;height:36px;border-radius:9px;cursor:pointer;font-size:15px}'
   +'.pd-close:hover{border-color:var(--gold);color:var(--gold)}'
   +'.pd-hero{width:100%;max-height:280px;object-fit:cover;border-radius:12px;border:1px solid var(--border);margin-bottom:16px}'
   +'.pd-tag{display:inline-block;padding:4px 12px;background:var(--gold-soft);color:var(--gold);font-size:12px;font-weight:700;border-radius:20px;margin-bottom:10px}'
   +'.pd-box h2{font-size:24px;color:var(--gold);margin-bottom:14px;line-height:1.4}'
   +'.pd-body{color:var(--text);font-size:15.5px}'
   +'.pd-body p{margin-bottom:12px}'
   +'.pd-body h4{color:var(--gold);font-size:16px;margin:16px 0 8px}'
   +'.pd-body ul{margin:0 0 12px;padding-inline-start:22px}'
   +'.pd-body li{margin-bottom:6px}'
   +'.pd-body b,.pd-body strong{color:var(--gold)}'
   +'.pd-cta{display:inline-block;margin-top:16px;padding:12px 26px;background:var(--gold);color:#0a0e1a;font-weight:700;border-radius:9px}'
   +'.pd-vids{margin-top:12px;display:flex;gap:12px;flex-wrap:wrap}'
   +'.pd-vids a{color:#ff5c5c;font-weight:700;font-size:13.5px}'
   +'.pd-guide{display:inline-block;margin-top:14px;color:#3ddc84;font-weight:700;font-size:14px}'
   +'.pd-guide:hover{opacity:.8}';
  document.head.appendChild(css);

  var bg=document.createElement('div'); bg.className='pd-bg'; bg.id='pdBg';
  bg.innerHTML='<div class="pd-box"><button class="pd-close" id="pdClose">✕</button>'
    +'<img class="pd-hero" id="pdHero" src="" alt="MAHQuant product preview" onerror="this.style.display=\'none\'">'
    +'<span class="pd-tag" id="pdTag"></span><h2 id="pdTitle">MAHQuant</h2>'
    +'<div class="pd-body" id="pdBody"></div>'
    +'<div class="pd-vids" id="pdVids"></div>'
    +'<a class="pd-guide" id="pdGuide" href="#" target="_blank" rel="noopener" style="display:none"></a>'
    +'<a class="pd-cta" id="pdCta" href="#"></a></div>';
  document.body.appendChild(bg);

  var pid=null, cardRef=null;
  function lang(){ return localStorage.getItem('MAHQ_LANG')||'fa'; }
  function render(){
    if(!pid||!window.PRODFULL||!PRODFULL[pid]) return;
    var L=lang();
    document.getElementById('pdBody').innerHTML=PRODFULL[pid][L]||PRODFULL[pid].en;
    if(cardRef){
      document.getElementById('pdTitle').textContent=cardRef.querySelector('h3').textContent;
      document.getElementById('pdTag').textContent=cardRef.querySelector('.card-tag').textContent;
      var hero=document.getElementById('pdHero');
      hero.style.display=''; hero.alt=document.getElementById('pdTitle').textContent; hero.src='images/products/'+pid+'.png';
      var link=cardRef.querySelector('.card-link');
      var cta=document.getElementById('pdCta');
      cta.href=link.href; cta.textContent=link.textContent;
      cta.target=(link.target==='_blank')?'_blank':'_self';
      var vids=''; var vs=cardRef.querySelectorAll('.card-video');
      for(var i=0;i<vs.length;i++) vids+='<a href="'+vs[i].href+'" target="_blank" rel="noopener">'+vs[i].textContent+'</a>';
      document.getElementById('pdVids').innerHTML=vids;
      var gEl=document.getElementById('pdGuide');
      var gMap=(window.GUIDES&&GUIDES[pid])?GUIDES[pid]:null;
      if(gMap){ gEl.style.display=''; gEl.href=(gMap[lang()]||gMap.en); gEl.textContent=(lang()==='fa'?'📥 دانلود راهنمای فارسی (PDF)':'📥 Download User Guide (PDF)'); }
      else gEl.style.display='none';
    }
  }
  function open(p,card){ pid=p; cardRef=card; render(); bg.classList.add('open'); document.body.style.overflow='hidden'; }
  function close(){ bg.classList.remove('open'); document.body.style.overflow=''; pid=null; cardRef=null; }

  document.addEventListener('click',function(e){
    var b=e.target.closest ? e.target.closest('.card-details') : null;
    if(b){ open(b.getAttribute('data-pid'), b.closest('.card')); return; }
    if(e.target.id==='pdClose'){ close(); return; }
    if(e.target===bg){ close(); }
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&bg.classList.contains('open')) close(); });
  var lb=document.getElementById('langBtn');
  if(lb) lb.addEventListener('click',function(){ setTimeout(function(){ if(bg.classList.contains('open')) render(); },0); });
})();
