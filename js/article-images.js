/* MAHQuant — article thumbnails + modal hero image */
(function(){
  'use strict';
  var IDS=["position-management-mt5","portfolio-risk","trailing-stop","dca-strategy","renko-signals","smc-concepts","orb-strategy"];
  var css=document.createElement('style');
  css.textContent='.blog-thumb{width:100%;height:150px;object-fit:cover;border-radius:10px;margin-bottom:14px;border:1px solid var(--border);background:var(--bg2)}'
   +'.modal-hero{width:100%;max-height:300px;object-fit:cover;border-radius:12px;margin-bottom:18px;border:1px solid var(--border)}';
  document.head.appendChild(css);

  var cur=0;
  function thumb(card){
    if(card.querySelector('.blog-thumb')) return;
    var i=parseInt(card.getAttribute('data-idx'),10);
    if(isNaN(i)||!IDS[i]) return;
    var im=document.createElement('img');
    im.className='blog-thumb'; im.loading='lazy'; im.alt=(card.querySelector('h3')?card.querySelector('h3').textContent:'MAHQuant article');
    im.src='images/blog/'+IDS[i]+'.png';
    im.onerror=function(){ this.remove(); };
    card.insertBefore(im, card.firstChild);
  }
  function fillGrid(){
    var cards=document.querySelectorAll('#blogGrid .blog-card');
    for(var k=0;k<cards.length;k++) thumb(cards[k]);
  }
  var grid=document.getElementById('blogGrid');
  if(grid){
    new MutationObserver(fillGrid).observe(grid,{childList:true});
    fillGrid();
    grid.addEventListener('click',function(e){
      var c=e.target.closest ? e.target.closest('.blog-card') : null;
      if(c) cur=parseInt(c.getAttribute('data-idx'),10)||0;
    },true);
  }

  function hero(){
    var modal=document.querySelector('#modalBg .modal');
    if(!modal) return;
    var old=modal.querySelector('.modal-hero'); if(old) old.remove();
    var im=document.createElement('img');
    im.className='modal-hero'; im.alt=(document.getElementById('mTitle').textContent||'MAHQuant article');
    im.src='images/blog/'+IDS[cur]+'.png';
    im.onerror=function(){ this.remove(); };
    modal.insertBefore(im, modal.firstChild);
  }
  var mt=document.getElementById('mTitle');
  if(mt){
    new MutationObserver(function(){
      if(document.getElementById('modalBg').classList.contains('open')) hero();
    }).observe(mt,{childList:true,characterData:true,subtree:true});
  }
})();
