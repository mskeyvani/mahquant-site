/* ============================================================
   MAHQuant — pro.js
   فاز ۱: اعلان v20.2 · بج کارت‌ها · FAQ + Schema · دکمه طلایی خرید
   تلگرام شناور · مودال حریم خصوصی · اصلاح پرش لنگرها
   کاملاً افزودنی — منطق سایت دست‌نخورده می‌ماند.
   ============================================================ */
(function(){
"use strict";

function lang(){ var v=null; try{ v=localStorage.getItem("MAHQ_LANG"); }catch(e){} return v==="fa"?"fa":"en"; }
function el(id){ return document.getElementById(id); }
function t(){ return TXT[lang()]; }

var TXT={
  en:{ ann:"Position Manager v20.2 is live — 100+ features across 5 pages, with a complete bilingual user guide.",
       annLink:"See the product", dismiss:"Dismiss announcement",
       faqTitle:"Frequently Asked Questions", faqSub:"Payment, delivery and licenses — everything to know before you buy.",
       navFaq:"FAQ", navAbout:"About", navSuite:"Analysis Suite", badgeFree:"FREE", badgeLive:"LIVE",
       tg:"Chat on Telegram", moreSocial:"More channels", closeSocial:"Close channels", privacy:"Privacy Policy",
       privTitle:"MAHQuant — Privacy Policy", privUpd:"Last updated: December 2026 · MAHQuant Trading System" },
  fa:{ ann:"مدیر پوزیشن v20.2 منتشر شد — بیش از ۱۰۰ قابلیت در ۵ صفحه، همراه با راهنمای کامل دوزبانه.",
       annLink:"مشاهده محصول", dismiss:"بستن اعلان",
       faqTitle:"سؤالات پرتکرار", faqSub:"پرداخت، تحویل و لایسنس — هر آنچه پیش از خرید باید بدانید.",
       navFaq:"سؤالات", navAbout:"درباره", navSuite:"مجموعه تحلیل", badgeFree:"رایگان", badgeLive:"زنده",
       tg:"گفتگو در تلگرام", moreSocial:"شبکه‌های بیشتر", closeSocial:"بستن شبکه‌ها", privacy:"حریم خصوصی",
       privTitle:"MAHQuant — حریم خصوصی", privUpd:"آخرین به‌روزرسانی: دسامبر ۲۰۲۶ · سیستم معاملاتی MAHQuant" }
};

var FAQ={
en:[
 {q:"How do I buy a tool?",a:"Pick your product, choose a plan, select the USDT network, enter your e-mail and click <b>Create invoice</b>. Send the exact amount to the shown address — your license is e-mailed automatically after blockchain confirmation."},
 {q:"TRC20 or ERC20 — which network should I use?",a:"Both work. <b>TRC20 (Tron)</b> usually has the lower fee. The network must match your selection exactly — sending on any other network means permanent loss of funds."},
 {q:"My license hasn't arrived. What now?",a:"Wait a few minutes for the network confirmation and check your <b>Spam</b> folder. Still nothing? Contact support with your invoice number and we will resolve it. You can also see every key anytime on the <a href=\"my-licenses.html\" style=\"color:var(--gold);font-weight:700;text-decoration:underline\">My Licenses</a> page."},
 {q:"What if I enter the wrong e-mail?",a:"The license goes to the address you typed — a wrong e-mail means <b>no license and no refund</b>. Double-check it before creating the invoice."},
 {q:"Can I change my MT5 account number later?",a:"No. MT5 licenses are locked to the account number entered at checkout and cannot be transferred. Make sure the number is correct before paying."},
 {q:"What is the refund policy?",a:"Digital goods are delivered instantly, so purchases are generally non-refundable. If a license is not delivered, invalid, or doesn't work as described, contact us — we <b>repair the issue or refund</b> the purchase."},
 {q:"Do the tools trade automatically?",a:"No. They are manual decision-support tools — the Position Manager never opens a trade without your click. Protection features (Global Stop, Daily Loss) can close positions when your limits fire. Always test on a demo account first."},
 {q:"Are the free tools really free?",a:"Yes — free licenses with updates included, limited to one per e-mail and per MT5 account. A small USDT donation keeps them alive and improving."}
],
fa:[
 {q:"چطور یک ابزار را بخرم؟",a:"محصول را انتخاب کنید، پلن را بزنید، شبکه USDT را مشخص کنید، ایمیل را وارد کنید و <b>ساخت فاکتور</b> را بزنید. مبلغ دقیق را به آدرس نمایش‌داده‌شده بفرستید — لایسنس پس از تأیید بلاکچین به‌صورت خودکار ایمیل می‌شود."},
 {q:"TRC20 یا ERC20 — کدام شبکه؟",a:"هر دو کار می‌کنند. <b>TRC20 (ترون)</b> معمولاً کارمزد کمتری دارد. شبکه باید دقیقاً با انتخاب شما یکی باشد — ارسال روی هر شبکه دیگر یعنی از دست رفتن دائمی وجه."},
 {q:"لایسنسم نرسیده. چه کار کنم؟",a:"چند دقیقه برای تأیید شبکه صبر کنید و پوشه <b>اسپم</b> را ببینید. هنوز خبری نیست؟ با شماره فاکتور به پشتیبانی پیام بدهید تا رفعش کنیم. هر زمان می‌توانید همه‌ی کلیدهایتان را در صفحه‌ی <a href=\"my-licenses.html\" style=\"color:var(--gold);font-weight:700;text-decoration:underline\">لایسنس‌های من</a> ببینید."},
 {q:"اگر ایمیل را اشتباه وارد کنم چه؟",a:"لایسنس به همان آدرسی می‌رود که تایپ کرده‌اید — ایمیل اشتباه یعنی <b>بدون لایسنس و بدون بازگشت وجه</b>. پیش از ساخت فاکتور دوباره بررسی کنید."},
 {q:"بعداً می‌توانم شماره حساب MT5 را عوض کنم؟",a:"خیر. لایسنس MT5 به شماره حسابِ زمان خرید قفل می‌شود و قابل انتقال نیست. پیش از پرداخت از درست بودن شماره مطمئن شوید."},
 {q:"سیاست بازگشت وجه چیست؟",a:"کالای دیجیتال با تحویل آنی است، پس خریدها عموماً غیرقابل‌استرداداند. اگر لایسنس تحویل نشد، نامعتبر بود یا طبق توضیح کار نکرد، با ما تماس بگیرید — <b>مشکل را رفع می‌کنیم یا وجه را برمی‌گردانیم</b>."},
 {q:"ابزارها خودکار معامله می‌کنند؟",a:"خیر. ابزارهای دستیِ پشتیبانی تصمیم‌اند — مدیر پوزیشن هرگز بدون کلیک شما معامله‌ای باز نمی‌کند. قابلیت‌های محافظتی (حد ضرر سراسری، ضرر روزانه) هنگام رسیدن به حدود شما می‌توانند پوزیشن‌ها را ببندند. همیشه اول روی حساب دمو تست کنید."},
 {q:"ابزارهای رایگان واقعاً رایگان‌اند؟",a:"بله — لایسنس رایگان همراه با آپدیت، محدود به یک‌بار per ایمیل و per حساب MT5. یک دونیت کوچک USDT آن‌ها را زنده و رو به بهبود نگه می‌دارد."}
]
};

var PRIV={
en:"<h3>1. What we collect</h3><p>At checkout: your <b>e-mail address</b> and, for MT5 products, your <b>MT5 account number</b>. Payments happen on public blockchains (TRC20/ERC20), where transaction data is public by design. We never see or store your wallet keys or exchange credentials.</p>"+
   "<h3>2. Why we use it</h3><p>To deliver your license, verify the payment, prevent trial abuse and provide support. Nothing else.</p>"+
   "<h3>3. Where it lives</h3><p>License records are stored in Google Sheets and processed by Google Apps Script; license e-mails are sent via Gmail. Google acts as our processor.</p>"+
   "<h3>4. Cookies, local storage & analytics</h3><p>The site stores your language and theme choice in your browser (localStorage). No cookies and no third-party trackers are used. We run a first-party, privacy-friendly counter: page address, referring site, language and device type, plus a random session ID kept only in your tab (sessionStorage, deleted when the tab closes). We never store IP addresses, we honor Do Not Track, and all counts live in our own Google Sheets.</p>"+
   "<h3>5. Sharing</h3><p>We never sell or share your data with third parties, except the processors above or when required by law.</p>"+
   "<h3>6. Your choices</h3><p>You can request a copy or deletion of your records at mahquant.trading@gmail.com. Note: license records must be kept while a license is active to validate it.</p>",
fa:"<h3>۱. چه چیزی جمع می‌کنیم</h3><p>در صفحه خرید: <b>آدرس ایمیل</b> شما و برای محصولات MT5، <b>شماره حساب متاتریدر ۵</b>. پرداخت روی بلاکچین‌های عمومی (TRC20/ERC20) انجام می‌شود که داده تراکنش در آن‌ها ذاتاً عمومی است. ما هرگز کلید کیف پول یا اطلاعات صرافی شما را نمی‌بینیم و ذخیره نمی‌کنیم.</p>"+
   "<h3>۲. چرا استفاده می‌کنیم</h3><p>برای تحویل لایسنس، تأیید پرداخت، جلوگیری از سوءاستفاده از دوره آزمایشی و پشتیبانی. نه چیز دیگر.</p>"+
   "<h3>۳. کجا نگهداری می‌شود</h3><p>رکوردهای لایسنس در Google Sheets ذخیره و توسط Google Apps Script پردازش می‌شوند؛ ایمیل‌های لایسنس از طریق Gmail ارسال می‌شوند. گوگل پردازشگر ماست.</p>"+
   "<h3>۴. کوکی، حافظه مرورگر و آمار</h3><p>سایت فقط انتخاب زبان و تم شما را در مرورگر خودتان (localStorage) نگه می‌دارد. هیچ کوکی و هیچ رهگیر شخص ثالثی استفاده نمی‌شود. یک شمارنده‌ی اختصاصیِ حافظِ حریم خصوصی داریم: آدرس صفحه، سایت ارجاع‌دهنده، زبان و نوع دستگاه، به‌علاوه یک شناسه‌ی تصادفیِ نشست که فقط در همان تب (sessionStorage) می‌ماند و با بستن تب پاک می‌شود. هیچ آدرس IP ذخیره نمی‌شود، تنظیم Do Not Track مرورگر محترم شمرده می‌شود و همه‌ی آمارها در گوگل‌شیت خودمان نگهداری می‌شوند.</p>"+
   "<h3>۵. اشتراک‌گذاری</h3><p>داده شما را هرگز نمی‌فروشیم و با اشخاص ثالث به اشتراک نمی‌گذاریم، مگر پردازشگرهای بالا یا الزام قانونی.</p>"+
   "<h3>۶. حقوق شما</h3><p>برای دریافت نسخه یا حذف رکوردهای خود به mahquant.trading@gmail.com پیام بدهید. توجه: تا زمانی که لایسنس فعال است، رکورد آن برای اعتبارسنجی باید نگهداری شود.</p>"
};

var BADGES={ "position-manager":["free","ver"], "atr-scalp":["free"], "smart-timing":["free"], "whale-sonar":["live"], "renko-shadow":["free"], "fractal-signal":["free"], "supply-demand":["free"], "sessions":["free"], "weekly-daily-hl":["free"], "divergence":["free"], "sp2l":["free"] };

/* ---------------- CSS ---------------- */
function injectCSS(){
  var s=document.createElement("style");
  s.textContent='section[id]{scroll-margin-top:96px}'
  +'#mqAnn{background:linear-gradient(90deg,#e8bd2f,#c99711);color:#0a0e1a}'
  +'.mq-ann-in{display:flex;align-items:center;gap:12px;padding-top:9px;padding-bottom:9px;font-size:13.5px;font-weight:600;flex-wrap:wrap}'
  +'.mq-ann-dot{width:8px;height:8px;border-radius:50%;background:#0a0e1a;flex:0 0 auto;animation:mqPulse 1.8s infinite}'
  +'#mqAnnText{flex:1;min-width:220px;line-height:1.6}'
  +'#mqAnnLink{font-weight:800;text-decoration:underline;white-space:nowrap;color:#0a0e1a}'
  +'#mqAnnClose{background:rgba(10,14,26,.14);border:0;color:#0a0e1a;width:26px;height:26px;border-radius:8px;cursor:pointer;font-size:12px;flex:0 0 auto;font-family:inherit}'
  +'#mqAnnClose:hover{background:rgba(10,14,26,.28)}'
  +'@keyframes mqPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}'
  +'.grid .card{position:relative}'
  +'.mq-badges{position:absolute;top:12px;inset-inline-end:12px;display:flex;gap:6px;z-index:3}'
  +'.mq-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:20px;font-size:11px;font-weight:800;letter-spacing:.6px;box-shadow:0 4px 12px rgba(0,0,0,.3)}'
  +'.mq-b-free{background:#3ddc84;color:#06281a}'
  +'.mq-b-ver{background:linear-gradient(135deg,#e3b62a,#c99711);color:#0a0e1a}'
  +'.mq-b-live{background:#0e2a33;color:#39d0d8;border:1px solid rgba(57,208,216,.45)}'
  +'.mq-b-live i{width:7px;height:7px;border-radius:50%;background:#39d0d8;animation:mqPulse 1.6s infinite}'
  +'body.light .mq-b-live{background:#e8f7f9}'
  +'.nav-links a[href="purchase.html"]{background:linear-gradient(135deg,#e3b62a,#c99711);color:#0a0e1a;padding:8px 18px;border-radius:9px;font-weight:700;transition:transform .2s,box-shadow .2s}'
  +'.nav-links a[href="purchase.html"]:hover{color:#0a0e1a;transform:translateY(-1px);box-shadow:0 8px 20px rgba(212,175,55,.35)}'
  +'.mobile-menu a[href="purchase.html"]{background:linear-gradient(135deg,#e3b62a,#c99711);color:#0a0e1a;border-radius:10px;text-align:center;font-weight:800;margin-top:10px;border-bottom:none}'
  +'.nav-links a[href="my-licenses.html"]{display:inline-flex;align-items:center;gap:7px;border:1px solid color-mix(in srgb,var(--gold) 55%,transparent);color:var(--gold);padding:7px 14px;border-radius:9px;font-weight:700;transition:background .2s,border-color .2s}'
  +'.nav-links a[href="my-licenses.html"]:hover{background:var(--gold-soft);border-color:var(--gold);color:var(--gold)}'
  +'.nav-links a[href="my-licenses.html"] svg{flex:0 0 auto}'
  +'.mobile-menu a[href="my-licenses.html"]{color:var(--gold);font-weight:700}'
  +'@media(max-width:1100px){.nav-links{gap:18px}}'
  +'@media(max-width:980px){.nav-links a[href="my-licenses.html"] .mql-label{display:none}.nav-links a[href="my-licenses.html"]{padding:7px 10px}}'
  +'.mq-faq-wrap{max-width:860px;margin:0 auto}'
  +'.mq-faq-list{display:flex;flex-direction:column;gap:12px}'
  +'.mq-faq-item{background:var(--card);border:1px solid var(--border);border-radius:13px;overflow:hidden;transition:border-color .25s,box-shadow .25s}'
  +'.mq-faq-item.open{border-color:var(--gold);box-shadow:0 10px 30px rgba(0,0,0,.25)}'
  +'body.light .mq-faq-item.open{box-shadow:0 10px 30px rgba(26,32,53,.1)}'
  +'.mq-faq-q{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:17px 20px;background:none;border:0;color:var(--text);font-family:inherit;font-size:15.5px;font-weight:600;cursor:pointer;text-align:start;line-height:1.6}'
  +'.mq-faq-q:hover{color:var(--gold)}'
  +'.mq-faq-q svg{flex:0 0 auto;color:var(--gold);transition:transform .3s}'
  +'.mq-faq-item.open .mq-faq-q svg{transform:rotate(45deg)}'
  +'.mq-faq-a{max-height:0;overflow:hidden;transition:max-height .35s ease}'
  +'.mq-faq-a-in{padding:0 20px 18px;color:var(--muted);font-size:14.5px;line-height:1.95}'
  +'.mq-faq-a-in b{color:var(--gold)}'
  +'#mqSocial{position:fixed;bottom:22px;inset-inline-start:22px;z-index:999;display:flex;flex-direction:column;align-items:center;gap:9px}'
  +'#mqTg{width:46px;height:46px;border-radius:50%;background:#229ED9;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:transform .2s}'
  +'#mqTg:hover{transform:translateY(-3px)}'
  +'#mqTg svg{width:24px;height:24px}'
  +'#mqMore{width:30px;height:30px;border-radius:50%;background:var(--card);border:1px solid var(--border);color:var(--gold);cursor:pointer;display:flex;align-items:center;justify-content:center;font-family:inherit;box-shadow:0 6px 16px rgba(0,0,0,.3);transition:border-color .2s}'
  +'#mqMore:hover{border-color:var(--gold)}'
  +'#mqMore svg{width:14px;height:14px;transition:transform .25s}'
  +'#mqSocial.open #mqMore svg{transform:rotate(45deg)}'
  +'#mqFan{display:flex;flex-direction:column;align-items:center;gap:9px}'
  +'#mqFan a{position:relative;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.35);opacity:0;transform:translateY(12px) scale(.5);pointer-events:none;transition:opacity .22s,transform .22s}'
  +'#mqFan a svg{width:20px;height:20px}'
  +'#mqSocial.open #mqFan a{opacity:1;transform:none;pointer-events:auto}'
  +'#mqSocial.open #mqFan a:nth-child(4){transition-delay:.05s}'
  +'#mqSocial.open #mqFan a:nth-child(3){transition-delay:.1s}'
  +'#mqSocial.open #mqFan a:nth-child(2){transition-delay:.15s}'
  +'#mqSocial.open #mqFan a:nth-child(1){transition-delay:.2s}'
  +'#mqFan a i{position:absolute;inset-inline-start:calc(100% + 10px);top:50%;transform:translateY(-50%);background:var(--card);border:1px solid var(--border);color:var(--text);font-style:normal;font-size:12px;font-weight:600;padding:4px 10px;border-radius:8px;white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,.25)}'
  +'#mqSocial.open #mqFan a i{opacity:1;transition-delay:.25s}'
  +'#mqFan .yt{background:#FF0033}'
  +'#mqFan .tv{background:#2962FF}'
  +'#mqFan .ig{background:linear-gradient(45deg,#f9ce34,#ee2a7b 55%,#6228d7)}'
  +'#mqFan .tt{background:#010101;box-shadow:0 6px 18px rgba(0,0,0,.35),-2px -2px 0 rgba(37,244,238,.55),2px 2px 0 rgba(254,44,85,.55)}'
  +'@media (prefers-reduced-motion: reduce){#mqFan a,#mqMore svg{transition:none}}'
  +'@media (prefers-reduced-motion: no-preference){#mqTg{animation:mqRing 2.6s infinite}}'
  +'@keyframes mqRing{0%{box-shadow:0 8px 24px rgba(0,0,0,.35),0 0 0 0 rgba(34,158,217,.45)}70%{box-shadow:0 8px 24px rgba(0,0,0,.35),0 0 0 14px rgba(34,158,217,0)}100%{box-shadow:0 8px 24px rgba(0,0,0,.35),0 0 0 0 rgba(34,158,217,0)}}'
  +'@media (prefers-reduced-motion: reduce){.mq-ann-dot,.mq-b-live i{animation:none}}'
  +'@media(max-width:640px){.mq-ann-in{font-size:12px;gap:8px}.mq-faq-q{font-size:14.5px;padding:15px 16px}.mq-faq-a-in{padding:0 16px 16px}}';
  document.head.appendChild(s);
}

/* ---------------- 1) Announcement bar ---------------- */
var annBar=null;
function buildAnn(){
  var dismissed=null; try{ dismissed=localStorage.getItem("MQ_ANN_202"); }catch(e){}
  if(dismissed==="1") return;
  var nav=document.querySelector("nav"); if(!nav) return;
  annBar=document.createElement("div"); annBar.id="mqAnn";
  annBar.innerHTML='<div class="container mq-ann-in">'
    +'<span class="mq-ann-dot"></span>'
    +'<span id="mqAnnText"></span>'
    +'<a id="mqAnnLink" href="#products"></a>'
    +'<button type="button" id="mqAnnClose">✕</button>'
    +'</div>';
  nav.parentNode.insertBefore(annBar,nav);
  el("mqAnnClose").addEventListener("click",function(){
    try{ localStorage.setItem("MQ_ANN_202","1"); }catch(e){}
    annBar.remove(); annBar=null;
  });
  annRender();
}
function annRender(){
  if(!annBar) return;
  el("mqAnnText").textContent=t().ann;
  el("mqAnnLink").textContent=t().annLink+(lang()==="fa"?" ←":" →");
  el("mqAnnClose").setAttribute("aria-label",t().dismiss);
}

/* ---------------- 2) Product badges ---------------- */
function badgeHTML(k){
  if(k==="free") return '<span class="mq-badge mq-b-free">'+t().badgeFree+'</span>';
  if(k==="ver")  return '<span class="mq-badge mq-b-ver">v20.2</span>';
  if(k==="live") return '<span class="mq-badge mq-b-live"><i></i>'+t().badgeLive+'</span>';
  return "";
}
function decorate(force){
  var grids=[el("freeGrid"),el("paidGrid")];
  for(var g=0;g<grids.length;g++){
    if(!grids[g]) continue;
    var cards=grids[g].querySelectorAll(".card");
    for(var i=0;i<cards.length;i++){
      var card=cards[i], tagEl=card.querySelector("[data-pid]");
      if(!tagEl) continue;
      var def=BADGES[tagEl.getAttribute("data-pid")];
      var old=card.querySelector(".mq-badges");
      if(old){ if(!force) continue; old.remove(); }
      if(!def) continue;
      var row=document.createElement("div"); row.className="mq-badges";
      var h=""; for(var b=0;b<def.length;b++) h+=badgeHTML(def[b]);
      row.innerHTML=h;
      card.appendChild(row);
    }
  }
}

/* ---------------- 3) FAQ + FAQPage schema ---------------- */
var faqSec=null;
function buildFaq(){
  var footer=document.querySelector("footer"); if(!footer) return;
  faqSec=document.createElement("section"); faqSec.id="faq";
  faqSec.innerHTML='<div class="container"><div class="mq-faq-wrap">'
    +'<h2 class="section-title" id="mqFaqTitle"></h2>'
    +'<p class="section-sub" id="mqFaqSub"></p>'
    +'<div class="mq-faq-list" id="mqFaqList"></div>'
    +'</div></div>';
  footer.parentNode.insertBefore(faqSec,footer);
  el("mqFaqList").addEventListener("click",function(e){
    var btn=(e.target&&e.target.closest)?e.target.closest(".mq-faq-q"):null;
    if(!btn) return;
    var item=btn.parentNode, ans=item.querySelector(".mq-faq-a");
    var open=item.classList.toggle("open");
    btn.setAttribute("aria-expanded",open?"true":"false");
    ans.style.maxHeight=open?(ans.scrollHeight+"px"):"0px";
  });
  faqRender();
}
function faqRender(){
  if(!faqSec) return;
  el("mqFaqTitle").textContent=t().faqTitle;
  el("mqFaqSub").textContent=t().faqSub;
  var items=FAQ[lang()], h="";
  for(var i=0;i<items.length;i++){
    h+='<div class="mq-faq-item">'
      +'<button type="button" class="mq-faq-q" aria-expanded="false"><span>'+items[i].q+'</span>'
      +'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg></button>'
      +'<div class="mq-faq-a"><div class="mq-faq-a-in">'+items[i].a+'</div></div></div>';
  }
  el("mqFaqList").innerHTML=h;
  var old=el("mqFaqSchema"); if(old) old.remove();
  var ents=[];
  for(var j=0;j<items.length;j++){
    ents.push({"@type":"Question","name":items[j].q,
      "acceptedAnswer":{"@type":"Answer","text":items[j].a.replace(/<[^>]*>/g,"")}});
  }
  var sc=document.createElement("script");
  sc.type="application/ld+json"; sc.id="mqFaqSchema";
  sc.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":ents});
  document.head.appendChild(sc);
}

/* ---------------- 4) FAQ + About + My Licenses links in nav ---------------- */
var navFaqA=null, navAboutA=null, navSuiteA=null, navPortalA=null;
var KEY_SVG='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>';
function buildNavFaq(){
  var nl=document.querySelector(".nav-links"); if(!nl) return;
  var buy=nl.querySelector('a[href="purchase.html"]');
  navFaqA=document.createElement("a"); navFaqA.href="#faq";
  if(buy) nl.insertBefore(navFaqA,buy); else nl.appendChild(navFaqA);
  navPortalA=document.createElement("a"); navPortalA.href="my-licenses.html";
  navPortalA.innerHTML=KEY_SVG+'<span class="mql-label"></span>';
  if(buy) nl.insertBefore(navPortalA,buy); else nl.appendChild(navPortalA);
  navAboutA=document.createElement("a"); navAboutA.href="about.html"; if(buy) nl.insertBefore(navAboutA,navPortalA); else nl.appendChild(navAboutA);
  navSuiteA=document.createElement("a"); navSuiteA.href="analysis-suite.html"; if(buy) nl.insertBefore(navSuiteA,navAboutA); else nl.appendChild(navSuiteA);

  navFaqRender();
}
function navFaqRender(){
  if(navFaqA) navFaqA.textContent=t().navFaq;
  if(navAboutA) navAboutA.textContent=t().navAbout;
  if(navSuiteA) navSuiteA.textContent=t().navSuite;
  if(navPortalA){
    var lbl=(lang()==="fa")?"لایسنس‌های من":"My Licenses";
    var sp=navPortalA.querySelector(".mql-label"); if(sp) sp.textContent=lbl;
    navPortalA.title=lbl; navPortalA.setAttribute("aria-label",lbl);
  }
}


/* ---------------- 5) Floating social dock — Telegram + speed-dial ---------------- */
var socWrap=null, socOpen=false;
var SOC_ICONS={
  youtube:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
  tradingview:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h2v10H7V7zm4 0h2v6H11V7zm4 0h2v4h-2V7z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.82-.68-1.38-.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38.66-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.93 19.86.63 19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
};
var SOC_ITEMS=[
  {k:"youtube",cls:"yt",label:"YouTube",url:"https://www.youtube.com/@MAHQuant2025"},
  {k:"tradingview",cls:"tv",label:"TradingView",url:"https://www.tradingview.com/u/MAHQuant/"},
  {k:"instagram",cls:"ig",label:"Instagram",url:"https://www.instagram.com/m.a.h.quant/"},
  {k:"tiktok",cls:"tt",label:"TikTok",url:"https://www.tiktok.com/@mahquant"}
];
function setSoc(v){
  socOpen=v;
  socWrap.classList.toggle("open",v);
  var m=el("mqMore");
  m.setAttribute("aria-expanded",v?"true":"false");
  m.setAttribute("aria-label",v?t().closeSocial:t().moreSocial);
  m.title=v?t().closeSocial:t().moreSocial;
}
function buildTg(){
  socWrap=document.createElement("div"); socWrap.id="mqSocial";
  var fan='<div id="mqFan">';
  for(var i=0;i<SOC_ITEMS.length;i++){
    var s=SOC_ITEMS[i];
    fan+='<a class="'+s.cls+'" href="'+s.url+'" target="_blank" rel="noopener" title="'+s.label+'" aria-label="'+s.label+'">'+SOC_ICONS[s.k]+'<i>'+s.label+'</i></a>';
  }
  fan+='</div>';
  socWrap.innerHTML=fan
    +'<button type="button" id="mqMore" aria-expanded="false"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg></button>'
    +'<a id="mqTg" href="https://t.me/MAHQuantTradingSystem" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg></a>';
  document.body.appendChild(socWrap);
  el("mqMore").addEventListener("click",function(e){ e.stopPropagation(); setSoc(!socOpen); });
  socWrap.addEventListener("click",function(e){ if(e.target&&e.target.closest&&e.target.closest("a")) setSoc(false); });
  document.addEventListener("click",function(e){ if(socOpen&&!socWrap.contains(e.target)) setSoc(false); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") setSoc(false); });
  tgRender();
}
function tgRender(){
  if(!socWrap) return;
  var tg=el("mqTg"); tg.title=t().tg; tg.setAttribute("aria-label",t().tg);
  var m=el("mqMore");
  m.setAttribute("aria-label",socOpen?t().closeSocial:t().moreSocial);
  m.title=socOpen?t().closeSocial:t().moreSocial;
}

/* ---------------- 6) Privacy modal + footer link ---------------- */
var privBg=null, privLang="en";
function buildPriv(){
  privBg=document.createElement("div");
  privBg.className="legal-modal-bg"; privBg.id="mqPrivBg";
  privBg.innerHTML='<div class="legal-modal" id="mqPrivBox" role="dialog" aria-modal="true">'
    +'<button type="button" class="legal-modal-close" id="mqPrivClose">✕</button>'
    +'<button type="button" class="legal-switch" id="mqPrivLang">EN</button>'
    +'<h2 id="mqPrivTitle"></h2><div class="upd" id="mqPrivUpd"></div>'
    +'<div id="mqPrivBody"></div></div>';
  document.body.appendChild(privBg);
  el("mqPrivClose").addEventListener("click",closePriv);
  el("mqPrivLang").addEventListener("click",function(){ privLang=(privLang==="fa")?"en":"fa"; privRender(); });
  privBg.addEventListener("click",function(e){ if(e.target===privBg) closePriv(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") closePriv(); });
}
function privRender(){
  var fa=(privLang==="fa");
  el("mqPrivBox").setAttribute("dir",fa?"rtl":"ltr");
  el("mqPrivTitle").textContent=fa?TXT.fa.privTitle:TXT.en.privTitle;
  el("mqPrivUpd").textContent=fa?TXT.fa.privUpd:TXT.en.privUpd;
  el("mqPrivBody").innerHTML=PRIV[privLang];
  el("mqPrivLang").textContent=fa?"EN":"فا";
}
function openPriv(){ privLang=lang(); privRender(); privBg.classList.add("open"); document.body.style.overflow="hidden"; el("mqPrivClose").focus(); }
function closePriv(){ if(privBg&&privBg.classList.contains("open")){ privBg.classList.remove("open"); document.body.style.overflow=""; } }
function ensurePrivLink(){
  var f=document.querySelector("footer"); if(!f) return;
  var row=f.querySelector(".foot-legal")||f.querySelector(".foot-links"); if(!row) return;
  var a=row.querySelector("#mqPrivLink");
  if(!a){
    a=document.createElement("a"); a.id="mqPrivLink"; a.href="#";
    a.addEventListener("click",function(e){ e.preventDefault(); openPriv(); });
    row.appendChild(a);
  }
  var label=t().privacy;
  if(a.textContent!==label) a.textContent=label;
}
function ensurePortalLink(){
  var f=document.querySelector("footer"); if(!f) return;
  var row=f.querySelector(".foot-legal")||f.querySelector(".foot-links"); if(!row) return;
  var a=row.querySelector("#mqPortalLink");
  if(!a){
    a=document.createElement("a"); a.id="mqPortalLink"; a.href="my-licenses.html";
    row.appendChild(a);
  }
  var label=(lang()==="fa")?"لایسنس‌های من":"My Licenses";
  if(a.textContent!==label) a.textContent=label;
}

/* ---------------- 6.5) سال کپی‌رایت پویا ---------------- */
var COPY_START=2025;
function faDigits(s){ return String(s).replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[+d];}); }
function yearRange(){
  var y=new Date().getFullYear();
  return (y<=COPY_START)?String(COPY_START):(COPY_START+'–'+y);
}
function fixCopyright(){
  var f=document.querySelector('footer'); if(!f) return;
  var range=(lang()==='fa')?faDigits(yearRange()):yearRange();
  var re=/©\s*[0-9۰-۹]{4}(?:\s*(?:–|-)\s*[0-9۰-۹]{4})?/;
  var nodes=f.querySelectorAll('*');
  for(var i=0;i<nodes.length;i++){
    var n=nodes[i];
    if(n.children.length===0 && n.textContent.indexOf('©')>-1){
      var nt=n.textContent.replace(re,'© '+range);
      if(nt!==n.textContent) n.textContent=nt;
    }
  }
}

/* ---------------- init ---------------- */
function refresh(){ annRender(); faqRender(); navFaqRender(); tgRender(); decorate(true); ensurePrivLink(); ensurePortalLink(); fixCopyright(); }
function init(){
  injectCSS();
  buildAnn();
  buildNavFaq();
  buildFaq();
  buildTg();
  buildPriv();
  ensurePrivLink();
  ensurePortalLink();
  fixCopyright();
  decorate(true);
  if(window.MutationObserver){
    var grids=[el("freeGrid"),el("paidGrid")];
    var go=new MutationObserver(function(){ decorate(false); });
    for(var i=0;i<grids.length;i++) if(grids[i]) go.observe(grids[i],{childList:true});
    var f=document.querySelector("footer");
    if(f) new MutationObserver(function(){ ensurePrivLink(); ensurePortalLink(); }).observe(f,{childList:true,subtree:true});
  }
  var lb=el("langBtn");
  if(lb) lb.addEventListener("click",function(){ setTimeout(refresh,0); });
  window.addEventListener("resize",function(){
    var open=document.querySelectorAll(".mq-faq-item.open .mq-faq-a");
    for(var i=0;i<open.length;i++) open[i].style.maxHeight=open[i].scrollHeight+"px";
  });
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
