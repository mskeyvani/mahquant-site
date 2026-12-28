/* MAHQuant — product screenshot gallery + lightbox */
(function(){
  'use strict';
  var css=document.createElement('style');
  css.textContent='.card-img{width:100%;height:170px;object-fit:cover;border-radius:10px;margin-bottom:16px;cursor:zoom-in;border:1px solid var(--border);background:var(--bg2)}'
   +'.mq-lightbox{position:fixed;inset:0;background:rgba(4,7,14,.93);display:none;z-index:10001;align-items:center;justify-content:center;flex-direction:column}'
   +'.mq-lightbox.open{display:flex}'
   +'.mq-lightbox img{max-width:92vw;max-height:80vh;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.6)}'
   +'.mq-lb-btn{position:absolute;background:var(--card);border:1px solid var(--border);color:var(--text);width:42px;height:42px;border-radius:10px;cursor:pointer;font-size:20px;display:flex;align-items:center;justify-content:center}'
   +'.mq-lb-btn:hover{border-color:var(--gold);color:var(--gold)}'
   +'.mq-lb-close{top:18px;right:18px}'
   +'.mq-lb-prev{left:18px;top:50%;transform:translateY(-50%)}'
   +'.mq-lb-next{right:18px;top:50%;transform:translateY(-50%)}'
   +'.mq-lb-count{color:var(--muted);margin-top:14px;font-size:13px}';
  document.head.appendChild(css);

  var box=document.createElement('div');
  box.className='mq-lightbox'; box.id='mqLightbox';
  box.innerHTML='<button class="mq-lb-btn mq-lb-close" id="mqLbClose">✕</button>'
    +'<button class="mq-lb-btn mq-lb-prev" id="mqLbPrev">‹</button>'
    +'<img id="mqLbImg" src="" alt="MAHQuant product screenshot">'
    +'<button class="mq-lb-btn mq-lb-next" id="mqLbNext">›</button>'
    +'<div class="mq-lb-count" id="mqLbCount"></div>';
  document.body.appendChild(box);

  var L={list:[],i:0};
  function show(){
    var lbIm=document.getElementById('mqLbImg'); lbIm.alt='MAHQuant '+(L.pid||'product')+' screenshot '+(L.i+1); lbIm.src=L.list[L.i];
    document.getElementById('mqLbCount').textContent=(L.i+1)+' / '+L.list.length;
    var m=L.list.length>1;
    document.getElementById('mqLbPrev').style.display=m?'':'none';
    document.getElementById('mqLbNext').style.display=m?'':'none';
  }
  function open(pid){
    var base='images/products/'+pid;
    var cand=[base+'.png',base+'.jpg',base+'-2.png',base+'-2.jpg',base+'-3.png',base+'-3.jpg'];
    L.pid=pid;
    var ok={},left=cand.length;
    function done(){
      if(--left>0) return;
      L.list=cand.filter(function(u){return ok[u];});
      if(!L.list.length) return;
      L.i=0; show(); box.classList.add('open');
    }
    cand.forEach(function(u){
      var im=new Image();
      im.onload=function(){ok[u]=1;done();};
      im.onerror=done;
      im.src=u;
    });
  }
  function nav(d){ L.i=(L.i+d+L.list.length)%L.list.length; show(); }
  function close(){ box.classList.remove('open'); }

  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.classList && t.classList.contains('card-img')){ open(t.getAttribute('data-pid')); return; }
    if(t.id==='mqLbClose'){ close(); return; }
    if(t.id==='mqLbPrev'){ nav(-1); return; }
    if(t.id==='mqLbNext'){ nav(1); return; }
    if(t===box){ close(); }
  });
  document.addEventListener('keydown',function(e){
    if(!box.classList.contains('open')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') nav(-1);
    if(e.key==='ArrowRight') nav(1);
  });
})();
