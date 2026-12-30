/* محتوای دوزبانه‌ی ۱۴ صفحه‌ی محصول — کامل */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

/* ═══════════════════════════════════════════════════════════
   1. مدیر پوزیشن MAHQuant (MT5 · رایگان)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["position-manager"] = {
  icon:"panel",
  badge:{en:"FREE v20.2",fa:"رایگان نسخه ۲۰.۲"},
  badgeKind:"free",
  name:{en:"MAHQuant Position Manager",fa:"مدیر پوزیشن ماه‌کوانت"},
  tag:{en:"MT5 Panel",fa:"پنل MT5"},
  tagline:{
    en:"One panel to control every open position across every chart — with hard risk limits, one-click exits and a live P&L dashboard.",
    fa:"یک پنل برای کنترل همه‌ی پوزیشن‌های باز روی همه‌ی چارت‌ها — با حدود سخت ریسک، خروج تک‌کلیک و داشبورد لحظه‌ای سود و زیان."
  },
  price:null,
  features:[
    {en:"<b>Risk-based auto lot</b> — enter your risk %, the panel sizes the position for you.",fa:"<b>لات خودکار بر پایه ریسک</b> — درصد ریسک را وارد می‌کنید، پنل حجم را محاسبه می‌کند."},
    {en:"<b>Draggable Entry / SL / TP lines</b> — draw and adjust directly on the chart.",fa:"<b>خطوط قابل‌کشیدن ورود/حد ضرر/حد سود</b> — مستقیم روی چارت رسم و تنظیم کنید."},
    {en:"<b>Global Stop Loss</b> — one button to close all positions when your total loss limit fires.",fa:"<b>حد ضرر سراسری</b> — یک دکمه برای بستن همه‌ی پوزیشن‌ها وقتی ضرر کل به حد رسید."},
    {en:"<b>Daily Loss Limit</b> — automatic shutdown of trading when the day's loss cap is hit.",fa:"<b>سقف ضرر روزانه</b> — توقف خودکار معاملات هنگام رسیدن به سقف ضرر روز."},
    {en:"<b>Trailing stop + auto break-even</b> — lock profits as the market moves in your favor.",fa:"<b>تریلینگ استاپ + سربه‌سر خودکار</b> — با حرکت بازار به نفع شما، سود را قفل کنید."},
    {en:"<b>3-level partial exits</b> — take profit in stages without leaving the panel.",fa:"<b>خروج پله‌ای ۳ سطحی</b> — سود را مرحله‌ای بدون ترک پنل بگیرید."}
  ],
  sections:[
    {h:{en:"Why professional traders need this",fa:"چرا معامله‌گران حرفه‌ای به این نیاز دارند"},
     p:{en:"Trading five positions on five charts with separate stop losses is not risk management — it is hoping. Position Manager enforces <b>portfolio-wide rules</b>: total risk, daily loss, and global stop — automatically, without your attention.",fa:"معامله‌ی پنج پوزیشن روی پنج چارت با حد ضررهای جدا، مدیریت ریسک نیست — امیدواری است. مدیر پوزیشن <b>قوانین پورتفویی</b> را خودکار اعمال می‌کند: ریسک کل، ضرر روزانه، و حد ضرر سراسری — بدون نیاز به توجه شما."}},
    {h:{en:"Five pages of professional controls",fa:"پنج صفحه از کنترل‌های حرفه‌ای"},
     p:{en:"The panel ships as five coordinated pages: main dashboard, risk limits, partial exits, alerts, and the live trade dock. Each page is designed for speed: <b>one click, one rule, one outcome</b>.",fa:"این پنل در پنج صفحه‌ی هماهنگ ارائه می‌شود: داشبورد اصلی، حدود ریسک، خروج پله‌ای، هشدارها و داک زنده معاملات. هر صفحه برای سرعت طراحی شده: <b>یک کلیک، یک قانون، یک نتیجه</b>."}}
  ],
  videos:[
    {yt:"jNVWeLDXvgc",en:"Product tour (Persian)",fa:"گشت محصول"},
    {yt:"F-1wRm6P89o",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=positionmanager&plan=free"}],
  guide:{en:"Open the user guide →",fa:"راهنمای کاربری ←",href:"/guides/position-management.html"}
};

/* ═══════════════════════════════════════════════════════════
   2. اسکلپ ATR ماه‌کوانت (MT5 · رایگان)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["atr-scalp"] = {
  icon:"signal",
  badge:{en:"FREE",fa:"رایگان"},
  badgeKind:"free",
  name:{en:"MAHQuant ATR Scalp",fa:"اسکلپ ATR ماه‌کوانت"},
  tag:{en:"MT5 Signal",fa:"سیگنال MT5"},
  tagline:{en:"Real-time scalp signals filtered by live ATR volatility and candle patterns — built for traders who live inside MetaTrader 5.",fa:"سیگنال‌های لحظه‌ای اسکلپ با فیلتر نوسان ATR زنده و الگوهای کندل — مخصوص معامله‌گرانی که داخل متاتریدر ۵ زندگی می‌کنند."},
  price:null,
  features:[
    {en:"<b>ATR volatility filter</b> — signals only when the market is actually moving.",fa:"<b>فیلتر نوسان ATR</b> — سیگنال فقط وقتی بازار واقعاً در حال حرکت است."},
    {en:"<b>Candle pattern detection</b> — built-in confirmation of the setup on the current bar.",fa:"<b>تشخیص الگوی کندل</b> — تأیید درونی ستاپ روی کندل جاری."},
    {en:"<b>Multi-symbol, multi-timeframe</b> — attach once and scan across your watchlist.",fa:"<b>چندنمادی، چندتایم‌فریمی</b> — یک‌بار نصب کنید، در کل دیده‌بان اسکن کنید."},
    {en:"<b>Alerts and push notifications</b> — get pinged even when the chart is closed.",fa:"<b>هشدار و اعلان</b> — حتی وقتی چارت بسته است پینگ بگیرید."}
  ],
  sections:[
    {h:{en:"What makes it different",fa:"چه چیزی آن را متمایز می‌کند"},
     p:{en:"Most MT5 scalp indicators throw signals on every candle. ATR Scalp is quiet by design: it <b>only speaks when the volatility is right</b> and the pattern is confirmed, so you stop chasing noise and start trading edges.",fa:"بیشتر اندیکاتورهای اسکلپ MT5 روی هر کندلی سیگنال می‌دهند. اسکلپ ATR عمداً ساکت است: <b>فقط وقتی صحبت می‌کند که نوسان مناسب</b> و الگو تأیید شده باشد، تا دست از دنبال‌کردن نویز بردارید و روی فرصت‌ها معامله کنید."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=atr-scalp&plan=free"}],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   3. رنکو شیدو مستر پرو (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["renko-shadow"] = {
  icon:"renko",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Renko Shadow Master Pro",fa:"رنکو شیدو مستر پرو ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{en:"Turn Renko bricks into precise BUY/SELL signals: valid shadow detection, automatic Entry, Stop Loss and 3 Take-Profit levels.",fa:"آجرهای رنکو را به سیگنال‌های دقیق BUY/SELL تبدیل کنید: تشخیص سایه‌ی معتبر، ورود، حد ضرر و ۳ حد سود خودکار."},
  price:null,
  features:[
    {en:"<b>Valid shadow detection</b> — filters out noise with ATR-based thresholds.",fa:"<b>تشخیص سایه‌ی معتبر</b> — با آستانه‌های مبتنی بر ATR، نویز را حذف می‌کند."},
    {en:"<b>Automatic Entry / SL / 3 TP</b> — every signal comes with a complete trade plan.",fa:"<b>ورود/حد ضرر/۳ حد سود خودکار</b> — هر سیگنال با یک برنامه‌ی معاملاتی کامل می‌آید."},
    {en:"<b>Trend + color confirmation</b> — two layers of filtering to reduce false signals.",fa:"<b>تأیید روند + رنگ</b> — دو لایه فیلتر برای کاهش سیگنال‌های کاذب."},
    {en:"<b>Any pair, any timeframe</b> — EURUSD, gold, BTC, indices and more.",fa:"<b>هر نماد، هر تایم‌فریم</b> — EURUSD، طلا، BTC، شاخص‌ها و بیشتر."}
  ],
  sections:[
    {h:{en:"How the signal engine works",fa:"موتور سیگنال چگونه کار می‌کند"},
     p:{en:"A Renko shadow means price made a meaningful move but failed to complete a brick. That failure is information. The indicator sizes it against ATR, confirms the trend direction and the brick color, then emits a signal with Entry, SL and three TP levels — all drawn on the chart automatically.",fa:"سایه در رنکو یعنی قیمت حرکت قابل‌توجهی کرده ولی نتوانسته آجر کامل بسازد. این شکست، اطلاعات است. اندیکاتور آن را با ATR می‌سنجد، جهت روند و رنگ آجر را تأیید می‌کند، و سیگنالی با ورود، حد ضرر و سه حد سود صادر می‌کند — همه خودکار روی چارت."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/"}],
  tv:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/",
  guide:{en:"Read the full Renko guide →",fa:"راهنمای کامل رنکو ←",href:"/guides/renko.html"}
};

/* ═══════════════════════════════════════════════════════════
   4. سیگنال فراکتال High-Low (TradingView · ORB)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["fractal-signal"] = {
  icon:"fractal",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant High-Low Fractal Signal",fa:"سیگنال فراکتال High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{en:"Professional Opening Range Breakout (ORB) indicator: draws the daily range, detects the breakout, and signals BUY/SELL with Entry and Stop Loss.",fa:"اندیکاتور حرفه‌ای شکست رنج افتتاحیه (ORB): رنج روزانه را رسم می‌کند، شکست را تشخیص می‌دهد و سیگنال BUY/SELL با ورود و حد ضرر می‌دهد."},
  price:null,
  features:[
    {en:"<b>Automatic range detection</b> — the opening range is drawn once, cleanly.",fa:"<b>تشخیص خودکار رنج</b> — محدوده‌ی افتتاحیه یک‌بار و تمیز رسم می‌شود."},
    {en:"<b>Breakout signals</b> — BUY above the high, SELL below the low.",fa:"<b>سیگنال‌های شکست</b> — BUY بالای سقف، SELL زیر کف."},
    {en:"<b>One signal per direction per day</b> — no duplicates, no clutter.",fa:"<b>یک سیگنال در هر جهت در روز</b> — بدون تکرار، بدون شلوغی."},
    {en:"<b>Configurable time window</b> — match your session and time zone.",fa:"<b>پنجره‌ی زمانی قابل‌تنظیم</b> — با سشن و تایم‌زون خود هماهنگ کنید."}
  ],
  sections:[
    {h:{en:"Why Opening Range Breakout works",fa:"چرا شکست رنج افتتاحیه کار می‌کند"},
     p:{en:"The first hours of the session carry the most liquidity and the most information. ORB captures that information in a single rectangle — the opening range — and turns its breakout into a high-probability trade. The indicator does the drawing; you take the trade.",fa:"اولین ساعات سشن بیشترین نقدینگی و بیشترین اطلاعات را دارند. ORB این اطلاعات را در یک مستطیل — محدوده‌ی افتتاحیه — می‌گیرد و شکست آن را به معامله‌ای با احتمال بالا تبدیل می‌کند. اندیکاتور رسم می‌کند؛ شما معامله را باز می‌کنید."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/"}],
  tv:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/",
  guide:{en:"Read the full ORB guide →",fa:"راهنمای کامل ORB ←",href:"/guides/orb.html"}
};

/* ═══════════════════════════════════════════════════════════
   5. عرضه و تقاضای چندتایم‌فریمی (TradingView · SMC)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["supply-demand"] = {
  icon:"zones",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Multi-Timeframe Supply & Demand",fa:"عرضه و تقاضای چندتایم‌فریمی ماه‌کوانت"},
  tag:{en:"TradingView Indicator · SMC",fa:"اندیکاتور تریدینگ‌ویو · SMC"},
  tagline:{en:"Track institutional footprints: Higher Highs, Lower Lows, Break of Structure, and dynamic Supply/Demand zones across 4 timeframes.",fa:"ردپای نهادها را دنبال کنید: سقف/کف بالاتر و پایین‌تر، BOS و مناطق عرضه/تقاضای پویا در ۴ تایم‌فریم."},
  price:null,
  features:[
    {en:"<b>Market structure scanner</b> — HH, LH, HL, LL detected automatically.",fa:"<b>اسکنر ساختار بازار</b> — HH، LH، HL، LL به‌صورت خودکار تشخیص داده می‌شود."},
    {en:"<b>Automatic BOS</b> — break of structure marked the moment it happens.",fa:"<b>BOS خودکار</b> — شکست ساختار به‌محض اتفاق علامت‌گذاری می‌شود."},
    {en:"<b>Dynamic Supply & Demand zones</b> — sized by ATR, colored by direction.",fa:"<b>مناطق عرضه و تقاضای پویا</b> — به اندازه‌ی ATR، به رنگ جهت."},
    {en:"<b>4 timeframes at once</b> — higher for bias, lower for entry.",fa:"<b>۴ تایم‌فریم همزمان</b> — بالاتر برای سوگیری، پایین‌تر برای ورود."}
  ],
  sections:[
    {h:{en:"From structure to entry",fa:"از ساختار تا ورود"},
     p:{en:"Smart Money Concepts are only useful if you can see them live. This indicator turns the abstract — structure, imbalance, order flow — into visible, clickable zones and labels. The higher timeframe tells you <b>where</b>, the lower timeframe tells you <b>when</b>.",fa:"مفاهیم پول هوشمند فقط وقتی مفیدند که بتوانید آن‌ها را زنده ببینید. این اندیکاتور چیزهای انتزاعی — ساختار، عدم‌تعادل، جریان سفارش — را به مناطق و برچسب‌های قابل‌کلیک و قابل‌مشاهده تبدیل می‌کند. تایم‌فریم بالاتر <b>کجا</b> را می‌گوید، تایم‌فریم پایین‌تر <b>کی</b> را."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/"}],
  tv:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/",
  guide:{en:"Read the full SMC guide →",fa:"راهنمای کامل SMC ←",href:"/guides/smc.html"}
};

/* ═══════════════════════════════════════════════════════════
   6. اندیکاتور سشن‌ها (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["sessions"] = {
  icon:"clock",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Sessions Indicator",fa:"اندیکاتور سشن‌های ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{en:"A global market clock with London and New York Kill Zone lines — know exactly when each session opens, closes, and peaks.",fa:"ساعت جهانی بازار با خطوط Kill Zone لندن و نیویورک — دقیقاً بدانید هر سشن کی باز می‌شود، بسته می‌شود و اوج می‌گیرد."},
  price:null,
  features:[
    {en:"<b>Global market clock</b> — see every major session at a glance.",fa:"<b>ساعت جهانی بازار</b> — همه‌ی سشن‌های اصلی را در یک نگاه ببینید."},
    {en:"<b>London / New York Kill Zones</b> — vertical lines mark the high-liquidity windows.",fa:"<b>Kill Zone لندن / نیویورک</b> — خطوط عمودی پنجره‌های با نقدینگی بالا را علامت می‌زنند."},
    {en:"<b>Session starts and ends</b> — visual cues for every transition.",fa:"<b>شروع و پایان سشن‌ها</b> — نشانه‌های بصری برای هر گذار."},
    {en:"<b>High-probability windows</b> — highlighted for quick recognition.",fa:"<b>پنجره‌های با احتمال بالا</b> — برای تشخیص سریع برجسته می‌شوند."}
  ],
  sections:[
    {h:{en:"Why session timing matters",fa:"چرا زمان‌بندی سشن مهم است"},
     p:{en:"Most retail traders lose not because of bad strategy, but because they trade during dead hours. This indicator makes the live session <b>visible</b> on your chart, so you stop guessing when to trade and start trading when the market is awake.",fa:"بیشتر معامله‌گران خرد نه به‌خاطر استراتژی بد، بلکه به‌خاطر معامله در ساعات مرده ضرر می‌کنند. این اندیکاتور سشن زنده را روی چارت <b>قابل‌مشاهده</b> می‌کند، تا دیگر حدس نزنید کی معامله کنید، و وقتی بازار بیدار است معامله کنید."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/"}],
  tv:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/",
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   7. سطوح هفتگی و روزانه High-Low (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["weekly-daily-hl"] = {
  icon:"levels",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Weekly & Daily High-Low Levels",fa:"سطوح هفتگی و روزانه High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator · Price Action",fa:"اندیکاتور تریدینگ‌ویو · پرایس اکشن"},
  tagline:{en:"Previous week/day highs and lows, plus the current week's range — with automatic reversal signals from candle comparison.",fa:"سقف و کف هفته و روز قبل، به‌علاوه‌ی محدوده‌ی هفته‌ی جاری — با سیگنال‌های بازگشت خودکار از مقایسه‌ی کندل‌ها."},
  price:null,
  features:[
    {en:"<b>Previous-week high / low</b> — drawn automatically, never missed.",fa:"<b>سقف / کف هفته‌ی قبل</b> — خودکار رسم می‌شود، هرگز جا نمی‌افتد."},
    {en:"<b>Previous-day high / low</b> — intraday context at a glance.",fa:"<b>سقف / کف روز قبل</b> — زمینه‌ی روزانه در یک نگاه."},
    {en:"<b>Current-week range</b> — see where price sits inside the week.",fa:"<b>محدوده‌ی هفته‌ی جاری</b> — ببینید قیمت کجای هفته نشسته است."},
    {en:"<b>Reversal signals</b> — based on how candles close against these levels.",fa:"<b>سیگنال‌های بازگشت</b> — بر اساس چگونگی بسته‌شدن کندل‌ها نسبت به این سطوح."}
  ],
  sections:[
    {h:{en:"Why price action traders love this",fa:"چرا معامله‌گران پرایس اکشن عاشقش‌اند"},
     p:{en:"Institutional orders cluster at weekly and daily extremes. By making those levels permanent and obvious, the indicator turns every chart into a map of liquidity. The candle comparison signals tell you when the market is <b>rejecting</b> those levels — the highest-conviction setup in pure price action.",fa:"سفارش‌های نهادی در سقف و کف‌های هفتگی و روزانه تجمع می‌کنند. با دائم و آشکار کردن این سطوح، اندیکاتور هر چارت را به نقشه‌ی نقدینگی تبدیل می‌کند. سیگنال‌های مقایسه‌ی کندل به شما می‌گویند بازار کی دارد این سطوح را <b>رد می‌کند</b> — ستاپ با بالاترین اعتبار در پرایس اکشن خالص."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/"}],
  tv:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/",
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   8. واگرایی برای چند اندیکاتور (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["divergence"] = {
  icon:"diverg",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Divergence for Many Indicators",fa:"واگرایی برای چند اندیکاتور ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{en:"Scan 10+ oscillators for regular and hidden divergences, with automatic SL/TP, confluence filter and advanced risk controls.",fa:"بیش از ۱۰ نوسان‌گر را برای واگرایی‌های معمولی و مخفی اسکن کنید، با SL/TP خودکار، فیلتر هم‌پوشانی و کنترل ریسک پیشرفته."},
  price:null,
  features:[
    {en:"<b>Multi-oscillator scan</b> — RSI, MACD, Stochastic, CCI, Momentum and more in one pass.",fa:"<b>اسکن چندنوسان‌گری</b> — RSI، MACD، Stochastic، CCI، Momentum و بیشتر در یک گذر."},
    {en:"<b>Regular + hidden divergence</b> — both classic and advanced setups.",fa:"<b>واگرایی معمولی + مخفی</b> — هر دو ستاپ کلاسیک و پیشرفته."},
    {en:"<b>Automatic SL and TP</b> — every signal comes with risk management baked in.",fa:"<b>SL و TP خودکار</b> — هر سیگنال با مدیریت ریسک درونی می‌آید."},
    {en:"<b>Confluence filter</b> — only the strongest overlapping signals are emitted.",fa:"<b>فیلتر هم‌پوشانی</b> — فقط قوی‌ترین سیگنال‌های هم‌پوشان صادر می‌شوند."}
  ],
  sections:[
    {h:{en:"Why confluence matters",fa:"چرا هم‌پوشانی مهم است"},
     p:{en:"A single RSI divergence can be noise. But when RSI, MACD, and Stochastic all agree, you have <b>institutional-grade confirmation</b>. This indicator does the scanning; you take the high-conviction trade.",fa:"یک واگرایی RSI تنها می‌تواند نویز باشد. ولی وقتی RSI، MACD و Stochastic همه موافق باشند، <b>تأییدی در سطح نهادی</b> دارید. این اندیکاتور اسکن می‌کند؛ شما معامله‌ی با اعتبار بالا را باز می‌کنید."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/U9OQUFv6-MAHQuant-IND-Divergence-v1-0/"}],
  tv:"https://www.tradingview.com/script/U9OQUFv6-MAHQuant-IND-Divergence-v1-0/",
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   9. استراتژی نهایی SP2L (TradingView · FVG)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["sp2l"] = {
  icon:"strat",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant SP2L Ultimate Strategy",fa:"استراتژی نهایی SP2L ماه‌کوانت"},
  tag:{en:"TradingView Strategy · FVG",fa:"استراتژی تریدینگ‌ویو · FVG"},
  tagline:{en:"Second-entry Fair Value Gap (FVG) system with ATR-based strength filter, 3 take-profits and visual risk/reward boxes.",fa:"سیستم شکاف ارزش منصفانه (FVG) با ورود دوم، فیلتر قدرت مبتنی بر ATR، ۳ حد سود و جعبه‌های بصری ریسک/پاداش."},
  price:null,
  features:[
    {en:"<b>Fair Value Gap detection</b> — spots imbalance zones the market wants to fill.",fa:"<b>تشخیص شکاف ارزش منصفانه</b> — مناطق عدم‌تعادل را که بازار می‌خواهد پر کند شناسایی می‌کند."},
    {en:"<b>Second-entry logic</b> — enters on the retest, not the first thrust.",fa:"<b>منطق ورود دوم</b> — در بازتست وارد می‌شود، نه در حرکت اول."},
    {en:"<b>ATR strength filter</b> — filters out weak setups before they hurt you.",fa:"<b>فیلتر قدرت ATR</b> — قبل از اینکه ضرر بزنند، ستاپ‌های ضعیف را حذف می‌کند."},
    {en:"<b>Visual R:R boxes</b> — see every trade's geometry before you click.",fa:"<b>جعبه‌های بصری R:R</b> — هندسه‌ی هر معامله را قبل از کلیک ببینید."}
  ],
  sections:[
    {h:{en:"Why second entry wins",fa:"چرا ورود دوم برنده می‌شود"},
     p:{en:"The first move into a Fair Value Gap is often fake. Smart money waits for the retest, then <b>enters with the market's second thought</b>. SP2L automates that discipline — so you stop chasing the first thrust and start entering where professionals do.",fa:"اولین حرکت به داخل شکاف ارزش منصفانه اغلب جعلی است. پول هوشمند منتظر بازتست می‌ماند، سپس <b>با فکر دوم بازار وارد می‌شود</b>. SP2L این انضباط را خودکار می‌کند — تا شما دیگر دنبال حرکت اول ندوید و جایی وارد شوید که حرفه‌ای‌ها وارد می‌شوند."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/nhyHHJmD-MAHQuant-IND-SP2L-Ultimate-v1-0/"}],
  tv:"https://www.tradingview.com/script/nhyHHJmD-MAHQuant-IND-SP2L-Ultimate-v1-0/",
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   10. دستیار زمان‌بندی هوشمند (MT5 · رایگان)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["smart-timing"] = {
  icon:"clock",
  badge:{en:"FREE",fa:"رایگان"},
  badgeKind:"free",
  name:{en:"MAHQuant Smart Timing Assistant",fa:"دستیار زمان‌بندی هوشمند ماه‌کوانت"},
  tag:{en:"MT5 Panel",fa:"پنل MT5"},
  tagline:{en:"Multi-timeframe decision panel with live alignment analysis and candle countdowns — optimize every entry you take.",fa:"پنل تصمیم‌گیری چندتایم‌فریمی با تحلیل هم‌راستایی زنده و شمارش معکوس کندل — هر ورودی را بهینه کنید."},
  price:null,
  features:[
    {en:"<b>Multi-timeframe alignment</b> — see M5, M15, H1 and H4 agreement at a glance.",fa:"<b>هم‌راستایی چندتایم‌فریمی</b> — توافق M5، M15، H1 و H4 را در یک نگاه ببینید."},
    {en:"<b>Candle countdown</b> — know exactly how long until the next bar closes.",fa:"<b>شمارش معکوس کندل</b> — دقیقاً بدانید تا بسته‌شدن کندل بعدی چقدر مانده."},
    {en:"<b>Live alignment score</b> — a clear signal of when the timeframes agree.",fa:"<b>امتیاز هم‌راستایی زنده</b> — سیگنالی واضح از زمانی که تایم‌فریم‌ها موافق‌اند."},
    {en:"<b>One panel, zero clutter</b> — the information you need, nothing you don't.",fa:"<b>یک پنل، بدون شلوغی</b> — اطلاعاتی که نیاز دارید، نه چیزی که نیاز ندارید."}
  ],
  sections:[
    {h:{en:"The difference between good and great traders",fa:"تفاوت معامله‌گر خوب و عالی"},
     p:{en:"Good traders have a good strategy. Great traders <b>time their entries</b> when multiple timeframes agree. Smart Timing makes that second skill visible, measurable, and repeatable — so you stop entering too early and start entering with the market's rhythm.",fa:"معامله‌گر خوب استراتژی خوبی دارد. معامله‌گر عالی <b>زمان ورودش را تنظیم می‌کند</b> وقتی چند تایم‌فریم موافق‌اند. زمان‌بندی هوشمند این مهارت دوم را قابل‌مشاهده، قابل‌اندازه‌گیری و قابل‌تکرار می‌کند — تا دیگر زود وارد نشوید و با ریتم بازار وارد شوید."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=smart-timing&plan=free"}],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   11. رینبو MAHQuant (MT5 · پولی)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["rainbow"] = {
  icon:"rainbow",
  badge:{en:"Lifetime",fa:"مادام‌العمر"},
  badgeKind:"paid",
  name:{en:"MAHQuant Rainbow",fa:"رینبو ماه‌کوانت"},
  tag:{en:"MT5 Expert Advisor",fa:"اکسپرت MT5"},
  tagline:{en:"Trend-following EA built on multi-timeframe EMAs with advanced risk management and account-locked lifetime license.",fa:"اکسپرت دنبال‌کننده روند بر پایه EMA چندتایم‌فریمی با مدیریت ریسک پیشرفته و لایسنس مادام‌العمر قفل‌شده به حساب."},
  price:{en:"$79",fa:"۷۹ دلار"},
  features:[
    {en:"<b>Multi-timeframe EMA engine</b> — trades only when H1, H4 and D1 EMAs align.",fa:"<b>موتور EMA چندتایم‌فریمی</b> — فقط وقتی EMAهای H1، H4 و D1 هم‌راستا باشند معامله می‌کند."},
    {en:"<b>Account-locked license</b> — tied to your MT5 account for security.",fa:"<b>لایسنس قفل‌شده به حساب</b> — برای امنیت به حساب MT5 شما متصل است."},
    {en:"<b>Dynamic risk sizing</b> — position size scales with account equity.",fa:"<b>حجم ریسک پویا</b> — حجم پوزیشن با موجودی حساب مقیاس می‌شود."},
    {en:"<b>Automatic trailing stop</b> — locks profits as the trend extends.",fa:"<b>تریلینگ استاپ خودکار</b> — با ادامه‌ی روند، سود را قفل می‌کند."}
  ],
  sections:[
    {h:{en:"Built for systematic traders",fa:"ساخته شده برای معامله‌گران سیستماتیک"},
     p:{en:"Rainbow doesn't guess. It waits for the higher timeframes to agree, enters with a confirmed trend, and manages the trade with hard rules. The result: a <b>disciplined trend-following system</b> that trades the same way every time — no emotions, no second-guessing.",fa:"رینبو حدس نمی‌زند. منتظر توافق تایم‌فریم‌های بالاتر می‌ماند، با روند تأییدشده وارد می‌شود، و معامله را با قوانین سخت مدیریت می‌کند. نتیجه: <b>سیستم دنبال‌کننده روند منضبط</b> که هر بار به یک شکل معامله می‌کند — بدون احساسات، بدون تردید."}}
  ],
  videos:[
    {yt:"lm7AwDqpGdo",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"},
    {yt:"37DMgdAs2TQ",en:"Product tour (Persian)",fa:"گشت محصول"}
  ],
  ctas:[{kind:"gold",en:"Get lifetime license →",fa:"دریافت لایسنس مادام‌العمر ←",href:"/purchase.html?product=rainbow&plan=lifetime"}],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   12. سیگنال‌های TrailEdge (MT5 · پولی)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["trailedge"] = {
  icon:"edge",
  badge:{en:"Lifetime",fa:"مادام‌العمر"},
  badgeKind:"paid",
  name:{en:"MAHQuant TrailEdge Signals",fa:"سیگنال‌های TrailEdge ماه‌کوانت"},
  tag:{en:"MT5 Signal System",fa:"سیستم سیگنال MT5"},
  tagline:{en:"Trend-following real-time signals with ATR-based sensitivity and account-locked lifetime license.",fa:"سیگنال‌های لحظه‌ای دنبال‌کننده روند با حساسیت مبتنی بر ATR و لایسنس مادام‌العمر قفل‌شده به حساب."},
  price:{en:"$59",fa:"۵۹ دلار"},
  features:[
    {en:"<b>ATR-tuned sensitivity</b> — adapts to the current market's volatility.",fa:"<b>حساسیت تنظیم‌شده با ATR</b> — با نوسان فعلی بازار سازگار می‌شود."},
    {en:"<b>Real-time alerts</b> — BUY/SELL signals as they form, with push notifications.",fa:"<b>هشدارهای لحظه‌ای</b> — سیگنال‌های BUY/SELL همان‌طور که شکل می‌گیرند، با اعلان."},
    {en:"<b>Account-locked license</b> — one license, one MT5 account, forever.",fa:"<b>لایسنس قفل‌شده به حساب</b> — یک لایسنس، یک حساب MT5، برای همیشه."},
    {en:"<b>Multi-symbol coverage</b> — attach to any chart in your watchlist.",fa:"<b>پوشش چندنمادی</b> — به هر چارتی در دیده‌بانتان اضافه کنید."}
  ],
  sections:[
    {h:{en:"Why ATR matters for trend signals",fa:"چرا ATR برای سیگنال‌های روند مهم است"},
     p:{en:"A fixed-pip signal threshold works in one market and breaks in another. TrailEdge uses <b>live ATR</b> as its ruler — so the sensitivity grows with the market's volatility and shrinks when it calms down. The result: fewer false signals in quiet hours, and more responsive signals when the market moves.",fa:"آستانه‌ی سیگنال با پیپ ثابت در یک بازار کار می‌کند و در بازار دیگر می‌شکند. TrailEdge از <b>ATR زنده</b> به‌عنوان خط‌کش خود استفاده می‌کند — تا حساسیت با نوسان بازار رشد کند و وقتی آرام می‌شود جمع شود. نتیجه: سیگنال‌های کاذب کمتر در ساعات آرام، و سیگنال‌های واکنش‌مندتر وقتی بازار حرکت می‌کند."}}
  ],
  videos:[
    {yt:"O13ovhSklas",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"},
    {yt:"1kjHhuNI4qo",en:"Product tour (Persian)",fa:"گشت محصول"}
  ],
  ctas:[{kind:"gold",en:"Get lifetime license →",fa:"دریافت لایسنس مادام‌العمر ←",href:"/purchase.html?product=trailedge&plan=lifetime"}],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   13. وِیل سونار MAHQuant (پولی)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["whale-sonar"] = {
  icon:"whale",
  badge:{en:"LIVE",fa:"زنده"},
  badgeKind:"paid",
  name:{en:"MAHQuant Whale Sonar",fa:"وِیل سونار ماه‌کوانت"},
  tag:{en:"Institutional Order Flow",fa:"جریان سفارش نهادی"},
  tagline:{en:"Track institutional order flow and spot smart-money activity in real time — MAHQuant's proprietary engine for detecting hidden liquidity and market manipulation.",fa:"جریان سفارش نهادی را ردیابی کنید و فعالیت پول هوشمند را لحظه‌ای ببینید — موتور اختصاصی MAHQuant برای کشف نقدینگی پنهان و دستکاری بازار."},
  price:{en:"See plans →",fa:"مشاهده پلن‌ها ←"},
  features:[
    {en:"<b>Real-time order flow</b> — see where the big money is buying and selling.",fa:"<b>جریان سفارش لحظه‌ای</b> — ببینید پول بزرگ کجا می‌خرد و می‌فروشد."},
    {en:"<b>Hidden liquidity detection</b> — spots iceberg orders and accumulated positions.",fa:"<b>کشف نقدینگی پنهان</b> — سفارش‌های کوه یخی و پوزیشن‌های انباشته را شناسایی می‌کند."},
    {en:"<b>Manipulation alerts</b> — flags stop hunts and liquidity sweeps.",fa:"<b>هشدارهای دستکاری</b> — استاپ هانت‌ها و جمع‌آوری نقدینگی را پرچم‌گذاری می‌کند."},
    {en:"<b>Proprietary engine</b> — built from scratch, not a TradingView repaint.",fa:"<b>موتور اختصاصی</b> — از صفر ساخته شده، نه یک بازطراحی تریدینگ‌ویو."}
  ],
  sections:[
    {h:{en:"See what the market won't show you",fa:"چیزی را ببینید که بازار به شما نشان نمی‌دهد"},
     p:{en:"Charts show price. Whale Sonar shows <b>who is moving it</b>. When institutions accumulate, they leave footprints — in order flow, in volume anomalies, in liquidity gaps. This tool reads those footprints in real time, so you can trade <b>with the smart money</b> instead of against it.",fa:"چارت‌ها قیمت را نشان می‌دهند. وِیل سونار <b>چه کسی آن را حرکت می‌دهد</b> را نشان می‌دهد. وقتی نهادها انباشته می‌کنند، ردپا می‌گذارند — در جریان سفارش، در ناهنجاری‌های حجم، در شکاف‌های نقدینگی. این ابزار آن ردپاها را لحظه‌ای می‌خواند، تا شما <b>با پول هوشمند</b> معامله کنید نه علیه آن."}}
  ],
  videos:[
    {yt:"AzR9ZT8BpT4",en:"Demo video 1",fa:"ویدیو ۱"},
    {yt:"JJL8LN7CDf0",en:"Demo video 2",fa:"ویدیو ۲"},
    {yt:"2ehIIJfwiSU",en:"Demo video 3",fa:"ویدیو ۳"}
  ],
  ctas:[{kind:"gold",en:"See license plans →",fa:"مشاهده پلن‌های لایسنس ←",href:"/purchase.html?product=whalesonar"}],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   14. سیستم معاملاتی بیت‌کوین (پولی)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["btc-system"] = {
  icon:"btc",
  badge:{en:"DCA Engine",fa:"موتور DCA"},
  badgeKind:"paid",
  name:{en:"MAHQuant BTC Trading System",fa:"سیستم معاملاتی بیت‌کوین ماه‌کوانت"},
  tag:{en:"Google Sheets Engine",fa:"موتور گوگل شیت"},
  tagline:{en:"Daily BUY/SELL/IDLE signals with sized dollar amounts, calculated against your budget and Bitcoin's 4-year cycles — running entirely inside Google Sheets.",fa:"سیگنال‌های روزانه BUY/SELL/IDLE با مبالغ دلاری اندازه‌گیری‌شده، محاسبه‌شده بر اساس بودجه‌ی شما و سیکل‌های ۴ ساله‌ی بیت‌کوین — کاملاً داخل گوگل شیت اجرا می‌شود."},
  price:{en:"See plans →",fa:"مشاهده پلن‌ها ←"},
  features:[
    {en:"<b>Daily BUY / SELL / IDLE signal</b> — one action per day, no second-guessing.",fa:"<b>سیگنال روزانه BUY / SELL / IDLE</b> — یک اقدام در روز، بدون تردید."},
    {en:"<b>Dollar-sized amounts</b> — every signal tells you exactly how much to buy or sell.",fa:"<b>مبالغ دلاری</b> — هر سیگنال دقیقاً می‌گوید چقدر بخرید یا بفروشید."},
    {en:"<b>Cycle-aware</b> — adjusts signals based on Bitcoin's 4-year halving cycle.",fa:"<b>آگاه از سیکل</b> — سیگنال‌ها را بر اساس سیکل هاوینگ ۴ ساله‌ی بیت‌کوین تنظیم می‌کند."},
    {en:"<b>Runs in Google Sheets</b> — no installation, no platform lock-in.",fa:"<b>داخل گوگل شیت اجرا می‌شود</b> — بدون نصب، بدون قفل پلتفرمی."}
  ],
  sections:[
    {h:{en:"Why DCA needs intelligence",fa:"چرا DCA به هوشمندی نیاز دارد"},
     p:{en:"Blind DCA buys the top of bull markets and sells the bottom of bear markets. MAHQuant BTC System uses <b>cycle-aware signals</b> — it buys more when the cycle is early and cheap, idles when it's overheated, and sells in chunks when the top is near. The result: accumulation with discipline, not hope.",fa:"DCA کورکورانه در اوج بازار گاوی می‌خرد و در کف بازار خرسی می‌فروشد. سیستم BTC ماه‌کوانت از <b>سیگنال‌های آگاه از سیکل</b> استفاده می‌کند — وقتی سیکل اولیه و ارزان است بیشتر می‌خرد، وقتی داغ است بی‌کار می‌ماند، و وقتی اوج نزدیک است تکه‌تکه می‌فروشد. نتیجه: انباشت با انضباط، نه با امید."}}
  ],
  videos:[
    {yt:"bf0QfhX7Mn8",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"},
    {yt:"BZ9o-SShG_Y",en:"Product tour (Persian)",fa:"گشت محصول"}
  ],
  ctas:[{kind:"gold",en:"See license plans →",fa:"مشاهده پلن‌های لایسنس ←",href:"/purchase.html?product=mahquant"}],
  guide:{en:"Read the full DCA guide →",fa:"راهنمای کامل DCA ←",href:"/guides/dca.html"}
};

})();
