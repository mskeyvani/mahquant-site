(function() {
  'use strict';
  
  var D = window.MAHQ;
  if (!D) {
    console.error('MAHQuant: data.js not loaded');
    return;
  }
  
  var lang = localStorage.getItem('MAHQ_LANG') || 'fa';
  var theme = localStorage.getItem('MAHQ_THEME') || 'dark';
  
  function T(key) {
    if (!D[lang] || D[lang][key] === undefined) return '';
    return D[lang][key];
  }
  
  function el(id) {
    return document.getElementById(id);
  }
  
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
  
  function applyTexts() {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';
    document.body.dir = (lang === 'fa') ? 'rtl' : 'ltr';
    
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var val = T(key);
      nodes[i].textContent = val;
    }
    
    var lb = el('langBtn');
    if (lb) lb.textContent = (lang === 'fa') ? 'EN' : 'فا';
  }
  
  function toggleLang() {
    lang = (lang === 'fa') ? 'en' : 'fa';
    localStorage.setItem('MAHQ_LANG', lang);
    applyTexts();
  }
  
  function bindUI() {
    var tb = el('themeBtn');
    if (tb) tb.addEventListener('click', toggleTheme);
    
    var lb = el('langBtn');
    if (lb) lb.addEventListener('click', toggleLang);
  }
  
  function init() {
    applyTheme();
    applyTexts();
    bindUI();
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
