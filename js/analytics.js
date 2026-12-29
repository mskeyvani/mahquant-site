/* MAHQuant Analytics — first-party, cookieless, ~2KB. DNT honored. */
(function(){
"use strict";
var ENDPOINT='https://script.google.com/macros/s/AKfycbxIYvqG_wliaP2hDo2k6TfJf_ICAQAPeFFdalEE8x9wjfnr7pVPhM2alqfB3SRV27fayQ/exec?view=dash&key=9f4c2a7e8b1d6f3a0c5e9b2d7f1a4c8e6b3d9f2a5c7e1b8d4f6a9c0e3b5d7f1a';
var SITE_KEY='mqsite';
if(ENDPOINT.indexOf('PASTE_')===0) return;
var h=location.hostname;
if(h!=='mahquant.com'&&h!=='www.mahquant.com') return;
if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true) return;
if(navigator.webdriver) return;
if(/bot|crawl|spider|slurp|headless|preview/i.test(navigator.userAgent)) return;
var sid,nv='0';
try{
  sid=sessionStorage.getItem('MQ_SID');
  if(!sid){ sid=Math.random().toString(36).slice(2)+Date.now().toString(36); sessionStorage.setItem('MQ_SID',sid); }
  if(!sessionStorage.getItem('MQ_NV')){ nv='1'; sessionStorage.setItem('MQ_NV','1'); }
}catch(e){ sid='ns'+Math.random().toString(36).slice(2); }
function lang(){ try{ return localStorage.getItem('MAHQ_LANG')||'en'; }catch(e){ return 'en'; } }
function dev(){ var w=screen.width||window.innerWidth||1024; return w<640?'m':(w<1024?'t':'d'); }
function br(){ var u=navigator.userAgent;
  if(/Edg\//.test(u))return'edge'; if(/OPR\//.test(u))return'opera';
  if(/Firefox\//.test(u))return'firefox'; if(/Chrome\//.test(u))return'chrome';
  if(/Safari\//.test(u))return'safari'; return'other'; }
function refHost(){ try{ if(!document.referrer) return '';
  var u=new URL(document.referrer);
  if(u.hostname===location.hostname) return 'internal';
  return u.hostname.replace(/^www\./,''); }catch(e){ return ''; } }
function utm(){ var m=/[?&]utm_source=([^&]*)/.exec(location.search); return m?decodeURIComponent(m[1]).slice(0,40):''; }
function page(){ var p=location.pathname.replace(/\/index\.html$/,'/'); return p.slice(0,120)||'/'; }
function send(ev,extra){
  var q=['k='+SITE_KEY,'p='+encodeURIComponent(page()),'r='+encodeURIComponent(refHost()),
    'u='+encodeURIComponent(utm()),'l='+lang(),'d='+dev(),'b='+br(),
    's='+encodeURIComponent(sid),'nv='+nv,'e='+encodeURIComponent(ev||'pv')];
  if(extra) q.push('x='+encodeURIComponent(String(extra).slice(0,60)));
  try{ var i=new Image(); i.referrerPolicy='no-referrer';
    i.src=ENDPOINT+(ENDPOINT.indexOf('?')>0?'&':'?')+q.join('&')+'&_='+Date.now(); }catch(e){}
  nv='0';
}
send('pv');
window.MQ_ANALYTICS={ event:function(n,x){ send(String(n).slice(0,40),x); } };
})();
