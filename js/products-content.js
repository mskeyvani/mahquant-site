/* محتوای دوزبانه‌ی صفحه‌های محصول — بخش ۱ از ۲ (هفت محصول اول) */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

/* ═══════════════════════════════════════════════════════════
   1. مدیر پوزیشن MAHQuant  (MT5 · رایگان)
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
    {
      h:{en:"Why professional traders need this",fa:"چرا معامله‌گران حرفه‌ای به این نیاز دارند"},
      p:{
        en:"Trading five positions on five charts with separate stop losses is not risk management — it is hoping. Position Manager enforces <b>portfolio-wide rules</b>: total risk, daily loss, and global stop — automatically, without your attention.",
        fa:"معامله‌ی پنج پوزیشن روی پنج چارت با حد ضررهای جدا، مدیریت ریسک نیست — امیدواری است. مدیر پوزیشن <b>قوانین پورتفویی</b> را خودکار اعمال می‌کند: ریسک کل، ضرر روزانه، و حد ضرر سراسری — بدون نیاز به توجه شما."
      },
      list:null
    },
    {
      h:{en:"Five pages of professional controls",fa:"پنج صفحه از کنترل‌های حرفه‌ای"},
      p:{
        en:"The panel ships as five coordinated pages: main dashboard, risk limits, partial exits, alerts, and the live trade dock. Each page is designed for speed: <b>one click, one rule, one outcome</b>.",
        fa:"این پنل در پنج صفحه‌ی هماهنگ ارائه می‌شود: داشبورد اصلی، حدود ریسک، خروج پله‌ای، هشدارها و داک زنده معاملات. هر صفحه برای سرعت طراحی شده: <b>یک کلیک، یک قانون، یک نتیجه</b>."
      },
      list:null
    }
  ],
  videos:[
    {yt:"jNVweLDXvgc",en:"Product tour (Persian)",fa:"گشت محصول"},
    {yt:"F-1wRm6P89o",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[
    {kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=positionmanager&plan=free"}
  ],
  guide:{en:"Open the user guide →",fa:"راهنمای کاربری ←",href:"/guides/position-management.html"}
};

/* ═══════════════════════════════════════════════════════════
   2. اسکلپ ATR ماه‌کوانت  (MT5 · رایگان)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["atr-scalp"] = {
  icon:"signal",
  badge:{en:"FREE",fa:"رایگان"},
  badgeKind:"free",
  name:{en:"MAHQuant ATR Scalp",fa:"اسکلپ ATR ماه‌کوانت"},
  tag:{en:"MT5 Signal",fa:"سیگنال MT5"},
  tagline:{
    en:"Real-time scalp signals filtered by live ATR volatility and candle patterns — built for traders who live inside MetaTrader 5.",
    fa:"سیگنال‌های لحظه‌ای اسکلپ با فیلتر نوسان ATR زنده و الگوهای کندل — مخصوص معامله‌گرانی که داخل متاتریدر ۵ زندگی می‌کنند."
  },
  price:null,
  features:[
    {en:"<b>ATR volatility filter</b> — signals only when the market is actually moving.",fa:"<b>فیلتر نوسان ATR</b> — سیگنال فقط وقتی بازار واقعاً در حال حرکت است."},
    {en:"<b>Candle pattern detection</b> — built-in confirmation of the setup on the current bar.",fa:"<b>تشخیص الگوی کندل</b> — تأیید درونی ستاپ روی کندل جاری."},
    {en:"<b>Multi-symbol, multi-timeframe</b> — attach once and scan across your watchlist.",fa:"<b>چندنمادی، چندتایم‌فریمی</b> — یک‌بار نصب کنید، در کل دیده‌بان اسکن کنید."},
    {en:"<b>Alerts and push notifications</b> — get pinged even when the chart is closed.",fa:"<b>هشدار و اعلان</b> — حتی وقتی چارت بسته است پینگ بگیرید."}
  ],
  sections:[
    {
      h:{en:"What makes it different",fa:"چه چیزی آن را متمایز می‌کند"},
      p:{
        en:"Most MT5 scalp indicators throw signals on every candle. ATR Scalp is quiet by design: it <b>only speaks when the volatility is right</b> and the pattern is confirmed, so you stop chasing noise and start trading edges.",
        fa:"بیشتر اندیکاتورهای اسکلپ MT5 روی هر کندلی سیگنال می‌دهند. اسکلپ ATR عمداً ساکت است: <b>فقط وقتی صحبت می‌کند که نوسان مناسب</b> و الگو تأیید شده باشد، تا دست از دنبال‌کردن نویز بردارید و روی فرصت‌ها معامله کنید."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=atr-scalp&plan=free"}
  ],
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   3. رنکو شیدو مستر پرو  (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["renko-shadow"] = {
  icon:"renko",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Renko Shadow Master Pro",fa:"رنکو شیدو مستر پرو ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"Turn Renko bricks into precise BUY/SELL signals: valid shadow detection, automatic Entry, Stop Loss and 3 Take-Profit levels.",
    fa:"آجرهای رنکو را به سیگنال‌های دقیق BUY/SELL تبدیل کنید: تشخیص سایه‌ی معتبر، ورود، حد ضرر و ۳ حد سود خودکار."
  },
  price:null,
  features:[
    {en:"<b>Valid shadow detection</b> — filters out noise with ATR-based thresholds.",fa:"<b>تشخیص سایه‌ی معتبر</b> — با آستانه‌های مبتنی بر ATR، نویز را حذف می‌کند."},
    {en:"<b>Automatic Entry / SL / 3 TP</b> — every signal comes with a complete trade plan.",fa:"<b>ورود/حد ضرر/۳ حد سود خودکار</b> — هر سیگنال با یک برنامه‌ی معاملاتی کامل می‌آید."},
    {en:"<b>Trend + color confirmation</b> — two layers of filtering to reduce false signals.",fa:"<b>تأیید روند + رنگ</b> — دو لایه فیلتر برای کاهش سیگنال‌های کاذب."},
    {en:"<b>Any pair, any timeframe</b> — EURUSD, gold, BTC, indices and more.",fa:"<b>هر نماد، هر تایم‌فریم</b> — EURUSD، طلا، BTC، شاخص‌ها و بیشتر."}
  ],
  sections:[
    {
      h:{en:"How the signal engine works",fa:"موتور سیگنال چگونه کار می‌کند"},
      p:{
        en:"A Renko shadow means price made a meaningful move but failed to complete a brick. That failure is information. The indicator sizes it against ATR, confirms the trend direction and the brick color, then emits a signal with Entry, SL and three TP levels — all drawn on the chart automatically.",
        fa:"سایه در رنکو یعنی قیمت حرکت قابل‌توجهی کرده ولی نتوانسته آجر کامل بسازد. این شکست، اطلاعات است. اندیکاتور آن را با ATR می‌سنجد، جهت روند و رنگ آجر را تأیید می‌کند، و سیگنالی با ورود، حد ضرر و سه حد سود صادر می‌کند — همه خودکار روی چارت."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/"}
  ],
  tv:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/",
  guide:{en:"Read the full Renko guide →",fa:"راهنمای کامل رنکو ←",href:"/guides/renko.html"}
};

/* ═══════════════════════════════════════════════════════════
   4. سیگنال فراکتال High-Low  (TradingView · ORB)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["fractal-signal"] = {
  icon:"fractal",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant High-Low Fractal Signal",fa:"سیگنال فراکتال High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"Professional Opening Range Breakout (ORB) indicator: draws the daily range, detects the breakout, and signals BUY/SELL with Entry and Stop Loss.",
    fa:"اندیکاتور حرفه‌ای شکست رنج افتتاحیه (ORB): رنج روزانه را رسم می‌کند، شکست را تشخیص می‌دهد و سیگنال BUY/SELL با ورود و حد ضرر می‌دهد."
  },
  price:null,
  features:[
    {en:"<b>Automatic range detection</b> — the opening range is drawn once, cleanly.",fa:"<b>تشخیص خودکار رنج</b> — محدوده‌ی افتتاحیه یک‌بار و تمیز رسم می‌شود."},
    {en:"<b>Breakout signals</b> — BUY above the high, SELL below the low.",fa:"<b>سیگنال‌های شکست</b> — BUY بالای سقف، SELL زیر کف."},
    {en:"<b>One signal per direction per day</b> — no duplicates, no clutter.",fa:"<b>یک سیگنال در هر جهت در روز</b> — بدون تکرار، بدون شلوغی."},
    {en:"<b>Configurable time window</b> — match your session and time zone.",fa:"<b>پنجره‌ی زمانی قابل‌تنظیم</b> — با سشن و تایم‌زون خود هماهنگ کنید."}
  ],
  sections:[
    {
      h:{en:"Why Opening Range Breakout works",fa:"چرا شکست رنج افتتاحیه کار می‌کند"},
      p:{
        en:"The first hours of the session carry the most liquidity and the most information. ORB captures that information in a single rectangle — the opening range — and turns its breakout into a high-probability trade. The indicator does the drawing; you take the trade.",
        fa:"اولین ساعات سشن بیشترین نقدینگی و بیشترین اطلاعات را دارند. ORB این اطلاعات را در یک مستطیل — محدوده‌ی افتتاحیه — می‌گیرد و شکست آن را به معامله‌ای با احتمال بالا تبدیل می‌کند. اندیکاتور رسم می‌کند؛ شما معامله را باز می‌کنید."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/"}
  ],
  tv:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/",
  guide:{en:"Read the full ORB guide →",fa:"راهنمای کامل ORB ←",href:"/guides/orb.html"}
};

/* ═══════════════════════════════════════════════════════════
   5. عرضه و تقاضای چندتایم‌فریمی  (TradingView · SMC)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["supply-demand"] = {
  icon:"zones",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Multi-Timeframe Supply & Demand",fa:"عرضه و تقاضای چندتایم‌فریمی ماه‌کوانت"},
  tag:{en:"TradingView Indicator · SMC",fa:"اندیکاتور تریدینگ‌ویو · SMC"},
  tagline:{
    en:"Track institutional footprints: Higher Highs, Lower Lows, Break of Structure, and dynamic Supply/Demand zones across 4 timeframes.",
    fa:"ردپای نهادها را دنبال کنید: سقف/کف بالاتر و پایین‌تر، BOS و مناطق عرضه/تقاضای پویا در ۴ تایم‌فریم."
  },
  price:null,
  features:[
    {en:"<b>Market structure scanner</b> — HH, LH, HL, LL detected automatically.",fa:"<b>اسکنر ساختار بازار</b> — HH، LH، HL، LL به‌صورت خودکار تشخیص داده می‌شود."},
    {en:"<b>Automatic BOS</b> — break of structure marked the moment it happens.",fa:"<b>BOS خودکار</b> — شکست ساختار به‌محض اتفاق علامت‌گذاری می‌شود."},
    {en:"<b>Dynamic Supply & Demand zones</b> — sized by ATR, colored by direction.",fa:"<b>مناطق عرضه و تقاضای پویا</b> — به اندازه‌ی ATR، به رنگ جهت."},
    {en:"<b>4 timeframes at once</b> — higher for bias, lower for entry.",fa:"<b>۴ تایم‌فریم همزمان</b> — بالاتر برای سوگیری، پایین‌تر برای ورود."}
  ],
  sections:[
    {
      h:{en:"From structure to entry",fa:"از ساختار تا ورود"},
      p:{
        en:"Smart Money Concepts are only useful if you can see them live. This indicator turns the abstract — structure, imbalance, order flow — into visible, clickable zones and labels. The higher timeframe tells you <b>where</b>, the lower timeframe tells you <b>when</b>.",
        fa:"مفاهیم پول هوشمند فقط وقتی مفیدند که بتوانید آن‌ها را زنده ببینید. این اندیکاتور چیزهای انتزاعی — ساختار، عدم‌تعادل، جریان سفارش — را به مناطق و برچسب‌های قابل‌کلیک و قابل‌مشاهده تبدیل می‌کند. تایم‌فریم بالاتر <b>کجا</b> را می‌گوید، تایم‌فریم پایین‌تر <b>کی</b> را."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/"}
  ],
  tv:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/",
  guide:{en:"Read the full SMC guide →",fa:"راهنمای کامل SMC ←",href:"/guides/smc.html"}
};

/* ═══════════════════════════════════════════════════════════
   6. اندیکاتور سشن‌ها  (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["sessions"] = {
  icon:"clock",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Sessions Indicator",fa:"اندیکاتور سشن‌های ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"A global market clock with London and New York Kill Zone lines — know exactly when each session opens, closes, and peaks.",
    fa:"ساعت جهانی بازار با خطوط Kill Zone لندن و نیویورک — دقیقاً بدانید هر سشن کی باز می‌شود، بسته می‌شود و اوج می‌گیرد."
  },
  price:null,
  features:[
    {en:"<b>Global market clock</b> — see every major session at a glance.",fa:"<b>ساعت جهانی بازار</b> — همه‌ی سشن‌های اصلی را در یک نگاه ببینید."},
    {en:"<b>London / New York Kill Zones</b> — vertical lines mark the high-liquidity windows.",fa:"<b>Kill Zone لندن / نیویورک</b> — خطوط عمودی پنجره‌های با نقدینگی بالا را علامت می‌زنند."},
    {en:"<b>Session starts and ends</b> — visual cues for every transition.",fa:"<b>شروع و پایان سشن‌ها</b> — نشانه‌های بصری برای هر گذار."},
    {en:"<b>High-probability windows</b> — highlighted for quick recognition.",fa:"<b>پنجره‌های با احتمال بالا</b> — برای تشخیص سریع برجسته می‌شوند."}
  ],
  sections:[
    {
      h:{en:"Why session timing matters",fa:"چرا زمان‌بندی سشن مهم است"},
      p:{
        en:"Most retail traders lose not because of bad strategy, but because they trade during dead hours. This indicator makes the live session <b>visible</b> on your chart, so you stop guessing when to trade and start trading when the market is awake.",
        fa:"بیشتر معامله‌گران خرد نه به‌خاطر استراتژی بد، بلکه به‌خاطر معامله در ساعات مرده ضرر می‌کنند. این اندیکاتور سشن زنده را روی چارت <b>قابل‌مشاهده</b> می‌کند، تا دیگر حدس نزنید کی معامله کنید، و وقتی بازار بیدار است معامله کنید."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/"}
  ],
  tv:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/",
  guide:null
};

/* ═══════════════════════════════════════════════════════════
   7. سطوح هفتگی و روزانه High-Low  (TradingView)
   ═══════════════════════════════════════════════════════════ */
