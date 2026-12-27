/* MAHQuant — donation section (USDT QR + optional copyable address) */
(function(){
  'use strict';
  /* اگر آدرس متنی کپی‌شدنی می‌خواهی، این دو رشته را پر کن؛ خالی = فقط QR */
  var ADDR = { trc20: "TJDvStMESz6QQTVMsnvCzVjD59NDbxbbF8", erc20: "0x1862775199154181D7250fb89e784aD3F6Da1992" };

  var TXT = {
    en: {
      title: "Support MAHQuant",
      sub: "If our free tools helped you, a small USDT donation keeps them free and continuously updated. Thank you for your support.",
      trc20: "USDT — TRC20 (Tron)",
      erc20: "USDT — ERC20 (Ethereum)",
      scan: "Scan with your wallet app — never type the address by hand.",
      copy: "Copy address",
      copied: "Copied ✓",
      warn: "Send only USDT on the matching network; anything else is lost."
    },
    fa: {
      title: "حمایت از MAHQuant",
      sub: "اگر ابزارهای رایگان ما به شما کمک کردند، یک دونیت کوچک USDT آن‌ها را رایگان و به‌روز نگه می‌دارد. از حمایت شما سپاسگزاریم.",
      trc20: "USDT — TRC20 (ترون)",
      erc20: "USDT — ERC20 (اتریوم)",
      scan: "با اپ کیف پول اسکن کنید — هرگز آدرس را دستی تایپ نکنید.",
      copy: "کپی آدرس",
      copied: "کپی شد ✓",
      warn: "فقط USDT روی شبکه‌ی مطابق بفرستید؛ غیر از آن از دست می‌رود."
    }
  };

  var css=document.createElement('style');
  css.textContent='.card-donate{display:inline-block;margin-top:10px;color:var(--gold);font-size:13.5px;font-weight:700}'
   +'.card-donate:hover{opacity:.8}'
   +'.donate-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;margin-top:34px}'
   +'.donate-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:26px;text-align:center}'
   +'.donate-card h4{color:var(--gold);font-size:16px;margin-bottom:14px}'
   +'.donate-card img{width:180px;height:180px;background:#fff;padding:8px;border-radius:12px;border:1px solid var(--border)}'
   +'.donate-addr{font-family:Consolas,monospace;font-size:12.5px;word-break:break-all;direction:ltr;text-align:left;background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:10px;margin-top:14px}'
   +'.donate-copy{margin-top:10px;background:var(--gold);color:#0a0e1a;border:0;border-radius:8px;padding:8px 16px;font-weight:700;cursor:pointer;font-family:inherit}'
   +'.donate-scan{color:var(--muted);font-size:12.5px;margin-top:12px;line-height:1.6}'
   +'.donate-warn{color:#ff5c5c;font-size:13px;margin-top:22px;text-align:center}';
  document.head.appendChild(css);

  var anchor=document.getElementById('products');
  if(!anchor) return;
  var sec=document.createElement('section');
  sec.id='donate'; sec.className='alt';
  anchor.parentNode.insertBefore(sec, anchor.nextSibling);

  function lang(){ return localStorage.getItem('MAHQ_LANG')||'fa'; }

  function card(net, label, addr){
    var t=TXT[lang()];
    var h='<div class="donate-card"><h4>'+label+'</h4>'
      +'<img src="images/donate/usdt-'+net+'.png" alt="QR '+net+'" onerror="this.style.display=\'none\'">'
      +'<div class="donate-scan">'+t.scan+'</div>';
    if(addr){
      h+='<div class="donate-addr">'+addr+'</div>'
        +'<button class="donate-copy" data-addr="'+addr+'">'+t.copy+'</button>';
    }
    return h+'</div>';
  }

  function render(){
    var t=TXT[lang()];
    sec.innerHTML='<div class="container">'
      +'<h2 class="section-title">'+t.title+'</h2>'
      +'<p class="section-sub" style="margin-bottom:0">'+t.sub+'</p>'
      +'<div class="donate-grid">'
      + card('trc20', t.trc20, ADDR.trc20)
      + card('erc20', t.erc20, ADDR.erc20)
      +'</div>'
      +'<p class="donate-warn">⚠️ '+t.warn+'</p>'
      +'</div>';
  }
  render();

  sec.addEventListener('click',function(e){
    var b=e.target;
    if(b.classList && b.classList.contains('donate-copy')){
      var a=b.getAttribute('data-addr');
      function done(){ b.textContent=TXT[lang()].copied; setTimeout(function(){b.textContent=TXT[lang()].copy;},1500); }
      if(navigator.clipboard){ navigator.clipboard.writeText(a).then(done); }
      else{ var ta=document.createElement('textarea'); ta.value=a; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done(); }
    }
  });

  var lb=document.getElementById('langBtn');
  if(lb) lb.addEventListener('click',function(){ setTimeout(render,0); });
})();
