/* ============================================================
   MAHQuant — match.js  ·  Tool Finder
   کوییز ۴ سوالی دوزبانه → ۳ پیشنهاد برتر با درصد تطبیق زنده
   بدون کتابخانه، بدون تصویر، بدون تایمر دائم — کاملاً افزودنی
   ============================================================ */
(function(){
"use strict";
var KEY="MQ_MATCH_V1";
function lang(){var v=null;try{v=localStorage.getItem("MAHQ_LANG");}catch(e){}return v==="fa"?"fa":"en";}
function isFa(){return lang()==="fa";}
function el(i){return document.getElementById(i);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

/* ---------------- icons ---------------- */
var ICO={
mt5:'<path d="M4 19V10m5 9V5m5 14v-6m5 6V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
tv:'<rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16V9m4 7v-4m4 4V7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
crypto:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 7.5v9M9.5 12h4.2a2.25 2.25 0 0 0 0-4.5H9.5m0 4.5h4.6a2.25 2.25 0 0 1 0 4.5H9.5M11.5 6v1.5M11.5 16.5V18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
any:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" fill="currentColor"/>',
scalp:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z" fill="currentColor"/>',
day:'<circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
swing:'<path d="M3 16c3.5 0 3.5-8 7-8s3.5 8 7 8 3.5-5 4-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
invest:'<path d="M3 18 9 11l4 3 8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 5h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
risk:'<path d="M12 2.5 4.5 6v6c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.8 12 2.3 2.4 4.1-4.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
signals:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
flow:'<path d="M2.5 15c2.5 0 3-3 6-3s3.5 3 6 3 3.5-2 7-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M2.5 19c2.5 0 3-3 6-3s3.5 3 6 3 3.5-2 7-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M8 9.5c0-2.5 2-4.5 4.5-4.5S17 7 17 9.5c0 1.5-1 2-1 3H9c0-1-1-1.5-1-3z" fill="currentColor"/>',
dca:'<ellipse cx="12" cy="6.5" rx="7" ry="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" fill="none" stroke="currentColor" stroke-width="2"/>',
free:'<rect x="3.5" y="9" width="17" height="11.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 13h17M12 9v11.5M12 9c-2.5 0-4.5-1-4.5-2.6S9 4 12 9zm0 0c2.5 0 4.5-1 4.5-2.6S15 4 12 9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
value:'<path d="M3.5 11.5V4.5a1 1 0 0 1 1-1h7l9 9-8 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/>',
premium:'<path d="M3 8.5 7.5 12 12 4.5 16.5 12 21 8.5 19 19H5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
plans:'<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>'
};
function svg(k){return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">'+(ICO[k]||ICO.any)+'</svg>';}

/* ---------------- copy ---------------- */
var TXT={
en:{kicker:"TOOL FINDER",title:"Which MAHQuant tool fits you?",sub:"Four quick questions. A ranked shortlist built from your platform, style, priority and budget — in about 30 seconds.",
 hero:"Not sure which tool fits you? Take the 30-second match",
 step:"Question {n} of 4",lead:"Leading match",press:"Tip: press 1–4",back:"Back",restart:"Start over",browse:"Browse all products",
 recap:"Your answers",edit:"Edit",resultTitle:"Your top 3 matches",resultSub:"Ranked by fit across your four answers. Change any answer to re-rank instantly.",
 match:"match",show:"Show on page",preview:"Live preview",why:"Why it fits",rank:["Best fit","Runner-up","Also great"],
 qs:[{t:"Where do you trade?",o:[["MetaTrader 5","Panels, EAs, manual execution"],["TradingView","Invite-only indicators"],["Crypto & Bitcoin","Sheets, web dashboards"],["Not sure yet","Show me the strongest options"]]},
     {t:"What is your trading style?",o:[["Scalping","Seconds to minutes, many entries"],["Day trading","In and out within the session"],["Swing trading","Positions held for days"],["Long-term investing","Weeks, months, full cycles"]]},
     {t:"What matters most right now?",o:[["Risk & position control","Limits, protection, discipline"],["Precise entry signals","Clear BUY/SELL with SL & TP"],["Institutional order flow","See what the whales are doing"],["Bitcoin accumulation","Buy and sell across the cycle"]]},
     {t:"What budget do you have in mind?",o:[["Free first","Start with the free tools"],["Under $60","Best value paid systems"],["Lifetime premium","One payment, ongoing updates"],["Show me the plans","Subscription & tiered access"]]}],
 why:{mt5:"Runs natively in MetaTrader 5",tv:"Built for TradingView charts",crypto:"Designed for crypto markets",scalp:"Fast enough for scalping",day:"Tuned for intraday decisions",swing:"Holds up on multi-day swings",invest:"Made for long-horizon cycles",risk:"Hard risk limits and protection",signals:"Explicit entry, stop and targets",flow:"Tracks institutional positioning",dca:"Cycle-aware accumulation engine",free:"Free license, updates included",value:"Strong value for the price",premium:"Lifetime license, premium build",plans:"Flexible plans and tiers",manual:"Manual — never trades without you",auto:"Automated trend engine",web:"Live web dashboard",sheets:"Runs inside Google Sheets"},
 cta:{buy:"Get license",free:"Get free license",tv:"View on TradingView",plans:"See plans"}},
fa:{kicker:"ابزار یاب",title:"کدام ابزار MAHQuant برای شماست؟",sub:"چهار پرسش کوتاه؛ یک فهرست رتبه‌بندی‌شده بر اساس پلتفرم، سبک، اولویت و بودجه شما — در حدود ۳۰ ثانیه.",
 hero:"مطمئن نیستید کدام ابزار مناسب شماست؟ تست ۳۰ ثانیه‌ای",
 step:"پرسش {n} از ۴",lead:"بیشترین تطبیق",press:"نکته: کلیدهای ۱ تا ۴",back:"بازگشت",restart:"شروع دوباره",browse:"مشاهده همه محصولات",
 recap:"پاسخ‌های شما",edit:"ویرایش",resultTitle:"۳ پیشنهاد برتر شما",resultSub:"رتبه‌بندی بر اساس هر چهار پاسخ. هر پاسخ را تغییر دهید تا رتبه‌ها فوراً عوض شوند.",
 match:"تطبیق",show:"نمایش در صفحه",preview:"پیش‌نمایش زنده",why:"چرا مناسب شماست",rank:["بهترین انتخاب","گزینه دوم","گزینه عالی دیگر"],
 qs:[{t:"کجا معامله می‌کنید؟",o:[["متاتریدر ۵","پنل‌ها، اکسپرت‌ها، اجرای دستی"],["تریدینگ‌ویو","اندیکاتورهای invite-only"],["رمزارز و بیت‌کوین","گوگل‌شیت و داشبورد وب"],["هنوز مطمئن نیستم","قوی‌ترین گزینه‌ها را نشان بده"]]},
     {t:"سبک معاملاتی شما چیست؟",o:[["اسکالپ","ثانیه تا دقیقه، ورودهای زیاد"],["معامله روزانه","ورود و خروج در همان سشن"],["سوئینگ","پوزیشن‌های چندروزه"],["سرمایه‌گذاری بلندمدت","هفته‌ها، ماه‌ها، سیکل کامل"]]},
     {t:"الان چه چیزی از همه مهم‌تر است؟",o:[["کنترل ریسک و پوزیشن","حدود، محافظت، انضباط"],["سیگنال ورود دقیق","BUY/SELL شفاف با حد ضرر و سود"],["جریان سفارش نهادی","ببینید وال‌ها چه می‌کنند"],["انباشت بیت‌کوین","خرید و فروش در طول سیکل"]]},
     {t:"چه بودجه‌ای در نظر دارید؟",o:[["اول رایگان","شروع با ابزارهای رایگان"],["زیر ۶۰ دلار","بهترین ارزش در محصولات پولی"],["مادام‌العمر","یک پرداخت، آپدیت مستمر"],["پلن‌ها را نشان بده","دسترسی اشتراکی و پله‌ای"]]}],
 why:{mt5:"اجرای بومی در متاتریدر ۵",tv:"ساخته‌شده برای چارت تریدینگ‌ویو",crypto:"طراحی‌شده برای بازار رمزارز",scalp:"به‌اندازه کافی سریع برای اسکالپ",day:"تنظیم‌شده برای تصمیم‌های درون‌روز",swing:"مناسب پوزیشن‌های چندروزه",invest:"برای افق‌های بلندمدت و سیکل‌ها",risk:"حدود سخت ریسک و لایه‌های محافظت",signals:"ورود، حد ضرر و اهداف مشخص",flow:"ردیابی موقعیت‌های نهادی",dca:"موتور انباشت آگاه از سیکل",free:"لایسنس رایگان همراه با آپدیت",value:"ارزش عالی نسبت به قیمت",premium:"لایسنس مادام‌العمر، ساخت حرفه‌ای",plans:"پلن‌ها و سطوح دسترسی منعطف",manual:"دستی — بدون کلیک شما معامله نمی‌کند",auto:"موتور خودکار روند",web:"داشبورد وب زنده",sheets:"اجرا داخل گوگل شیت"},
 cta:{buy:"دریافت لایسنس",free:"دریافت لایسنس رایگان",tv:"مشاهده در تریدینگ‌ویو",plans:"مشاهده پلن‌ها"}}
};
function t(){return TXT[lang()];}
function num(n){ if(!isFa()) return String(n); return String(n).replace(/[0-9]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹"[+d];}); }

/* ---------------- questions & weights ---------------- */
var Q=[
 {k:"platform",icons:["mt5","tv","crypto","any"],w:[{mt5:4},{tv:4},{crypto:4},{}]},
 {k:"style",icons:["scalp","day","swing","invest"],w:[{scalp:3,day:1},{day:3,scalp:1,swing:1},{swing:3,day:1},{invest:4,swing:1}]},
 {k:"priority",icons:["risk","signals","flow","dca"],w:[{risk:4,manual:1},{signals:4},{flow:5},{dca:5}]},
 {k:"budget",icons:["free","value","premium","plans"],w:[{free:4},{value:3,free:1},{premium:4,auto:1},{plans:4}]}
];

/* ---------------- catalogue ---------------- */
var P=[
{id:"position-manager",tags:["mt5","risk","scalp","day","swing","free","manual"],n:{en:"MAHQuant Position Manager",fa:"مدیر پوزیشن MAHQuant"},g:{en:"MT5 Panel · v20.2",fa:"پنل MT5 · نسخه ۲۰.۲"},p:{en:"Free",fa:"رایگان"},cta:"free",url:"purchase.html?product=positionmanager&plan=free"},
{id:"atr-scalp",tags:["mt5","signals","scalp","day","free"],n:{en:"MAHQuant ATR Scalp",fa:"اسکلپ ATR ماه‌کوانت"},g:{en:"MT5 Signal",fa:"سیگنال MT5"},p:{en:"Free",fa:"رایگان"},cta:"free",url:"free-atr-scalp.html"},
{id:"smart-timing",tags:["mt5","risk","day","swing","free","manual"],n:{en:"Smart Timing Assistant",fa:"دستیار زمان‌بندی هوشمند"},g:{en:"MT5 Panel",fa:"پنل MT5"},p:{en:"Free",fa:"رایگان"},cta:"free",url:"free-smart-timing.html"},
{id:"renko-shadow",tags:["tv","signals","scalp","day","value"],n:{en:"Renko Shadow Master Pro",fa:"رنکو شیدو مستر پرو"},g:{en:"TradingView",fa:"تریدینگ‌ویو"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/"},
{id:"fractal-signal",tags:["tv","signals","day","scalp","value"],n:{en:"High-Low Fractal Signal",fa:"سیگنال فراکتال High-Low"},g:{en:"TradingView · ORB",fa:"تریدینگ‌ویو · ORB"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/"},
{id:"supply-demand",tags:["tv","signals","swing","day","value"],n:{en:"Multi-Timeframe Supply & Demand",fa:"عرضه و تقاضای چندتایم‌فریمی"},g:{en:"TradingView · SMC",fa:"تریدینگ‌ویو · SMC"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/"},
{id:"sessions",tags:["tv","signals","day","scalp","value"],n:{en:"Sessions Indicator",fa:"اندیکاتور سشن‌ها"},g:{en:"TradingView",fa:"تریدینگ‌ویو"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/"},
{id:"weekly-daily-hl",tags:["tv","signals","swing","day","value"],n:{en:"Weekly & Daily High-Low Levels",fa:"سطوح هفتگی و روزانه High-Low"},g:{en:"TradingView",fa:"تریدینگ‌ویو"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/"},
{id:"divergence",tags:["tv","signals","swing","value"],n:{en:"Divergence for Many Indicators",fa:"واگرایی برای چند اندیکاتور"},g:{en:"TradingView",fa:"تریدینگ‌ویو"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/U9OQUFv6-MAHQuant-IND-Divergence-v1-0/"},
{id:"sp2l",tags:["tv","signals","day","swing","value"],n:{en:"SP2L Ultimate Strategy",fa:"استراتژی نهایی SP2L"},g:{en:"TradingView · FVG",fa:"تریدینگ‌ویو · FVG"},p:{en:"TradingView",fa:"تریدینگ‌ویو"},cta:"tv",url:"https://www.tradingview.com/script/nhyHHJmD-MAHQuant-IND-SP2L-Ultimate-v1-0/"},
{id:"trailedge",tags:["mt5","signals","day","swing","value","auto"],n:{en:"MAHQuant TrailEdge Signals",fa:"سیگنال‌های TrailEdge"},g:{en:"MT5 · Lifetime",fa:"MT5 · مادام‌العمر"},p:{en:"$59",fa:"۵۹ دلار"},cta:"buy",url:"purchase.html?product=trailedge"},
{id:"rainbow",tags:["mt5","signals","swing","invest","premium","auto"],n:{en:"MAHQuant Rainbow",fa:"رینبو MAHQuant"},g:{en:"MT5 · Lifetime",fa:"MT5 · مادام‌العمر"},p:{en:"$79",fa:"۷۹ دلار"},cta:"buy",url:"purchase.html?product=rainbow"},
{id:"whale-sonar",tags:["crypto","flow","day","swing","plans","web"],n:{en:"MAHQuant Whale Sonar",fa:"وِیل سونار MAHQuant"},g:{en:"Order-flow engine",fa:"موتور جریان سفارش"},p:{en:"Plans",fa:"پلن‌ها"},cta:"plans",url:"purchase.html?product=whalesonar",extra:"sonar-preview.html"},
{id:"btc-system",tags:["crypto","dca","invest","plans","sheets"],n:{en:"MAHQuant BTC Trading System",fa:"سیستم معاملاتی بیت‌کوین"},g:{en:"DCA engine · Sheets",fa:"موتور DCA · گوگل‌شیت"},p:{en:"Plans",fa:"پلن‌ها"},cta:"plans",url:"purchase.html?product=mahquant"}
];

/* ---------------- state ---------------- */
var A=[null,null,null,null], step=0, view="quiz", sec=null, visible=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify({a:A,s:step,v:view}));}catch(e){}}
function load(){try{var d=JSON.parse(localStorage.getItem(KEY)||"null");if(d&&d.a&&d.a.length===4){A=d.a;step=Math.min(3,Math.max(0,d.s||0));view=(d.v==="result"&&A.every(function(x){return x!==null;}))?"result":"quiz";}}catch(e){}}
function weights(){var w={};for(var i=0;i<4;i++){if(A[i]===null)continue;var m=Q[i].w[A[i]];for(var k in m)w[k]=(w[k]||0)+m[k];}return w;}
function ranked(){
  var w=weights(), out=[];
  for(var i=0;i<P.length;i++){var s=0;for(var j=0;j<P[i].tags.length;j++){var tg=P[i].tags[j];if(w[tg])s+=w[tg];}out.push({p:P[i],s:s,i:i});}
  out.sort(function(a,b){return b.s-a.s||a.i-b.i;});
  var top=out[0].s||1;
  for(var k=0;k<out.length;k++){out[k].pct=out[0].s?Math.max(46,Math.round(out[k].s/top*97)):60;}
  return out;
}
function answered(){return A.filter(function(x){return x!==null;}).length;}

/* ---------------- CSS ---------------- */
function css(){
var s=document.createElement("style");
s.textContent=
"#match{position:relative;overflow:hidden;scroll-margin-top:112px}"
+".mqz-bg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(620px 340px at 12% 8%,rgba(212,175,55,.16),transparent 65%),radial-gradient(560px 320px at 88% 22%,rgba(57,208,216,.13),transparent 65%),radial-gradient(680px 380px at 55% 108%,rgba(167,139,250,.12),transparent 68%);opacity:.9}"
+".mqz-bg::after{content:'';position:absolute;inset:-25%;background:conic-gradient(from 0deg,transparent 0deg,rgba(212,175,55,.10) 60deg,transparent 130deg,rgba(57,208,216,.10) 210deg,transparent 290deg,rgba(61,220,132,.08) 340deg,transparent 360deg);animation:mqzSpin 46s linear infinite;animation-play-state:paused}"
+"#match.mqz-vis .mqz-bg::after{animation-play-state:running}"
+"@keyframes mqzSpin{to{transform:rotate(360deg)}}"
+"body.light .mqz-bg{opacity:.55}"
+".mqz .container{position:relative;z-index:1}"
+".mqz-kicker{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:2.4px;color:var(--gold);border:1px solid var(--border);background:var(--gold-soft);padding:6px 14px;border-radius:20px;margin-bottom:14px}"
+".mqz-kicker i{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 4px rgba(212,175,55,.18)}"
+".mqz-console{position:relative;display:grid;grid-template-columns:230px 1fr;gap:0;border-radius:20px;background:var(--card);border:1px solid var(--border);box-shadow:0 24px 60px rgba(0,0,0,.34);overflow:hidden}"
+"body.light .mqz-console{box-shadow:0 24px 60px rgba(26,32,53,.12)}"
+".mqz-console::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--gold),#39d0d8 42%,#3ddc84 72%,#a78bfa)}"
+".mqz-rail{padding:26px 20px;border-inline-end:1px solid var(--border);background:linear-gradient(180deg,rgba(212,175,55,.05),transparent 60%)}"
+".mqz-node{display:flex;align-items:center;gap:11px;width:100%;background:none;border:0;padding:10px 8px;border-radius:11px;cursor:default;font-family:inherit;color:var(--muted);text-align:start;transition:background .2s,color .2s}"
+".mqz-node b{flex:0 0 auto;width:27px;height:27px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:800;border:1px solid var(--border);background:var(--bg2);color:var(--muted);transition:all .25s}"
+".mqz-node span{font-size:13px;font-weight:600;line-height:1.4}"
+".mqz-node.done{cursor:pointer;color:var(--text)}"
+".mqz-node.done b{background:rgba(61,220,132,.16);border-color:#3ddc84;color:#3ddc84}"
+".mqz-node.done:hover{background:var(--gold-soft)}"
+".mqz-node.on{color:var(--text)}"
+".mqz-node.on b{background:linear-gradient(135deg,#e3b62a,#c99711);border-color:transparent;color:#0a0e1a;box-shadow:0 0 0 4px rgba(212,175,55,.16)}"
+".mqz-main{padding:26px 28px 24px;min-width:0}"
+".mqz-bar{height:5px;border-radius:6px;background:var(--bg2);border:1px solid var(--border);overflow:hidden}"
+".mqz-bar i{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,var(--gold),#39d0d8 60%,#3ddc84);transition:width .45s cubic-bezier(.4,0,.2,1)}"
+".mqz-meta{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0 18px;font-size:12.5px;color:var(--muted)}"
+".mqz-live{display:inline-flex;align-items:center;gap:8px;font-weight:700;color:var(--text)}"
+".mqz-live em{font-style:normal;color:var(--gold)}"
+".mqz-live u{display:block;width:56px;height:4px;border-radius:4px;background:var(--bg2);text-decoration:none;overflow:hidden}"
+".mqz-live u i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),#3ddc84);transition:width .4s}"
+".mqz-body{min-height:264px}"
+".mqz-body.fade{opacity:0;transform:translateY(8px)}"
+".mqz-body{transition:opacity .22s,transform .22s}"
+".mqz-q{font-size:21px;font-weight:700;margin-bottom:16px;line-height:1.45}"
+".mqz-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}"
+".mqz-opt{position:relative;display:flex;align-items:flex-start;gap:13px;padding:16px 16px;border-radius:14px;border:1px solid var(--border);background:var(--bg2);cursor:pointer;font-family:inherit;text-align:start;color:var(--text);transition:transform .18s,border-color .18s,box-shadow .18s,background .18s;overflow:hidden}"
+".mqz-opt::after{content:'';position:absolute;inset-inline-start:0;top:0;bottom:0;width:3px;background:var(--acc);opacity:0;transition:opacity .2s}"
+".mqz-opt:hover{transform:translateY(-3px);border-color:var(--acc);box-shadow:0 14px 30px rgba(0,0,0,.3)}"
+"body.light .mqz-opt:hover{box-shadow:0 14px 30px rgba(26,32,53,.12)}"
+".mqz-opt:hover::after,.mqz-opt.sel::after{opacity:1}"
+".mqz-opt.sel{border-color:var(--acc);background:var(--card)}"
+".mqz-opt:focus-visible{outline:2px solid var(--acc);outline-offset:2px}"
+".mqz-oi{flex:0 0 auto;width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,transparent);border:1px solid color-mix(in srgb,var(--acc) 34%,transparent)}"
+".mqz-ot{min-width:0}"
+".mqz-ot b{display:block;font-size:15px;font-weight:700;margin-bottom:3px}"
+".mqz-ot span{display:block;font-size:12.5px;color:var(--muted);line-height:1.6}"
+".mqz-key{position:absolute;top:10px;inset-inline-end:12px;font-size:11px;font-weight:800;color:var(--muted);opacity:.7}"
+".mqz-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:20px;padding-top:16px;border-top:1px solid var(--border)}"
+".mqz-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:10px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;border:1px solid var(--border);background:var(--bg2);color:var(--text);transition:all .18s}"
+".mqz-btn:hover{border-color:var(--gold);color:var(--gold)}"
+".mqz-btn.gold{background:linear-gradient(135deg,#e3b62a,#c99711);border-color:transparent;color:#0a0e1a}"
+".mqz-btn.gold:hover{color:#0a0e1a;transform:translateY(-2px);box-shadow:0 10px 24px rgba(212,175,55,.3)}"
+".mqz-btn:disabled{opacity:.4;cursor:default;transform:none;box-shadow:none}"
+".mqz-tip{margin-inline-start:auto;font-size:12px;color:var(--muted)}"
+".mqz-recap{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}"
+".mqz-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 13px;border-radius:20px;border:1px dashed var(--border);background:var(--bg2);color:var(--muted);font-size:12px;font-family:inherit;cursor:pointer;transition:all .18s}"
+".mqz-chip b{color:var(--text);font-weight:700}"
+".mqz-chip:hover{border-color:var(--gold);border-style:solid;color:var(--gold)}"
+".mqz-res{display:flex;flex-direction:column;gap:12px}"
+".mqz-card{display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:center;padding:16px 18px;border-radius:15px;border:1px solid var(--border);background:var(--bg2);transition:border-color .2s,transform .2s,box-shadow .2s;animation:mqzIn .42s both}"
+".mqz-card:nth-child(2){animation-delay:.08s}.mqz-card:nth-child(3){animation-delay:.16s}"
+"@keyframes mqzIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}"
+".mqz-card:hover{border-color:var(--acc);transform:translateY(-2px);box-shadow:0 14px 34px rgba(0,0,0,.3)}"
+"body.light .mqz-card:hover{box-shadow:0 14px 34px rgba(26,32,53,.12)}"
+".mqz-card.first{border-color:color-mix(in srgb,var(--gold) 55%,var(--border));background:linear-gradient(135deg,var(--gold-soft),var(--bg2) 55%)}"
+".mqz-ring{position:relative;width:62px;height:62px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:conic-gradient(var(--acc) calc(var(--p)*1%),var(--border) 0)}"
+".mqz-ring::before{content:'';position:absolute;inset:5px;border-radius:50%;background:var(--card)}"
+".mqz-ring b{position:relative;font-size:15px;font-weight:800;color:var(--text)}"
+".mqz-ring b i{font-style:normal;font-size:10px;color:var(--muted)}"
+".mqz-info{min-width:0}"
+".mqz-rank{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:1px;color:var(--acc);text-transform:uppercase;margin-bottom:4px}"
+".mqz-info h3{font-size:16.5px;font-weight:700;line-height:1.4;margin-bottom:4px}"
+".mqz-sub{font-size:12px;color:var(--muted);margin-bottom:8px}"
+".mqz-why{display:flex;flex-wrap:wrap;gap:6px}"
+".mqz-why span{font-size:11.5px;color:var(--text);background:color-mix(in srgb,var(--acc) 12%,transparent);border:1px solid color-mix(in srgb,var(--acc) 30%,transparent);padding:3px 9px;border-radius:14px}"
+".mqz-act{display:flex;flex-direction:column;gap:7px;align-items:stretch;min-width:150px}"
+".mqz-price{font-size:13px;font-weight:800;color:var(--gold);text-align:center}"
+".mqz-mini{font-size:12px;color:var(--muted);text-align:center;background:none;border:0;cursor:pointer;font-family:inherit;text-decoration:underline;padding:2px}"
+".mqz-mini:hover{color:var(--gold)}"
+".mqz-hero{display:inline-flex;align-items:center;gap:9px;margin-top:24px;padding:9px 18px;border-radius:22px;border:1px dashed color-mix(in srgb,var(--gold) 55%,var(--border));color:var(--gold);font-size:13px;font-weight:600;background:var(--gold-soft);transition:all .2s}"
+".mqz-hero:hover{border-style:solid;transform:translateY(-2px);box-shadow:0 10px 24px rgba(212,175,55,.2)}"
+".mqz-spark{position:absolute;width:6px;height:6px;border-radius:50%;pointer-events:none;animation:mqzSpark .9s ease-out forwards}"
+"@keyframes mqzSpark{from{opacity:1;transform:translate(0,0) scale(1)}to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}"
+".card.mqz-hit{border-color:var(--gold)!important;box-shadow:0 0 0 3px rgba(212,175,55,.28),0 18px 42px rgba(0,0,0,.5)!important;animation:mqzHit 2.4s ease-out}"
+"@keyframes mqzHit{0%,100%{box-shadow:0 0 0 3px rgba(212,175,55,.28),0 18px 42px rgba(0,0,0,.5)}50%{box-shadow:0 0 0 8px rgba(212,175,55,.12),0 18px 42px rgba(0,0,0,.5)}}"
+".mqz-console *::-webkit-scrollbar{width:9px;height:9px}"
+".mqz-console *::-webkit-scrollbar-track{background:var(--bg2);border-radius:8px}"
+".mqz-console *::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--gold),#c99711);border-radius:8px;border:2px solid var(--bg2)}"
+".mqz-console *::-webkit-scrollbar-thumb:hover{background:#39d0d8}"
+".mqz-console *{scrollbar-width:thin;scrollbar-color:var(--gold) var(--bg2)}"
+"@media(max-width:900px){.mqz-console{grid-template-columns:1fr}.mqz-rail{display:flex;gap:6px;overflow-x:auto;padding:14px 16px;border-inline-end:0;border-bottom:1px solid var(--border)}.mqz-node{flex:0 0 auto;padding:7px 10px}.mqz-node span{display:none}.mqz-main{padding:20px 18px}}"
+"@media(max-width:640px){.mqz-opts{grid-template-columns:1fr}.mqz-q{font-size:18px}.mqz-card{grid-template-columns:52px 1fr;gap:12px;padding:14px}.mqz-ring{width:52px;height:52px}.mqz-act{grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;min-width:0}.mqz-act .mqz-btn{flex:1 1 140px;justify-content:center}.mqz-price{flex:0 0 auto}.mqz-tip{display:none}.mqz-body{min-height:0}}"
+"@media (prefers-reduced-motion: reduce){.mqz-bg::after,.mqz-card,.card.mqz-hit,.mqz-spark{animation:none!important}.mqz-body,.mqz-opt,.mqz-card{transition:none}}"
;document.head.appendChild(s);
}

/* ---------------- shell ---------------- */
function build(){
  var products=el("products"); if(!products) return false;
  sec=document.createElement("section");
  sec.id="match"; sec.className="mqz";
  sec.innerHTML='<div class="mqz-bg" aria-hidden="true"></div><div class="container">'
   +'<span class="mqz-kicker"><i></i><span id="mqzKick"></span></span>'
   +'<h2 class="section-title" id="mqzTitle"></h2>'
   +'<p class="section-sub" id="mqzSub"></p>'
   +'<div class="mqz-console"><aside class="mqz-rail" id="mqzRail"></aside><div class="mqz-main">'
   +'<div class="mqz-bar"><i id="mqzFill"></i></div>'
   +'<div class="mqz-meta"><span id="mqzStep"></span><span class="mqz-live" id="mqzLive" aria-live="polite"></span></div>'
   +'<div class="mqz-body" id="mqzBody"></div>'
   +'<div class="mqz-foot" id="mqzFoot"></div>'
   +'</div></div></div>';
  products.parentNode.insertBefore(sec,products);
  var hc=document.querySelector(".hero .container");
  if(hc){
    var a=document.createElement("a"); a.className="mqz-hero"; a.id="mqzHero"; a.href="#match";
    hc.appendChild(a);
  }
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      for(var i=0;i<en.length;i++){ visible=en[i].isIntersecting; sec.classList.toggle("mqz-vis",visible); }
    },{threshold:.06}).observe(sec);
  } else sec.classList.add("mqz-vis");
  return true;
}

var ACC=["var(--gold)","#39d0d8","#3ddc84","#a78bfa"];
function rail(){
  var h="";
  for(var i=0;i<4;i++){
    var cls="mqz-node"+(A[i]!==null?" done":"")+((view==="quiz"&&i===step)?" on":"");
    h+='<button type="button" class="'+cls+'" data-step="'+i+'"'+(A[i]===null&&i!==step?' disabled':'')+'><b>'+(A[i]!==null?"✓":num(i+1))+'</b><span>'+esc(t().qs[i].t)+'</span></button>';
  }
  el("mqzRail").innerHTML=h;
}
function meta(){
  var done=view==="result"?4:answered();
  el("mqzFill").style.width=(done/4*100)+"%";
  el("mqzStep").textContent=view==="result"?t().resultTitle:t().step.replace("{n}",num(step+1));
  var live=el("mqzLive");
  if(answered()===0){live.innerHTML="";return;}
  var r=ranked()[0];
  live.innerHTML=esc(t().lead)+': <em>'+esc(r.p.n[lang()])+'</em> <u><i style="width:'+r.pct+'%"></i></u> '+num(r.pct)+'٪'.replace("٪",isFa()?"٪":"%");
}
function questionHTML(){
  var q=t().qs[step], h='<h3 class="mqz-q">'+esc(q.t)+'</h3><div class="mqz-opts" role="group">';
  for(var i=0;i<4;i++){
    h+='<button type="button" class="mqz-opt'+(A[step]===i?" sel":"")+'" data-opt="'+i+'" style="--acc:'+ACC[i]+'" aria-pressed="'+(A[step]===i)+'">'
      +'<span class="mqz-key">'+num(i+1)+'</span>'
      +'<span class="mqz-oi">'+svg(Q[step].icons[i])+'</span>'
      +'<span class="mqz-ot"><b>'+esc(q.o[i][0])+'</b><span>'+esc(q.o[i][1])+'</span></span></button>';
  }
  return h+"</div>";
}
function whyChips(p){
  var w=weights(), hits=[];
  for(var i=0;i<p.tags.length;i++){var tg=p.tags[i];if(w[tg])hits.push({t:tg,v:w[tg]});}
  hits.sort(function(a,b){return b.v-a.v;});
  var h="";
  for(var j=0;j<Math.min(2,hits.length);j++) h+="<span>"+esc(t().why[hits[j].t]||hits[j].t)+"</span>";
  if(!h) h="<span>"+esc(t().why[p.tags[0]])+"</span>";
  return h;
}
function resultHTML(){
  var r=ranked().slice(0,3), h='<div class="mqz-recap">';
  for(var i=0;i<4;i++){
    if(A[i]===null) continue;
    h+='<button type="button" class="mqz-chip" data-step="'+i+'" title="'+esc(t().edit)+'">'+esc(t().qs[i].t.replace(/\?|؟/g,""))+': <b>'+esc(t().qs[i].o[A[i]][0])+'</b> ✎</button>';
  }
  h+='</div><div class="mqz-res">';
  for(var k=0;k<r.length;k++){
    var p=r[k].p, acc=k===0?"var(--gold)":(k===1?"#39d0d8":"#3ddc84");
    var ext=p.cta==="tv"?' target="_blank" rel="noopener"':"";
    h+='<article class="mqz-card'+(k===0?" first":"")+'" style="--acc:'+acc+'">'
      +'<div class="mqz-ring" style="--p:'+r[k].pct+'"><b>'+num(r[k].pct)+'<i>'+(isFa()?"٪":"%")+'</i></b></div>'
      +'<div class="mqz-info"><span class="mqz-rank">'+esc(t().rank[k])+'</span>'
      +'<h3>'+esc(p.n[lang()])+'</h3><div class="mqz-sub">'+esc(p.g[lang()])+' · '+esc(t().match)+'</div>'
      +'<div class="mqz-why">'+whyChips(p)+'</div></div>'
      +'<div class="mqz-act"><span class="mqz-price">'+esc(p.p[lang()])+'</span>'
      +'<a class="mqz-btn gold" href="'+p.url+'"'+ext+'>'+esc(t().cta[p.cta])+'</a>'
      +'<button type="button" class="mqz-mini" data-show="'+p.id+'">'+esc(t().show)+'</button>'
      +(p.extra?'<a class="mqz-mini" href="'+p.extra+'">'+esc(t().preview)+'</a>':"")
      +'</div></article>';
  }
  return h+"</div>";
}
function foot(){
  var h="";
  if(view==="quiz"){
    h+='<button type="button" class="mqz-btn" id="mqzBack"'+(step===0?" disabled":"")+'>← '+esc(t().back)+'</button>';
    if(answered()>0) h+='<button type="button" class="mqz-btn" id="mqzReset">'+esc(t().restart)+'</button>';
    h+='<span class="mqz-tip">'+esc(t().press)+'</span>';
  }else{
    h+='<button type="button" class="mqz-btn gold" id="mqzReset">'+esc(t().restart)+'</button>'
      +'<a class="mqz-btn" href="#products">'+esc(t().browse)+'</a>';
  }
  el("mqzFoot").innerHTML=h;
}
function paint(){
  if(!sec) return;
  sec.setAttribute("dir",isFa()?"rtl":"ltr");
  el("mqzKick").textContent=t().kicker;
  el("mqzTitle").textContent=t().title;
  el("mqzSub").textContent=view==="result"?t().resultSub:t().sub;
  var hero=el("mqzHero");
  if(hero) hero.innerHTML='<span>'+esc(t().hero)+'</span><span aria-hidden="true">'+(isFa()?"←":"→")+'</span>';
  rail(); meta(); foot();
  el("mqzBody").innerHTML=view==="result"?resultHTML():questionHTML();
}
function swap(fn){
  var b=el("mqzBody");
  b.classList.add("fade");
  setTimeout(function(){ fn(); paint(); b.classList.remove("fade"); },170);
}
function sparks(){
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var host=el("mqzBody"); if(!host) return;
  host.style.position="relative";
  var cols=["#d4af37","#39d0d8","#3ddc84","#a78bfa"];
  for(var i=0;i<12;i++){
    var s=document.createElement("span");
    s.className="mqz-spark";
    s.style.background=cols[i%4];
    s.style.left=(12+Math.random()*76)+"%";
    s.style.top=(20+Math.random()*40)+"%";
    s.style.setProperty("--dx",(Math.random()*90-45)+"px");
    s.style.setProperty("--dy",(-40-Math.random()*70)+"px");
    host.appendChild(s);
    (function(n){setTimeout(function(){ if(n.parentNode) n.parentNode.removeChild(n); },950);})(s);
  }
}
function choose(i){
  A[step]=i; save();
  if(step<3){ swap(function(){ step++; }); }
  else { swap(function(){ view="result"; }); setTimeout(sparks,220); }
  save();
}
function goto(i){ swap(function(){ step=i; view="quiz"; }); save(); }
function reset(){ A=[null,null,null,null]; step=0; view="quiz"; save(); swap(function(){}); }
function show(id){
  var node=document.querySelector('.card [data-pid="'+id+'"]');
  var card=node?node.closest(".card"):null;
  if(!card){ location.href="#products"; return; }
  card.classList.add("in");
  card.scrollIntoView({behavior:"smooth",block:"center"});
  setTimeout(function(){
    card.classList.add("mqz-hit");
    setTimeout(function(){ card.classList.remove("mqz-hit"); },2500);
  },520);
}

/* ---------------- events ---------------- */
function bind(){
  sec.addEventListener("click",function(e){
    var n=e.target.closest?e.target.closest("[data-opt],[data-step],[data-show],#mqzBack,#mqzReset"):null;
    if(!n) return;
    if(n.hasAttribute("data-opt")){ choose(+n.getAttribute("data-opt")); return; }
    if(n.hasAttribute("data-show")){ show(n.getAttribute("data-show")); return; }
    if(n.id==="mqzBack"){ if(step>0) goto(step-1); return; }
    if(n.id==="mqzReset"){ reset(); return; }
    if(n.hasAttribute("data-step")){ var s=+n.getAttribute("data-step"); if(A[s]!==null||s===step) goto(s); }
  });
  document.addEventListener("keydown",function(e){
    if(!visible||view!=="quiz") return;
    var tag=(e.target&&e.target.tagName)||"";
    if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT") return;
    var k=e.key;
    if(k>="1"&&k<="4"){ e.preventDefault(); choose(+k-1); }
    else if(k==="Backspace"&&step>0){ e.preventDefault(); goto(step-1); }
  });
  var lb=el("langBtn");
  if(lb) lb.addEventListener("click",function(){ setTimeout(paint,0); });
}

/* ---------------- init ---------------- */
function init(){
  load(); css();
  if(!build()) return;
  bind(); paint();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
