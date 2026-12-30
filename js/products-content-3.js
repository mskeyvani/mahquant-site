/* محتوای غنی — گروه ۳ از ۳ (پنج محصولِ مانده) — جایگزینِ کاملِ نسخه‌ی لاغر */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

/* ═══ ۶. اندیکاتور سشن‌ها ═══ */
PCONTENT["sessions"] = {
  icon:"clock",
  img:"sessions",
  images:["/images/products/sessions.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Sessions Indicator",fa:"اندیکاتور سشن‌های ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"A global market clock with London and New York Kill Zone lines — know exactly when each session opens, peaks, and closes, and trade only the hours that matter.",
    fa:"ساعت جهانی بازار با خطوط Kill Zone لندن و نیویورک — دقیقاً بدان هر سشن کی باز می‌شود، کی اوج می‌گیرد و کی بسته می‌شود، و فقط ساعت‌های مهم را معامله کن."
  },
  price:null,
  features:[
    {en:"<b>Global market clock</b> — Sydney, Tokyo, London and New York all labelled on one chart, at a glance.",fa:"<b>ساعت جهانی بازار</b> — سیدنی، توکیو، لندن و نیویورک همه روی یک چارت برچسب‌خورده، در یک نگاه."},
    {en:"<b>London & New York Kill Zones</b> — vertical lines mark the high-liquidity windows where institutional flow concentrates.",fa:"<b>Kill Zone لندن و نیویورک</b> — خطوط عمودی پنجره‌های پرنقدینگی را که جریان نهادی در آن‌ها متمرکز می‌شود علامت می‌زنند."},
    {en:"<b>Session start/end markers</b> — visual cues for every transition, so you never trade the wrong half of the day.",fa:"<b>نشانگرهای شروع/پایان سشن</b> — نشانه‌های بصری برای هر گذار، تا هرگز نیمه‌ی غلط روز معامله نکنی."},
    {en:"<b>Exchange-timezone aware</b> — lines land correctly regardless of your chart's timezone setting.",fa:"<b>آگاه از تایم‌زون صرافی</b> — خطوط صرف‌نظر از تنظیم تایم‌زون چارتت درست می‌نشینند."}
  ],
  how:[
    {h:{en:"Add it to any chart",fa:"به هر چارتی اضافه کن"},p:{en:"Drop it on FX, gold, or index charts. It reads the exchange time and draws every session boundary automatically — no configuration needed to start.",fa:"روی چارت فارکس، طلا یا شاخص بینداز. زمان صرافی را می‌خواند و همه‌ی مرزهای سشن را خودکار رسم می‌کند — برای شروع بدون هیچ تنظیمی."}},
    {h:{en:"Pick your kill zone",fa:"Kill Zone خودت را بردار"},p:{en:"Enable London, New York, or both. The overlap — London afternoon with New York morning — is where the day's biggest moves live.",fa:"لندن، نیویورک یا هر دو را فعال کن. هم‌پوشانی — بعدازظهر لندن با صبح نیویورک — جایی است که بزرگ‌ترین حرکت‌های روز زندگی می‌کنند."}},
    {h:{en:"Trade the window, skip the desert",fa:"پنجره را معامله کن، کویر را رد کن"},p:{en:"Setups inside the highlighted windows carry institutional participation. Outside them you are mostly trading against your own emotions.",fa:"ستاپ‌ها داخل پنجره‌های برجسته مشارکت نهادی دارند. بیرون از آن‌ها عمدتاٌ علیه احساسات خودت معامله می‌کنی."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Type",fa:"نوع"},{en:"Indicator with vertical lines and labels",fa:"اندیکاتور با خطوط عمودی و برچسب"}],
    [{en:"Sessions",fa:"سشن‌ها"},{en:"Sydney, Tokyo, London, New York",fa:"سیدنی، توکیو، لندن، نیویورک"}],
    [{en:"Kill zones",fa:"Kill Zoneها"},{en:"London & New York (configurable)",fa:"لندن و نیویورک (قابل‌تنظیم)"}],
    [{en:"Markets",fa:"بازارها"},{en:"FX, metals, indices, crypto",fa:"فارکس، فلزات، شاخص‌ها، کریپتو"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Why timing beats strategy",fa:"چرا زمان‌بندی بر استراتژی می‌چربد"},
     p:{en:"Ask a hundred losing traders and most have a decent strategy — they simply trade it at the wrong hours. Dead sessions produce chop, spreads widen, and the moves you catch are the ones institutions are not participating in. Making the live session visible on your chart is the cheapest edge in trading: change nothing about your method, only when you apply it.",fa:"از صد معامله‌گر بازنده بپرس و بیشترشان استراتژی قابل‌قبولی دارند — فقط آن را در ساعت‌های غلط اجرا می‌کنند. سشن‌های مرده نوسان بی‌جهت تولید می‌کنند، اسپرد باز می‌شود، و حرکت‌هایی که می‌گیری آن‌هایی‌اند که نهادها در آن‌ها شرکت ندارند. قابل‌مشاهده کردن سشن زنده روی چارت، ارزان‌ترین لبه‌ی معاملاتی است: هیچ‌چیز در متدت عوض نکن، فقط کی‌اش را."}},
    {h:{en:"What a Kill Zone actually is",fa:"یک Kill Zone واقعاً چیست"},
     p:{en:"The first hours of London and New York carry the day's directional intent. Institutions position there, stop clusters get swept, and the day's range is often decided before the retail crowd even wakes up. Trading inside the kill zone means trading with the flow that sets the direction; trading outside it means being the liquidity.",fa:"اولین ساعات لندن و نیویورک قصدِ جهت‌دار روز را حمل می‌کنند. نهادها آنجا موضع می‌گیرند، خوشه‌های استاپ جارو می‌شوند، و محدوده‌ی روز اغلب پیش از آنکه جمعیتِ خرد بیدار شود تعیین می‌گردد. معامله داخل Kill Zone یعنی معامله با جریانی که جهت را می‌سازد؛ بیرون از آن یعنی تو نقدینگی باشی."}},
    {h:{en:"The London–New York overlap",fa:"هم‌پوشانی لندن–نیویورک"},
     p:{en:"One window per day has two major financial centers active simultaneously: liquidity peaks, spreads tighten, and breakouts that form here tend to hold. If you can only trade one hour a day, this is the hour the indicator is built to show you.",fa:"یک پنجره در روز دو مرکز مالیِ اصلی را همزمان فعال دارد: نقدینگی به اوج می‌رسد، اسپردها تنگ می‌شوند، و شکست‌های شکل‌گرفته اینجا تمایل به پایداری دارند. اگر فقط می‌توانی روزی یک ساعت معامله کنی، این همان ساعتی است که اندیکاتور برای نشان‌دادنش ساخته شده."}}
  ],
  example:{title:{en:"Gold inside the London kill zone",fa:"طلا داخل Kill Zone لندن"},rows:[
    [{en:"Overnight",fa:"شبانه"},{en:"Gold consolidates in a tight Asian range",fa:"طلا در رنج تنگ آسیایی نوسان می‌کند"}],
    [{en:"Window",fa:"پنجره"},{en:"London open — kill zone line prints",fa:"گشایش لندن — خط Kill Zone چاپ می‌شود"}],
    [{en:"Event",fa:"اتفاق"},{en:"Sweep of the Asian high, then rejection",fa:"جاروی سقف آسیا، سپس ردّ شدن"}],
    [{en:"Direction",fa:"جهت"},{en:"Long from the sweep low",fa:"لانگ از کفِ جارو"}],
    [{en:"Result",fa:"نتیجه"},{en:"Move extends into the New York session",fa:" حرکت تا سشن نیویورک ادامه می‌یابد"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sI7cEubx-MAHQuant-IND-Sessions-v1-0/"}],
  guide:null,
  faq:[
    {q:{en:"Does it work on crypto charts?",fa:"روی چارت کریپتو کار می‌کند؟"},a:{en:"Yes. Crypto has no true daily open, but the session lines still mark when the FX and money-flow desks that move crypto are active — which is most of its volume.",fa:"بله. کریپتو گشایشِ روزانه‌ی واقعی ندارد، ولی خطوط سشن همچنان ساعت‌هایی را علامت می‌زنند که میزهای فارکس و جریانِ پولی که کریپتو را حرکت می‌دهند فعال‌اند — یعنی بیشترِ حجمش."}},
    {q:{en:"Can I change the kill zone hours?",fa:"می‌توانم ساعت‌های Kill Zone را عوض کنم؟"},a:{en:"Yes — both windows are fully configurable in the indicator inputs, so you can match them to your broker's session timing.",fa:"بله — هر دو پنجره کاملاً در ورودی‌های اندیکاتور قابل‌تنظیم‌اند، پس می‌توانی آن‌ها با زمان‌بندی سشن بروکرت هماهنگ کنی."}},
    {q:{en:"Why vertical lines instead of shaded boxes?",fa:"چرا خط عمودی به‌جای کادر سایه‌دار؟"},a:{en:"Lines stay readable across every timeframe and do not hide your candles. Labels can be toggled if you want a cleaner chart.",fa:"خطوط روی همه‌ی تایم‌فریم‌ها خوانا می‌مانند و کندل‌هایت را نمی‌پوشانند. برچسب‌ها در صورت تمایل به چارتِ تمیزتر قابل‌خاموش‌کردن‌اند."}}
  ]
};

/* ═══ ۷. سطوح هفتگی و روزانه High-Low ═══ */
PCONTENT["weekly-daily-hl"] = {
  icon:"levels",
  img:"weekly-daily-hl",
  images:["/images/products/weekly-daily-hl.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Weekly & Daily High-Low Levels",fa:"سطوح هفتگی و روزانه High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator · Price Action",fa:"اندیکاتور تریدینگ‌ویو · پرایس اکشن"},
  tagline:{
    en:"Previous week and day highs/lows, plus the current week's range — drawn permanently, with automatic reversal signals when candles reject these levels.",
    fa:"سقف و کف هفته و روز قبل، به‌علاوه‌ی محدوده‌ی هفته‌ی جاری — دائم رسم می‌شوند، با سیگنال‌های بازگشتِ خودکار وقتی کندل‌ها این سطوح را رد می‌کنند."
  },
  price:null,
  features:[
    {en:"<b>Previous-week high/low</b> — the levels institutions defend, drawn permanently so they are never missed.",fa:"<b>سقف / کف هفته‌ی قبل</b> — سطوحی که نهادها از آن‌ها دفاع می‌کنند، دائم رسم می‌شوند تا هرگز جا نیفتند."},
    {en:"<b>Previous-day high/low</b> — intraday context at a glance for day traders and scalpers.",fa:"<b>سقف / کف روز قبل</b> — زمینه‌ی روزانه در یک نگاه برای دی‌تردرها و اسکلپرها."},
    {en:"<b>Current-week range</b> — see instantly where price sits inside the week's structure.",fa:"<b>محدوده‌ی هفته‌ی جاری</b> — یکجا ببین قیمت کجای ساختارِ هفته نشسته است."},
    {en:"<b>Candle-comparison signals</b> — an arrow prints when a candle closes rejecting one of these levels.",fa:"<b>سیگنال‌های مقایسه‌ی کندل</b> — وقتی کندلی یکی از این سطوح را رد کند و بسته شود، فلش چاپ می‌شود."}
  ],
  how:[
    {h:{en:"Attach and let the levels print",fa:"وصل کن و بگذار سطوح چاپ شوند"},p:{en:"The indicator computes each level from completed weeks and days — nothing to configure, nothing to draw by hand.",fa:"اندیکاتور هر سطح را از هفته‌ها و روزهای تکمیل‌شده محاسبه می‌کند — نه تنظیمی دارد نه دستی کشیدن."}},
    {h:{en:"Read premium vs discount",fa:"پریمیوم در برابر دیسکانت را بخوان"},p:{en:"Price above the previous weekly high is premium territory; below the previous weekly low is discount. The current week's range tells you which side you are on.",fa:"قیمت بالای سقفِ هفته‌ی قبل قلمرو پریمیوم است؛ زیر کفِ هفته‌ی قبل دیسکانت. محدوده‌ی هفته‌ی جاری می‌گوید کدام طرف ایستاده‌ای."}},
    {h:{en:"Wait for the rejection candle",fa:"منتظر کندلِ رد باش"},p:{en:"A wick through the level with a close back inside is a rejection — the signal prints. A close beyond the level is a breakout — a different trade entirely.",fa:"فتیله از سطح رد شود و کندل داخلِ سطح بسته گردد، یعنی ردّ شدن — سیگنال چاپ می‌شود. بسته‌شدن آن‌سوی سطح یعنی شکست — معامله‌ای کاملاً متفاوت."}},
    {h:{en:"Target the opposite level",fa:"هدف را سطح مقابل بگذار"},p:{en:"Trades from the weekly high aim at the weekly low and vice versa — the range itself is your take-profit map.",fa:"معامله از سقفِ هفته به کفِ هفته هدف می‌گیرد و برعکس — همین محدوده نقشه‌ی حد سود توست."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Type",fa:"نوع"},{en:"Indicator with reversal signals",fa:"اندیکاتور با سیگنال بازگشت"}],
    [{en:"Levels",fa:"سطوح"},{en:"Prev week H/L, prev day H/L, current week range",fa:"سقف/کف هفته قبل، سقف/کف روز قبل، محدوده هفته جاری"}],
    [{en:"Timeframes",fa:"تایم‌فریم‌ها"},{en:"Any (designed H1 to D1)",fa:"هرکدام (طراحی H1 تا D1)"}],
    [{en:"Markets",fa:"بازارها"},{en:"FX, gold, indices, BTC",fa:"فارکس، طلا، شاخص‌ها، BTC"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Why extremes are liquidity magnets",fa:"چرا نقاط افراطی آهنربای نقدینگی‌اند"},
     p:{en:"Every obvious high and low concentrates two things: the stop-losses of traders who positioned there, and the breakout orders of traders waiting for the break. Institutional size needs exactly that cluster to fill against. So price revisits these levels not by accident but by design — and a tool that marks them permanently turns every chart into a liquidity map.",fa:"هر سقف و کفِ آشکار دو چیز را متراکم می‌کند: استاپ‌های معامله‌گرانی که آنجا موضع گرفته‌اند، و سفارش‌های شکستِ معامله‌گرانی که منتظر شکست‌اند. حجمِ نهادی دقیقاٌ به آن خوشه نیاز دارد تا پر شود. پس قیمت به این سطوح تصادفاٌ بازنمی‌گردد بلکه طبق طراحی — و ابزاری که آن‌ها را دائم علامت بزند هر چارت را به نقشه‌ی نقدینگی تبدیل می‌کند."}},
    {h:{en:"Rejection versus break — the two most misread events",fa:"رد در برابر شکست — دو پرخوانش‌غلط‌ترین رویداد"},
     p:{en:"Most traders treat every touch of a level the same. The candle comparison separates them: a close back inside the level after a wick through it is rejection (fade the move), while a close beyond it is acceptance (follow the move). Getting this one distinction right is worth more than adding any indicator to your chart.",fa:"بیشتر معامله‌گرها هر لمسِ سطح را یکسان می‌بینند. مقایسه‌ی کندل آن‌ها را جدا می‌کند: بسته‌شدن داخلِ سطح پس از فتیله‌ی عبوری یعنی ردّ شدن (خلاف جهت برو)، بسته‌شدن آن‌سوی سطح یعنی پذیرش (با جهت برو). درست‌خواندنِ همین یک تمایز از اضافه‌کردن هر اندیکاتوری به چارتت ارزش‌مندتر است."}}
  ],
  example:{title:{en:"Gold fading the previous weekly high",fa:"طلا که سقفِ هفته‌ی قبلِ خود را رد می‌کند"},rows:[
    [{en:"Level",fa:"سطح"},{en:"Previous weekly high at 2,410",fa:"سقف هفته‌ی قبل در 2,410"}],
    [{en:"Event",fa:"اتفاق"},{en:"Wick to 2,413, candle closes at 2,405",fa:"فتیله تا 2,413، کندل در 2,405 بسته می‌شود"}],
    [{en:"Signal",fa:"سیگنال"},{en:"SELL arrow — rejection confirmed",fa:"فلش SELL — ردّ تأیید شد"}],
    [{en:"Target",fa:"هدف"},{en:"Previous weekly low at 2,380",fa:"کف هفته‌ی قبل در 2,380"}],
    [{en:"Result",fa:"نتیجه"},{en:"Range traversed, 1:3 risk/reward",fa:"محدوده پیموده شد، ریسک/ریوارد 1:3"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/zlNR2uuR-MAHQuant-IND-WeeklyDailyHL-v1-0/"}],
  guide:null,
  faq:[
    {q:{en:"Do the levels repaint?",fa:"آیا سطوح بازطراحی می‌شوند؟"},a:{en:"No — each level is computed from a completed week or day and stays fixed forever after.",fa:"خیر — هر سطح از یک هفته یا روزِ تکمیل‌شده محاسبه می‌شود و پس از آن برای همیشه ثابت می‌ماند."}},
    {q:{en:"Which timeframe should I run it on?",fa:"روی کدام تایم‌فریم اجرایش کنم؟"},a:{en:"It works on any chart, but the reversal logic is designed for H1 and above; on lower frames you get more signals with more noise.",fa:"روی هر چارتی کار می‌کند، ولی منطقِ بازگشت برای H1 به بالا طراحی شده؛ روی قاب‌های پایین‌تر سیگنال بیشتر با نویز بیشتر می‌گیری."}},
    {q:{en:"Can I hide the current-week range box?",fa:"می‌توانم کادر محدوده‌ی هفته‌ی جاری را پنهان کنم؟"},a:{en:"Yes — every element is toggleable in inputs, so you keep only what your eyes can actually use.",fa:"بله — هر عنصر در ورودی‌ها قابل‌خاموش‌کردن است، پس فقط چیزی را نگه می‌داري که چشمت واقعاٌ استفاده‌اش می‌کند."}}
  ]
};

/* ═══ ۸. واگرایی برای چند اندیکاتور ═══ */
PCONTENT["divergence"] = {
  icon:"diverg",
  img:"divergence",
  images:["/images/products/divergence.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Divergence for Many Indicators",fa:"واگرایی برای چند اندیکاتور ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"Scan ten-plus oscillators for regular and hidden divergences at once — with automatic stop/target per signal and a confluence filter that only prints what two or more indicators agree on.",
    fa:"بیش از ده نوسان‌گر را همزمان برای واگرایی‌های معمولی و مخفی اسکن کن — با حد ضرر/حد سودِ خودکار برای هر سیگنال و فیلترِ هم‌پوشانی که فقط آنچه دو یا چند اندیکاتور بر سرِ آن توافق دارند چاپ می‌کند."
  },
  price:null,
  features:[
    {en:"<b>Ten-plus oscillators, one pass</b> — RSI, MACD, Stochastic, CCI, Momentum, Williams %R and more scanned simultaneously.",fa:"<b>بیش از ده نوسان‌گر، یک گذر</b> — RSI، MACD، Stochastic، CCI، Momentum، Williams %R و بیشتر همزمان اسکن می‌شوند."},
    {en:"<b>Regular + hidden divergence</b> — classic reversal setups and trend-continuation setups in a single tool.",fa:"<b>واگرایی معمولی + مخفی</b> — ستاپ‌های بازگشتِ کلاسیک و ادامه‌ی روند در یک ابزار."},
    {en:"<b>Automatic SL/TP per signal</b> — every divergence arrives with a stop beyond the swing and a measured target.",fa:"<b>SL/TP خودکار برای هر سیگنال</b> — هر واگرایی با استاپی آن‌سوی نوسان و هدفی اندازه‌گیری‌شده می‌آید."},
    {en:"<b>Confluence overlap filter</b> — only signals where your chosen oscillators agree are printed, cutting noise dramatically.",fa:"<b>فیلتر هم‌پوشانی</b> — فقط سیگنال‌هایی چاپ می‌شوند که نوسان‌گرهای انتخابی‌ات بر سرشان توافق دارند، و نویز به‌شدت کم می‌شود."}
  ],
  how:[
    {h:{en:"Choose your oscillator set",fa:"مجموعه نوسان‌گرهایت را انتخاب کن"},p:{en:"Pick two or three from the ten-plus available. Independence matters: RSI + MACD + Stochastic disagree with each other often enough to be meaningful.",fa:"دو یا سه از بین بیش از ده موجود بردار. استقلال مهم است: RSI + MACD + Stochastic آن‌قدر با هم اختلاف‌نظر دارند که معنادار باشند."}},
    {h:{en:"Set the confluence threshold",fa:"آستانه‌ی هم‌پوشانی را بگذار"},p:{en:"Require two-of-two or two-of-three agreement. Two is the sweet spot: strict enough to kill noise, loose enough to still trade liquid markets.",fa:"توافق دو-از-دو یا دو-از-سه را شرط کن. دو نقطه‌ی طلایی است: آن‌قدر سخت که نویز بمیرد، آن‌قدر نرم که بازارهای پرمنطقه هنوز معامله شوند."}},
    {h:{en:"Read the divergence type",fa:"نوع واگرایی را بخوان"},p:{en:"Regular divergence warns of a reversal; hidden divergence marks a pullback inside a healthy trend. The label on the chart tells you which you are holding.",fa:"واگرایی معمولی از بازگشت هشدار می‌دهد؛ واگرایی مخفی یک پولبک داخل روندِ سالم را علامت می‌زند. برچسب روی چارت می‌گوید کدام را در دست داری."}},
    {h:{en:"Take the printed plan",fa:"برنامه‌ی چاپ‌شده را بردار"},p:{en:"Stop beyond the swing that created the divergence, target from the measured move. You supply the judgment; the tool supplies the math.",fa:"استاپ آن‌سوی نوسانی که واگرایی را ساخته، هدف از حرکتِ اندازه‌گیری‌شده. شما قضاوت را می‌آوری؛ ابزار ریاضی را."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Type",fa:"نوع"},{en:"Indicator with divergence signals",fa:"اندیکاتور با سیگنال واگرایی"}],
    [{en:"Oscillators",fa:"نوسان‌گرها"},{en:"10+ selectable",fa:"بیش از ۱۰ قابل‌انتخاب"}],
    [{en:"Divergence types",fa:"انواع واگرایی"},{en:"Regular and hidden",fa:"معمولی و مخفی"}],
    [{en:"Risk",fa:"ریسک"},{en:"Auto SL/TP per signal",fa:"SL/TP خودکار برای هر سیگنال"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Why one oscillator lies",fa:"چرا یک نوسان‌گر دروغ می‌گوید"},
     p:{en:"A single RSI divergence appears constantly — most of them are noise that resolves straight back into the trend. Expectancy dies on the hundredth false signal. Requiring independent formulas to agree converts a coin-flip into evidence: divergences that survive a two-oscillator filter carry genuinely different win rates.",fa:"یک واگراییِ تک‌RSI مدام ظاهر می‌شود — بیشترشان نویزی‌اند که مستقیم به دلِ روند برمی‌گردند. امیدِ ریاضی در صصدمین سیگنالِ کاذب می‌میرد. شرط‌کردنِ توافقِ فرمول‌های مستقل، یک سکه‌اندازی را به مدرک تبدیل می‌کند: واگرایی‌هایی که از فیلترِ دو-نوسان‌گری جان سالم به در می‌برند نرخ بردِ واقعاٌ متفاوتی دارند."}},
    {h:{en:"Hidden divergence: the continuation secret",fa:"واگرایی مخفی: رازِ ادامه‌ی روند"},
     p:{en:"Most traders only know regular divergence — price makes a lower low while the oscillator makes a higher one, warning of a reversal. Hidden divergence is its mirror: in an uptrend, price makes a higher low while the oscillator makes a lower one, signalling the pullback is over. It is the higher-win-rate setup of the two, and the one almost nobody trades deliberately.",fa:"بیشتر معامله‌گرها فقط واگراییِ معمولی را می‌شناسند — قیمت کفِ پایین‌تر می‌سازد در حالی که نوسان‌گر کفِ بالاتر می‌گذارد و از بازگشت هشدار می‌دهد. واگراییِ مخفی آینه‌ی آن است: در روند صعودی، قیمت کفِ بالاتر می‌سازد در حالی که نوسان‌گر کفِ پایین‌تر می‌گذارد و یعنی پولبک تمام شده. این ستاپ با نرخ‌بردِ بالاترِ آن دو است، و همان که تقریباٌ هیچ‌کس عمدی معامله‌اش نمی‌کند."}}
  ],
  example:{title:{en:"BTC hidden bullish — pullback ends",fa:"BTC واگرایی مخفی صعودی — پولبک تمام می‌شود"},rows:[
    [{en:"Trend",fa:"روند"},{en:"BTC in a clear daily uptrend",fa:"BTC در روند صعودیِ روزانه‌ی آشکار"}],
    [{en:"Pullback",fa:"پولبک"},{en:"Price makes a higher low",fa:"قیمت کفِ بالاتر می‌سازد"}],
    [{en:"Oscillators",fa:"نوسان‌گرها"},{en:"RSI and Stochastic both make lower lows",fa:"RSI و Stochastic هر دو کفِ پایین‌تر می‌سازند"}],
    [{en:"Filter",fa:"فیلتر"},{en:"2-of-2 confluence confirmed",fa:"توافق ۲-از-۲ تأیید شد"}],
    [{en:"Trade",fa:"معامله"},{en:"Long · SL below the swing low · TP measured",fa:"لانگ · حد ضرر زیر کفِ نوسان · حد سود اندازه‌گیری‌شده"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/U9OQUFv6-MAHQuant-IND-Divergence-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/U9OQUFv6-MAHQuant-IND-Divergence-v1-0/"}],
  guide:null,
  faq:[
    {q:{en:"Do divergence signals repaint?",fa:"آیا سیگنال‌های واگرایی بازطراحی می‌شوند؟"},a:{en:"No — a signal confirms only on the close of the bar that completes the divergence, and then it is permanent.",fa:"خیر — یک سیگنال فقط روی بسته‌شدنِ میله‌ای که واگرایی را کامل می‌کند تأیید می‌شود، و پس از آن دائمی است."}},
    {q:{en:"Which oscillators do you recommend?",fa:"کدام نوسان‌گرها را توصیه می‌کنی؟"},a:{en:"RSI, MACD and Stochastic are the proven default — different math, different blind spots, which is exactly why their agreement means something.",fa:"RSI، MACD و Stochastic پیش‌فرضِ آزموده‌شده‌اند — ریاضیِ متفاوت، نقاط‌کورِ متفاوت، و دقیقاً به همین دلیل توافقشان معنا دارد."}},
    {q:{en:"Does it work on every timeframe?",fa:"روی همه‌ی تایم‌فریم‌ها کار می‌کند؟"},a:{en:"Yes. Higher timeframes give fewer but stronger divergences; the confluence filter keeps quality consistent across all of them.",fa:"بله. تایم‌فریم‌های بالاتر واگرایی‌های کمتر ولی قوی‌تر می‌دهند؛ فیلترِ هم‌پوشانی کیفیت را روی همه‌شان یکنواخت نگه می‌دارد."}}
  ]
};

/* ═══ ۹. استراتژی نهایی SP2L ═══ */
PCONTENT["sp2l"] = {
  icon:"strat",
  img:"sp2l",
  images:["/images/products/sp2l.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant SP2L Ultimate Strategy",fa:"استراتژی نهایی SP2L ماه‌کوانت"},
  tag:{en:"TradingView Strategy · FVG",fa:"استراتژی تریدینگ‌ویو · FVG"},
  tagline:{
    en:"A Fair Value Gap system with second-entry discipline: it waits for the retest instead of chasing the first thrust, filters weak imbalances with ATR, and exits in three measured take-profit levels.",
    fa:"یک سیستم شکافِ ارزشِ منصفانه با انضبطِ ورود دوم: به‌جای دویدنِ پشتِ حرکتِ اول منتظرِ بازتست می‌ماند، عدم‌تعادل‌های ضعیف را با ATR فیلتر می‌کند، و در سه حدِ سودِ اندازه‌گیری‌شده خارج می‌شود."
  },
  price:null,
  features:[
    {en:"<b>Fair Value Gap detection</b> — spots the three-candle imbalance the market consistently returns to fill.",fa:"<b>تشخیص شکافِ ارزشِ منصفانه</b> — عدم‌تعادلِ سه‌کندلی را که بازار پیوسته برای پرکردنش برمی‌گردد شناسایی می‌کند."},
    {en:"<b>Second-entry discipline</b> — enters on the retest of the gap, never on the impulsive first touch.",fa:"<b>انضبطِ ورودِ دوم</b> — روی بازتستِ شکاف وارد می‌شود، هرگز روی اولین لمسِ تکانه‌ای."},
    {en:"<b>ATR strength filter</b> — the move that created the gap must clear a volatility threshold, killing shallow imbalances.",fa:"<b>فیلترِ قدرتِ ATR</b> — حرکتی که شکاف را ساخته باید از آستانه‌ی نوسان رد شود، و عدم‌تعادل‌های سطحی کشته می‌شوند."},
    {en:"<b>Three TP levels + visual R:R boxes</b> — 1:1, 1:2, 1:3 drawn on the chart before you click.",fa:"<b>سه سطحِ حدِ سود + جعبه‌هایِ بصریِ R:R</b> — ۱:۱، ۱:۲، ۱:۳ پیش از کلیک روی چارت رسم می‌شوند."}
  ],
  how:[
    {h:{en:"Let the gaps print",fa:"بگذار شکاف‌ها چاپ شوند"},p:{en:"The strategy marks every qualifying Fair Value Gap as it forms — an imbalance wide enough to matter, small enough to trade.",fa:"استراتژی هر شکافِ واجدِ شرایط را همان‌طور که شکل می‌گیرد علامت می‌زند — عدم‌تعادلی آن‌قدر پهن که مهم باشد، آن‌قدر تنگ که قابلِ معامله."}},
    {h:{en:"Wait for the return",fa:"منتظرِ بازگشت باش"},p:{en:"No entry on the first thrust. The market must come back into the gap — that retest is where the second, higher-quality entry forms.",fa:"ورودی روی حرکتِ اول نیست. بازار باید به داخلِ شکاف برگردد — همان بازتست جایی است که ورودِ دومِ باکیفیت‌تر شکل می‌گیرد."}},
    {h:{en:"Confirm with the ATR filter",fa:"با فیلترِ ATR تأیید کن"},p:{en:"The impulse that created the gap is measured against live volatility. Shallow gaps from quiet markets are rejected automatically.",fa:"تکانه‌ای که شکاف را ساخته نسبت به نوسانِ زنده سنجیده می‌شود. شکاف‌های سطحیِ بازارهای آرام خودکار رد می‌شوند."}},
    {h:{en:"Scale out across three levels",fa:"در سه سطح پله‌ای خارج شو"},p:{en:"TP1 banks the trade at 1:1, TP2 rides the extension, TP3 holds the runner. Partial exits turn one good read into a graded result.",fa:"حدِ سودِ اول معامله را در ۱:۱ bank می‌کند، دومی امتداد را سوار می‌شود، سومی دونده را نگه می‌دارد. خروجِ پله‌ای یک خوانشِ خوب را به نتیجه‌ی درجه‌بندی‌شده تبدیل می‌کند."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Type",fa:"نوع"},{en:"Backtestable strategy",fa:"استراتژی قابلِ بک‌تست"}],
    [{en:"Concept",fa:"مفهوم"},{en:"Fair Value Gap, second entry",fa:"شکافِ ارزشِ منصفانه، ورودِ دوم"}],
    [{en:"Filter",fa:"فیلتر"},{en:"ATR-based impulse strength",fa:"قدرتِ تکانه مبتنی بر ATR"}],
    [{en:"Exits",fa:"خروج‌ها"},{en:"3 TP levels (1:1, 1:2, 1:3)",fa:"۳ سطحِ حدِ سود (۱:۱، ۱:۲، ۱:۳)"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"What a Fair Value Gap actually is",fa:"یک شکافِ ارزشِ منصفانه واقعاٌ چیست"},
     p:{en:"When price moves so violently in one direction that only one side of the market gets to trade, the three-candle sequence leaves a gap — an imbalance where buyers or sellers were never given a fair chance. Markets abhor unfair pricing, so they return to fill it. The gap is not a drawing convention; it is a footprint of an auction that did not complete.",fa:"وقتی قیمت آن‌قدر خشن در یک جهت حرکت می‌کند که فقط یک طرفِ بازار فرصتِ معامله پیدا می‌کند، دنباله‌ی سه‌کندلی یک شکاف به‌جا می‌گذارد — عدم‌تعادلی که در آن خریداران یا فروشندگان هرگز شانسِ منصفانه نگرفتند. بازارها از قیمت‌گذاریِ ناعادلانه بیزارند، پس برای پرکردنش برمی‌گردند. شکاف یک قراردادِ رسم‌کردن نیست؛ ردپای یک Auction است که کامل نشد."}},
    {h:{en:"Why the first touch is a trap",fa:"چرا لمسِ اول تله است"},
     p:{en:"The initial thrust into a gap is the move that traps late chasers — it looks like continuation and often is distribution. Smart money lets the crowd commit, then engineers the retest and enters with the market's second thought. SP2L automates exactly that patience: no first-touch entries, ever.",fa:"تکانه‌ی اولیه به داخلِ شکاف همان حرکتی است که دیر‌آمدن‌ها را به دام می‌اندازد — شبیه ادامه‌ی روند به‌نظر می‌رسد و اغلب توزیع است. پولِ هوشمند می‌گذارد جمعیت متعهد شود، سپس بازتست را مهندسی می‌کند و با فکرِ دومِ بازار وارد می‌شود. SP2L دقیقاً همین صبر را خودکار می‌کند: بدونِ ورودِ لمسِ اول، هرگز."}}
  ],
  example:{title:{en:"EURUSD bullish FVG, second entry",fa:"EURUSD شکافِ صعودی، ورودِ دوم"},rows:[
    [{en:"Impulse",fa:"تکانه"},{en:"Strong rally creates gap 1.0850–1.0862",fa:"رالیِ قوی شکافِ 1.0850–1.0862 را می‌سازد"}],
    [{en:"ATR check",fa:"بررسی ATR"},{en:"Impulse clears the volatility threshold",fa:"تکانه از آستانه‌ی نوسان رد می‌شود"}],
    [{en:"Retest",fa:"بازتست"},{en:"Price returns to 1.0858 inside the gap",fa:"قیمت به 1.0858 داخلِ شکاف بازمی‌گردد"}],
    [{en:"Entry",fa:"ورود"},{en:"Long at the retest · SL below the gap",fa:"لانگ روی بازتست · حد ضرر زیرِ شکاف"}],
    [{en:"Exits",fa:"خروج‌ها"},{en:"TP1 1:1 · TP2 1:2 · TP3 1:3",fa:"حدِ سود ۱ در ۱:۱ · ۲ در ۱:۲ · ۳ در ۱:۳"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/nhyHHJmD-MAHQuant-IND-SP2L-Ultimate-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/nhyHHJmD-MAHQuant-IND-SP2L-Ultimate-v1-0/"}],
  guide:null,
  faq:[
    {q:{en:"Is this a strategy or an indicator?",fa:"این استراتژی است یا اندیکاتور؟"},a:{en:"A full strategy — it is backtestable on TradingView with real entry and exit statistics, not just drawings.",fa:"یک استراتژیِ کامل — روی تریدینگ‌ویو با آمارِ واقعیِ ورود و خروج قابلِ بک‌تست است، نه فقط رسم."}},
    {q:{en:"Which timeframe suits it best?",fa:"کدام تایم‌فریم برایش بهتر است؟"},a:{en:"M15 to H1 is the sweet spot: enough impulses to trade, enough structure for the ATR filter to mean something.",fa:"M15 تا H1 نقطه‌ی طلایی است: تکانه‌ی کافی برای معامله، ساختارِ کافی برای اینکه فیلترِ ATR معنا داشته باشد."}},
    {q:{en:"Do the gap markings repaint?",fa:"آیا علامت‌گذاریِ شکاف‌ها بازطراحی می‌شود؟"},a:{en:"No — a gap is confirmed when its third candle closes and stays fixed on the chart thereafter.",fa:"خیر — یک شکاف وقتی تأیید می‌شود که کندلِ سومش بسته شود و پس از آن روی چارت ثابت می‌ماند."}}
  ]
};

/* ═══ ۱۰. دستیار زمان‌بندی هوشمند ═══ */
PCONTENT["smart-timing"] = {
  icon:"clock",
  img:"smart-timing",
  images:["/images/products/smart-timing.png"],
  badge:{en:"FREE",fa:"رایگان"},
  badgeKind:"free",
  name:{en:"MAHQuant Smart Timing Assistant",fa:"دستیار زمان‌بندی هوشمند ماه‌کوانت"},
  tag:{en:"MT5 Panel",fa:"پنل MT5"},
  tagline:{
    en:"A multi-timeframe decision panel that scores how much M5, M15, H1 and H4 agree — and counts down to the exact second each frame closes, so your entries land with the market's rhythm instead of against it.",
    fa:"پنلِ تصمیم‌گیریِ چندتایم‌فریمی که امتیازِ توافقِ M5، M15، H1 و H4 را می‌دهد — و تا ثانیه‌ی دقیقِ بسته‌شدنِ هر قاب شمارش معکوس می‌کند، تا ورودهایت با ریتمِ بازار بنشیند نه علیه‌اش."
  },
  price:null,
  features:[
    {en:"<b>Four-frame live alignment</b> — M5, M15, H1 and H4 (all configurable) voted and scored in real time.",fa:"<b>هم‌راستاییِ زنده‌ی چهار قاب</b> — M5، M15، H1 و H4 (همه قابلِ تنظیم) رأی‌گیری و امتیازدهی لحظه‌ای."},
    {en:"<b>Candle countdown</b> — seconds to bar close on every frame, so you know exactly when a decision window opens.",fa:"<b>شمارش معکوسِ کندل</b> — ثانیه‌ها تا بسته‌شدنِ میله روی هر قاب، پس دقیقاً می‌دانی پنجره‌ی تصمیم کی باز می‌شود."},
    {en:"<b>Alignment score 0–100</b> — one number that tells you how much the frames agree; above 70 is the entry zone.",fa:"<b>امتیازِ هم‌راستایی ۰–۱۰۰</b> — یک عدد که میزانِ توافقِ قاب‌ها را می‌گوید؛ بالای ۷۰ ناحیه‌ی ورود است."},
    {en:"<b>One panel, zero clutter</b> — the information you need, nothing you don't; no chart objects at all.",fa:"<b>یک پنل، بدونِ شلوغی</b> — اطلاعاتی که لازم داری، نه چیزی که لازم نداری؛ بدونِ هیچ شیءِ چارتی."}
  ],
  how:[
    {h:{en:"Attach to your working chart",fa:"به چارتِ کاری‌ات وصل کن"},p:{en:"Drop the panel on the symbol you trade. It reads all four frames from a single attachment — no need to open four charts.",fa:"پنل را روی نمادی که معامله می‌کنی بینداز. هر چهار قاب را از یک اتصال می‌خواند — لازم نیست چهار چارت باز کنی."}},
    {h:{en:"Set the frame stack",fa:"چیدمانِ قاب‌ها را تنظیم کن"},p:{en:"Defaults are M5/M15/H1/H4. Traders holding hours can shift up a frame; day traders can keep the default.",fa:"پیش‌فرض M5/M15/H1/H4 است. نگهدارنده‌های چندساعته می‌توانند یک قاب بالا بروند؛ دی‌تردرها پیش‌فرض را نگه دارند."}},
    {h:{en:"Wait for the score to climb",fa:"منتظرِ بالا رفتنِ امتیاز باش"},p:{en:"Each frame votes bull, bear or neutral from its own momentum. The score is weighted agreement — let it cross 70 before you even consider an entry.",fa:"هر قاب از مومنتومِ خودش رأیِ صعودی، نزولی یا خنثی می‌دهد. امتیاز توافقِ وزن‌دار است — بگذار از ۷۰ رد شود پیش از آنکه حتی به ورود فکر کنی."}},
    {h:{en:"Enter on countdown zero",fa:"روی صفرِ شمارش معکوس وارد شو"},p:{en:"The lowest-noise moment is the bar close itself. Entering at zero means your stop sits behind a confirmed structure, not a forming one.",fa:"کم‌نویزترین لحظه خودِ بسته‌شدنِ میله است. ورود روی صفر یعنی استاپت پشتِ یک ساختارِ تأییدشده می‌نشیند نه در‌حال‌شکل."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"Type",fa:"نوع"},{en:"Manual decision panel",fa:"پنلِ تصمیم‌گیریِ دستی"}],
    [{en:"Frames",fa:"قاب‌ها"},{en:"4 configurable (default M5/M15/H1/H4)",fa:"۴ قابلِ تنظیم (پیش‌فرض M5/M15/H1/H4)"}],
    [{en:"Score",fa:"امتیاز"},{en:"0–100 weighted alignment",fa:"۰ تا ۱۰۰ هم‌راستاییِ وزن‌دار"}],
    [{en:"License",fa:"لایسنس"},{en:"Free — locked to e-mail and MT5 account",fa:"رایگان — قفل به ایمیل و حساب MT5"}],
    [{en:"Delivery",fa:"تحویل"},{en:"Instant e-mail",fa:"ایمیلِ آنی"}]
  ]},
  sections:[
    {h:{en:"Timing is the second skill",fa:"زمان‌بندی مهارتِ دوم است"},
     p:{en:"A strategy gets you a valid setup; timing gets you a valid price. Walk through any losing trader's journal and you find good setups entered at bad moments — the pullback not yet finished, the frame not yet agreed. Smart Timing isolates that exact failure and fixes it with a number and a countdown.",fa:"استراتژی به تو یک ستاپِ معتبر می‌دهد؛ زمان‌بندی یک قیمتِ معتبر. از دفترِ هر معامله‌گرِ بازنده بگذر و ستاپ‌های خوبی را پیدا کن که در لحظه‌های بد وارد شده‌اند — پولبک هنوز تمام نشده، قاب هنوز توافق نکرده. زمان‌بندی هوشمند دقیقاً همان شکست را جدا می‌کند و با یک عدد و یک شمارش معکوس اصلاحش می‌کند."}},
    {h:{en:"How the alignment score works",fa:"امتیازِ هم‌راستایی چگونه کار می‌کند"},
     p:{en:"Each frame independently votes bull, bear or neutral from its own momentum reading. The score weights the larger frames more heavily — H4 agreement is worth more than M5 enthusiasm — and outputs a single 0–100 number. You are not reading four indicators; you are reading one verdict.",fa:"هر قاب مستقل از خوانشِ مومنتومِ خودش رأیِ صعودی، نزولی یا خنثی می‌دهد. امتیاز به قاب‌های بزرگ‌تر وزنِ بیشتری می‌دهد — توافقِ H4 ارزشمندتر از شورِ M5 است — و یک عددِ ۰ تا ۱۰۰ بیرون می‌دهد. تو چهار اندیکاتور نمی‌خوانی؛ یک حکم می‌خوانی."}}
  ],
  example:{title:{en:"Gold — 82 and climbing",fa:"طلا — ۸۲ و رو به بالا"},rows:[
    [{en:"H4",fa:"H4"},{en:"Bullish momentum",fa:"مومنتوم صعودی"}],
    [{en:"H1",fa:"H1"},{en:"Bullish, pullback ending",fa:"صعودی، پولبک در حال پایان"}],
    [{en:"M15",fa:"M15"},{en:"Turning up from the low",fa:"از کف رو به بالا می‌چرخد"}],
    [{en:"M5",fa:"M5"},{en:"Confirmed higher low",fa:"کفِ بالاترِ تأییدشده"}],
    [{en:"Verdict",fa:"حکم"},{en:"Score 82 · enter at M5 countdown zero",fa:"امتیاز ۸۲ · ورود روی صفرِ شمارش معکوسِ M5"}]
  ]},
  videos:[],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/free-smart-timing.html"}],
  guide:null,
  faq:[
    {q:{en:"Does it place trades automatically?",fa:"آیا خودکار معامله باز می‌کند؟"},a:{en:"No — it is a decision panel. Every entry is your click; the tool only tells you when the frames agree.",fa:"خیر — یک پنلِ تصمیم است. هر ورود کلیکِ خودت است؛ ابزار فقط می‌گوید کی قاب‌ها توافق دارند."}},
    {q:{en:"Why weight the larger frames?",fa:"چرا قاب‌های بزرگ‌تر وزن دارند؟"},a:{en:"Because H4 momentum outlasts M5 noise. Weighting prevents a five-minute spike from outvoting a four-hour trend.",fa:"چون مومنتومِ H4 از نویزِ M5 بادوام‌تر است. وزن‌دهندی می‌کند که یک جهشِ پنج‌دقیقه‌ای بر یک روندِ چهارساعته رأی نیاورد."}},
    {q:{en:"Can I use it on any symbol?",fa:"روی هر نمادی می‌توانم استفاده‌اش کنم؟"},a:{en:"Yes — it reads whatever chart you attach it to, and the frame stack is fully configurable per symbol.",fa:"بله — هر چارتی که وصلش کنی می‌خواند، و چیدمانِ قاب‌ها برای هر نماد کاملاٌ قابلِ تنظیم است."}}
  ]
};

})();
