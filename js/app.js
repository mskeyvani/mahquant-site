(function () {
  'use strict';
  var D = window.MAHQ;
  if (!D) { console.error('MAHQuant: data.js not loaded'); return; }

  var lang  = localStorage.getItem('MAHQ_LANG')  || 'fa';
  var theme = localStorage.getItem('MAHQ_THEME') || 'dark';
  if (lang !== 'fa' && lang !== 'en') lang = 'fa';

  function T(key) { var d = D[lang]; return (d && d[key] !== undefined) ? d[key] : ''; }
  function el(id) { return document.getElementById(id); }
  function setText(id, txt) { var n = el(id); if (n && txt !== undefined && txt !== null) n.textContent = txt; }
  function setHTML(id, html) { var n = el(id); if (n && html !== undefined && html !== null) n.innerHTML = html; }

  /* ---------- THEME ---------- */
  function applyTheme() {
    document.body.classList.toggle('light', theme === 'light');
    var b = el('themeBtn');
    if (b) b.textContent = (theme === 'light') ? '☾' : '☀';
  }
  function toggleTheme() {
    theme = (theme === 'light') ? 'dark' : 'light';
    localStorage.setItem('MAHQ_THEME', theme);
    applyTheme();
  }

  /* ---------- TEXTS ---------- */
  function applyTexts() {
    document.documentElement.lang = lang;
    document.documentElement.dir  = (lang === 'fa') ? 'rtl' : 'ltr';
    document.body.dir             = (lang === 'fa') ? 'rtl' : 'ltr';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var val = T(key);
      if (val !== '') nodes[i].textContent = val;
    }
    var lb = el('langBtn');
    if (lb) lb.textContent = (lang === 'fa') ? 'EN' : 'فا';
  }

  /* ---------- PRODUCT CARD (with correct link) ---------- */
  function cardHTML(p, isPaid) {
    var L = p[lang];
    // ✅ لینک درست: TV → لینک تریدینگ‌ویو، بقیه → صفحه خرید
    var link = (p.type === 'tv' && p.link) ? p.link : D.links.purchase;
    var btnText = (p.type === 'tv') ? T('btn_tv') : T('btn_buy');
    var html = '<div class="card reveal">'
             +   '<span class="card-tag">' + L.tag + '</span>'
             +   '<h3>' + L.name + '</h3>'
             +   '<p>' + L.d + '</p>';
    if (isPaid && p.price) {
      var price = (lang === 'fa') ? (p.priceFa || p.price) : p.price;
      html += '<div class="card-price">' + price + '</div>';
    }
    html +=   '<a class="card-link" href="' + link + '" target="_blank" rel="noopener">' + btnText + '</a>'
          + '</div>';
    return html;
  }

  function renderProducts() {
    var fg = el('freeGrid');
    var pg = el('paidGrid');
    if (fg) {
      var h = '';
      for (var i = 0; i < D.freeProducts.length; i++) h += cardHTML(D.freeProducts[i], false);
      fg.innerHTML = h;
    }
    if (pg) {
      var h2 = '';
      for (var j = 0; j < D.paidProducts.length; j++) h2 += cardHTML(D.paidProducts[j], true);
      pg.innerHTML = h2;
    }
  }

  /* ---------- WHY ---------- */
  function renderWhy() {
    var box = el('whyList');
    if (!box) return;
    var items = D.why[lang].items;
    var h = '';
    for (var i = 0; i < items.length; i++) {
      h += '<div class="feature reveal">'
         +   '<div class="feature-icon">' + items[i].icon + '</div>'
         +   '<div><h4>' + items[i].t + '</h4><p>' + items[i].d + '</p></div>'
         + '</div>';
    }
    box.innerHTML = h;
  }

  /* ---------- BLOG ---------- */
  function renderBlog() {
    var grid = el('blogGrid');
    if (!grid) return;
    var list = D.articles;
    var h = '';
    for (var i = 0; i < list.length; i++) {
      var a = list[i][lang];
      h += '<div class="blog-card reveal" data-idx="' + i + '">'
         +   '<div class="blog-meta">📅 ' + a.d + ' · ⏱ ' + a.read + '</div>'
         +   '<h3>' + a.title + '</h3>'
         +   '<p>' + a.excerpt + '</p>'
         +   '<span class="read-more">' + (lang === 'fa' ? 'خواندن مقاله کامل ←' : 'Read Full Article →') + '</span>'
         + '</div>';
    }
    grid.innerHTML = h;
    var cards = grid.querySelectorAll('.blog-card');
    for (var k = 0; k < cards.length; k++) {
      cards[k].addEventListener('click', function () {
        openArticle(parseInt(this.getAttribute('data-idx'), 10));
      });
    }
  }

  function openArticle(idx) {
    var a = D.articles[idx]; if (!a) return;
    var L = a[lang];
    setText('mTitle', L.title);
    setHTML('mMeta', '📅 ' + L.d + ' &nbsp;·&nbsp; ⏱ ' + L.read);
    setHTML('mBody', L.body);
    var bg = el('modalBg');
    if (bg) bg.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    var bg = el('modalBg');
    if (bg) bg.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------- CONTACT ---------- */
  function renderContact() {
    var box = el('contactBox');
    if (!box) return;
    var c = D.contact[lang];
    box.innerHTML =
        '<div class="contact-item"><strong>' + c.email + '</strong>mahquant.trading@gmail.com</div>'
      + '<div class="contact-item"><strong>' + c.resp + '</strong>' + c.respVal + '</div>'
      + '<div class="contact-item"><strong>' + c.site + '</strong>www.mahquant.com</div>'
      + '<div class="contact-item"><strong>' + c.telegram + '</strong><a href="' + D.links.telegram + '" target="_blank" rel="noopener">@MAHQuantTradingSystem</a></div>';

    // ✅ Social icons
    var sbox = el('socialBox');
    if (sbox) {
      var sh = '';
      for (var s = 0; s < D.social.length; s++) {
        var key = D.social[s].key;
        var url = D.links[key];
        if (url) {
          sh += '<a class="social-icon" href="' + url + '" target="_blank" rel="noopener" title="' + D.social[s].label + '">'
              +   socialIconSVG(key)
              + '</a>';
        }
      }
      sbox.innerHTML = sh;
    }
    var fbox = el('footerSocial');
    if (fbox) fbox.innerHTML = sbox ? sbox.innerHTML : '';
  }

  function socialIconSVG(key) {
    var icons = {
      youtube:     '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
      tradingview: '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h2v10H7V7zm4 0h2v6H11V7zm4 0h2v4h-2V7z"/></svg>',
      telegram:    '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>',
      instagram:   '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38.66-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.93 19.86.63 19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>',
      tiktok:      '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
    };
    return icons[key] || '';
  }

  /* ---------- MASTER RENDER ---------- */
  function renderAll() {
    applyTexts();
    renderProducts();
    renderWhy();
    renderBlog();
    renderContact();
    observeReveals();
  }
  function toggleLang() {
    lang = (lang === 'fa') ? 'en' : 'fa';
    localStorage.setItem('MAHQ_LANG', lang);
    renderAll();
  }

  /* ---------- SNOW ---------- */
  var snowBox = null, idleTimer = null;
  function buildSnow() {
    snowBox = el('snow'); if (!snowBox) return;
    var count = 45, chars = ['❄','❅','❆','•'];
    for (var i = 0; i < count; i++) {
      var f = document.createElement('div');
      f.className = 'flake';
      f.textContent = chars[Math.floor(Math.random() * chars.length)];
      f.style.left = (Math.random() * 100) + 'vw';
      f.style.animationDuration = (Math.random() * 6 + 5) + 's';
      f.style.animationDelay = (Math.random() * 8) + 's';
      f.style.opacity = (Math.random() * 0.6 + 0.35).toFixed(2);
      f.style.fontSize = (Math.random() * 12 + 8) + 'px';
      snowBox.appendChild(f);
    }
  }
  function goIdle() { if (snowBox) snowBox.classList.remove('paused'); }
  function onActivity() {
    if (!snowBox) return;
    snowBox.classList.add('paused');
    if (idleTimer) clearTimeout(idleTimer);
    var secs = (D.settings && D.settings.snowIdleSeconds) || 20;
    idleTimer = setTimeout(goIdle, secs * 1000);
  }
  function initSnow() {
    buildSnow();
    window.addEventListener('mousemove', onActivity, { passive: true });
    window.addEventListener('mousedown', onActivity, { passive: true });
    window.addEventListener('wheel',     onActivity, { passive: true });
    window.addEventListener('touchstart',onActivity, { passive: true });
    window.addEventListener('keydown',   onActivity);
    onActivity();
  }

  /* ---------- SCROLL REVEAL ---------- */
  var observer = null;
  function observeReveals() {
    var items = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('in');
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add('in');
            observer.unobserve(entries[e].target);
          }
        }
      }, { threshold: 0.12 });
    }
    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  /* ---------- INIT ---------- */
  function bindUI() {
    var tb = el('themeBtn'); if (tb) tb.addEventListener('click', toggleTheme);
    var lb = el('langBtn');  if (lb) lb.addEventListener('click', toggleLang);
    var mc = el('modalClose'); if (mc) mc.addEventListener('click', closeModal);
    var mb = el('modalBg');
    if (mb) mb.addEventListener('click', function (e) { if (e.target === mb) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }
  function boot() {
    applyTheme();
    bindUI();
    renderAll();
    initSnow();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