PCONTENT["weekly-daily-hl"] = {
  icon:"levels",
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Weekly & Daily High-Low Levels",fa:"سطوح هفتگی و روزانه High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator · Price Action",fa:"اندیکاتور تریدینگ‌ویو · پرایس اکشن"},
  tagline:{
    en:"Previous week/day highs and lows, plus the current week's range — with automatic reversal signals from candle comparison.",
    fa:"سقف و کف هفته و روز قبل، به‌علاوه‌ی محدوده‌ی هفته‌ی جاری — با سیگنال‌های بازگشت خودکار از مقایسه‌ی کندل‌ها."
  },
  price:null,
  features:[
    {en:"<b>Previous-week high / low</b> — drawn automatically, never missed.",fa:"<b>سقف / کف هفته‌ی قبل</b> — خودکار رسم می‌شود، هرگز جا نمی‌افتد."},
    {en:"<b>Previous-day high / low</b> — intraday context at a glance.",fa:"<b>سقف / کف روز قبل</b> — زمینه‌ی روزانه در یک نگاه."},
    {en:"<b>Current-week range</b> — see where price sits inside the week.",fa:"<b>محدوده‌ی هفته‌ی جاری</b> — ببینید قیمت کجای هفته نشسته است."},
    {en:"<b>Reversal signals</b> — based on how candles close against these levels.",fa:"<b>سیگنال‌های بازگشت</b> — بر اساس چگونگی بسته‌شدن کندل‌ها نسبت به این سطوح."}
  ],
  sections:[
    {
      h:{en:"Why price action traders love this",fa:"چرا معامله‌گران پرایس اکشن عاشقش‌اند"},
      p:{
        en:"Institutional orders cluster at weekly and daily extremes. By making those levels permanent and obvious, the indicator turns every chart into a map of liquidity. The candle comparison signals tell you when the market is <b>rejecting</b> those levels — the highest-conviction setup in pure price action.",
        fa:"سفارش‌های نهادی در سقف و کف‌های هفتگی و روزانه تجمع می‌کنند. با دائم و آشکار کردن این سطوح، اندیکاتور هر چارت را به نقشه‌ی نقدینگی تبدیل می‌کند. سیگنال‌های مقایسه‌ی کندل به شما می‌گویند بازار کی دارد این سطوح را <b>رد می‌کند</b> — ستاپ با بالاترین اعتبار در پرایس اکشن خالص."
      },
      list:null
    }
  ],
  videos:[],
  ctas:[
    {kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/"}
  ],
  tv:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/",
  guide:null
};

})();
