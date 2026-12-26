/* ============================================================
   MAHQuant — App Logic
   i18n · Theme · Snow (idle-aware) · Render · Modal · Reveal
   ============================================================ */
(function () {
  'use strict';

  var D = window.MAHQ;
  if (!D) { console.error('MAHQuant: data.js not loaded'); return; }

  /* ---------- STATE ---------- */
  var lang  = localStorage.getItem('MAHQ_LANG')  || 'fa';
  var theme = localStorage.getItem('MAHQ_THEME') || 'dark';
  if (lang !== 'fa' && lang !== 'en') lang = 'fa';

  /* ---------- HELPERS ---------- */
  function T(key) {
    var d = D[lang];
    return (d && d[key] !== undefined) ? d[key] : '';
  }
  function el(id) { return document.getElementById(id); }
  function setText(id, txt) {
    var n = el(id);
    if (n && txt !== undefined && txt !== null) n.textContent = txt;
  }
  function setHTML(id, html) {
    var n = el(id);
    if (n && html !== undefined && html !== null) n.innerHTML = html;
  }

  /* ============================================================
     1. THEME
     ============================================================ */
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

  /* ============================================================
     2. TEXTS (data-i18n)
     ============================================================ */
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

  /* ============================================================
     3. RENDER — PRODUCTS
     ============================================================ */
  function cardHTML(p, isPaid) {
    var L = p[lang];
    var html = ''
      + '<div class="card reveal">'
      +   '<span class="card-tag">' + L.tag + '</span>'
      +   '<h3>' + L.name + '</h3>'
      +   '<p>' + L.d + '</p>';
    if (isPaid) {
      var price = (lang === 'fa') ? p.priceFa : p.price;
      html += '<div class="card-price">' + price + '</div>';
    }
    html +=   '<a class="card-link" href="' + D.links.purchase + '">'
          +     (lang === 'fa' ? 'مشاهده و خرید ←' : 'View & Purchase →')
          +   '</a>'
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

  /* ============================================================
     4. RENDER — WHY / FEATURES
     ============================================================ */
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

  /* ============================================================
     5. RENDER — BLOG + MODAL
     ============================================================ */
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
    var a = D.articles[idx];
    if (!a) return;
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

  /* ============================================================
     6. RENDER — CONTACT
     ============================================================ */
  function renderContact() {
    var box = el('contactBox');
    if (!box) return;
    var c = D.contact[lang];
    box.innerHTML =
        '<div class="contact-item"><strong>' + c.email + '</strong>mahquant.trading@gmail.com</div>'
      + '<div class="contact-item"><strong>' + c.resp + '</strong>' + c.respVal + '</div>'
      + '<div class="contact-item"><strong>' + c.site + '</strong>www.mahquant.com</div>'
      + '<div class="contact-item"><strong>' + c.telegram + '</strong><a href="' + D.links.telegram + '">@MAHQuantTradingSystem</a></div>';
  }

  /* ============================================================
     7. MASTER RENDER
     ============================================================ */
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

  /* ============================================================
     8. SNOW — IDLE AWARE
     Hidden while the user is active, returns after N idle seconds.
     ============================================================ */
  var snowBox = null;
  var idleTimer = null;

  function buildSnow() {
    snowBox = el('snow');
    if (!snowBox) return;
    var count = 45;
    var chars = ['❄', '❅', '❆', '•'];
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

  function goIdle() {
    if (!snowBox) return;
    snowBox.classList.remove('paused');   // snow fades back in
  }

  function onActivity() {
    if (!snowBox) return;
    snowBox.classList.add('paused');      // hide immediately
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
    onActivity();                          // start hidden
  }

  /* ============================================================
     9. SCROLL REVEAL
     ============================================================ */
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

  /* ============================================================
     10. INIT
     ============================================================ */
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
  } else {
    boot();
  }
})();
