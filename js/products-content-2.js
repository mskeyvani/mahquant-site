/* محتوای غنی — گروه ۲ از ۳ (چهار محصول پولی) — جایگزینِ کاملِ نسخه‌ی لاغر */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

/* ═══ ۱۱. رینبو MAHQuant (MT5 · پولی) ═══ */
PCONTENT["rainbow"] = {
  icon:"rainbow",
  img:"rainbow",
  images:["/images/products/rainbow.png"],
  badge:{en:"Lifetime License",fa:"لایسنس مادام‌العمر"},
  badgeKind:"paid",
  name:{en:"MAHQuant Rainbow",fa:"رینبو ماه‌کوانت"},
  tag:{en:"MT5 Expert Advisor",fa:"اکسپرت MT5"},
  tagline:{
    en:"An automated trend-following advisor that trades only when the H1, H4 and daily EMAs agree — with account-locked licensing and risk sizing that scales with your equity.",
    fa:"یک اکسپرت خودکارِ دنبال‌کننده‌ی روند که فقط وقتی EMAهای H1، H4 و روزانه هم‌راستا شوند معامله می‌کند — با لایسنس قفل‌شده به حساب و حجم‌دهی که با موجودی شما مقیاس می‌شود."
  },
  price:{en:"$79 lifetime",fa:"۷۹ دلار مادام‌العمر"},
  priceNum:"79",
  features:[
    {en:"<b>Triple-EMA confluence</b> — a trade needs H1, H4 and D1 aligned before a single lot is opened, so it never fights a mixed market.",fa:"<b>هم‌راستایی سه‌گانه‌ی EMA</b> — یک معامله نیاز دارد H1، H4 و D1 هم‌راستا باشند پیش از آنکه حتی یک لات باز شود، پس هرگز با بازارِ دوگانه نمی‌جنگد."},
    {en:"<b>Equity-scaled position sizing</b> — risk is a percent of your account, recalculated on every trade, so a growing balance trades bigger and a shrinking one trades safer.",fa:"<b>حجم‌دهی مقیاس‌شده با موجودی</b> — ریسک درصدی از حساب است و در هر معامله دوباره محاسبه می‌شود، پس حسابِ رشدکرده بزرگ‌تر و حسابِ کوچک‌شده امن‌تر معامله می‌کند."},
    {en:"<b>Automatic trailing stop</b> — as the trend extends, the stop follows and locks the gain without your attention.",fa:"<b>تریلینگ استاپ خودکار</b> — با کش‌آمدن روند، استاپ همراه می‌آید و سود را بدون توجه شما قفل می‌کند."},
    {en:"<b>Account-locked lifetime license</b> — one payment, one MT5 account, unlimited updates forever.",fa:"<b>لایسنس مادام‌العمر قفل‌شده به حساب</b> — یک پرداخت، یک حساب MT5، آپدیت نامحدود برای همیشه."},
    {en:"<b>News and session guards</b> — configurable switches to stand aside during high-impact releases and dead hours.",fa:"<b>گاردهای خبر و سشن</b> — کلیدهای قابل‌تنظیم برای کنار ایستادن در زمان اخبار پراهمیت و ساعات مرده."}
  ],
  how:[
    {h:{en:"Install on a demo chart first",fa:"اول روی چارت دمو نصب کن"},p:{en:"Attach the advisor to any symbol chart. It reads your account currency, leverage and equity, then shows its current confluence state on the panel.",fa:"اکسپرت را روی هر چارت نمادی بینداز. ارز حساب، اهرم و موجودی را می‌خواند، سپس وضعیت هم‌راستایی فعلی‌اش را روی پنل نشان می‌دهد."}},
    {h:{en:"Set risk and the EMA stack",fa:"ریسک و چیدمان EMA را تنظیم کن"},p:{en:"Choose your risk percent per trade and the three EMA periods. Defaults are tuned for swing trading; tighten them for faster markets.",fa:"درصد ریسک هر معامله و دوره‌های سه EMA را انتخاب کن. پیش‌فرض‌ها برای سوینگ تنظیم شده‌اند؛ برای بازارهای سریع‌تر آن‌ها را تنگ‌تر کن."}},
    {h:{en:"Let the confluence decide",fa:"بگذار هم‌راستایی تصمیم بگیرد"},p:{en:"The advisor stays flat until all three frames point the same way. When they align, it opens with a computed stop and begins trailing.",fa:"اکسپرت تا وقتی هر سه قاب یک جهت نشان ندهند بی‌پوزیشن می‌ماند. وقتی هم‌راستا شدند، با استاپ محاسبه‌شده باز می‌شود و تریلینگ را شروع می‌کند."}},
    {h:{en:"Review the journal",fa:"ژورنال را مرور کن"},p:{en:"Every entry, exit and trailing adjustment is logged, so after a week you can see exactly which conditions produced your winners.",fa:"هر ورود، خروج و تنظیم تریلینگ ثبت می‌شود، پس بعد از یک هفته دقیقاً می‌بینی کدام شرایط برنده‌هایت را ساخته."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"Mode",fa:"حالت"},{en:"Fully automated (EA)",fa:"کاملاً خودکار (اکسپرت)"}],
    [{en:"Strategy",fa:"استراتژی"},{en:"Multi-timeframe EMA trend following",fa:"دنبال‌کردن روند با EMA چندتایم‌فریمی"}],
    [{en:"Markets",fa:"بازارها"},{en:"FX majors, gold, indices, crypto",fa:"فارکس اصلی، طلا، شاخص‌ها، کریپتو"}],
    [{en:"License",fa:"لایسنس"},{en:"Lifetime — locked to MT5 account number",fa:"مادام‌العمر — قفل به شماره حساب MT5"}],
    [{en:"Updates",fa:"آپدیت‌ها"},{en:"Free forever",fa:"برای همیشه رایگان"}],
    [{en:"Delivery",fa:"تحویل"},{en:"Instant e-mail after USDT payment",fa:"ایمیل آنی پس از پرداخت USDT"}]
  ]},
  sections:[
    {h:{en:"Why three timeframes, not one",fa:"چرا سه تایم‌فریم، نه یکی"},
     p:{en:"A single-EMA system is whipsawed by every pullback. Requiring H1, H4 and D1 to agree means Rainbow only trades the moves that the larger structure is already supporting — fewer trades, but each one carried by three layers of momentum instead of one.",fa:"یک سیستم تک‌EMA با هر پولبکی شلاق می‌خورد. نیاز به توافق H1، H4 و D1 یعنی رینبو فقط حرکت‌هایی را معامله می‌کند که ساختارِ بزرگ‌تر همین حالا پشتیبانی‌شان می‌کند — معاملات کمتر، ولی هر کدام حمل‌شده توسط سه لایه مومنتوم به‌جای یکی."}},
    {h:{en:"What the account lock protects",fa:"قفلِ حساب از چه محافظت می‌کند"},
     p:{en:"The license binds to your MT5 account number, not a device or an e-mail alone. That means the advisor cannot be shared, resold or run by strangers on your behalf — and it guarantees that every update you receive is built and tested against the same environment you trade in.",fa:"لایسنس به شماره حساب MT5 شما بسته می‌شود، نه فقط یک دستگاه یا یک ایمیل. یعنی اکسپرت قابل اشتراک، فروش مجدد یا اجرا توسط غریبه‌ها از طرف شما نیست — و تضمین می‌کند هر آپدیتی که می‌گیری علیه همان محیطی ساخته و تست شده که در آن معامله می‌کنی."}},
    {h:{en:"Test it the right way",fa:"آن را درست تست کن"},
     p:{en:"Run Rainbow on a demo account for at least two weeks before any real money. Trend systems need a full market phase to show their character — a week of chop tells you nothing, two weeks tell you everything.",fa:"رینبو را دستِ‌کم دو هفته روی حساب دمو اجرا کن پیش از هر پول واقعی. سیستم‌های روند به یک فاز کامل بازار نیاز دارند تا شخصیتشان را نشان دهند — یک هفته نوسان چیزی نمی‌گوید، دو هفته همه‌چیز."}}
  ],
  example:{title:{en:"A trend captured, not chased",fa:"روندی گرفته‌شده، نه دنبال‌شده"},rows:[
    [{en:"Condition",fa:"شرط"},{en:"H1, H4 and D1 EMAs all bullish",fa:"EMAهای H1، H4 و D1 همه صعودی"}],
    [{en:"Entry",fa:"ورود"},{en:"Opened automatically on alignment",fa:"خودکار روی هم‌راستایی باز شد"}],
    [{en:"Risk",fa:"ریسک"},{en:"1% of equity, lot computed from stop distance",fa:"۱٪ موجودی، لات از فاصله‌ی استاپ محاسبه شد"}],
    [{en:"Management",fa:"مدیریت"},{en:"Trailing stop followed the trend",fa:"تریلینگ استاپ روند را دنبال کرد"}],
    [{en:"Exit",fa:"خروج"},{en:"Closed when H1 broke structure",fa:"با شکست ساختارِ H1 بسته شد"}]
  ]},
  videos:[
    {lang:"fa",yt:"37DMgdAs2TQ",en:"Product tour (Persian)",fa:"گشت محصول"},
    {lang:"en",yt:"lm7AwDqpGdo",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[
    {kind:"gold",en:"Get lifetime license →",fa:"دریافت لایسنس مادام‌العمر ←",href:"/purchase.html?product=rainbow&plan=lifetime"}
  ],
  guide:null,
  faq:[
    {q:{en:"Does it need VPS?",fa:"آیا به VPS نیاز دارد؟"},a:{en:"For 24-hour automation, yes — a low-latency VPS keeps the advisor running when your machine is off. It works fine on a desktop for part-time trading.",fa:"برای اتوماسیون ۲۴ ساعته بله — یک VPS با تأخیر کم اکسپرت را وقتی دستگاه شما خاموش است زنده نگه می‌دارد. برای معامله‌ی پاره‌وقت روی دسکتاپ هم خوب کار می‌کند."}},
    {q:{en:"Can I change the risk percent?",fa:"می‌توانم درصد ریسک را عوض کنم؟"},a:{en:"Yes — it is an input. We recommend starting at 0.5% to 1% and only raising it after you have seen a full cycle of results.",fa:"بله — یک ورودی است. توصیه می‌کنیم از ۰.۵٪ تا ۱٪ شروع کنید و فقط بعد از دیدن یک چرخه کامل نتایج آن را بالا ببرید."}},
    {q:{en:"What happens if the trend reverses sharply?",fa:"اگر روند ناگهان برگردد چه می‌شود؟"},a:{en:"The trailing stop and the per-trade stop cap the damage; the account-scaled sizing means no single reversal can threaten the whole balance.",fa:"تریلینگ استاپ و استاپ هر معامله ضرر را سقف می‌زنند؛ حجم‌دهی مقیاس‌شده با حساب یعنی هیچ بازگشتِ تکی نمی‌تواند کل موجودی را تهدید کند."}},
    {q:{en:"Is the license transferable?",fa:"آیا لایسنس قابل انتقال است؟"},a:{en:"No. It is bound to the MT5 account number entered at checkout, which is why we ask you to double-check that number before paying.",fa:"خیر. به شماره حساب MT5 واردشده در چک‌اوت بسته می‌شود، و به همین دلیل از شما می‌خواهیم آن شماره را پیش از پرداخت دوباره بررسی کنید."}}
  ]
};

/* ═══ ۱۲. سیگنال‌های TrailEdge (MT5 · پولی) ═══ */
PCONTENT["trailedge"] = {
  icon:"edge",
  img:"trailedge",
  images:["/images/products/trailedge.png"],
  badge:{en:"Lifetime License",fa:"لایسنس مادام‌العمر"},
  badgeKind:"paid",
  name:{en:"MAHQuant TrailEdge Signals",fa:"سیگنال‌های TrailEdge ماه‌کوانت"},
  tag:{en:"MT5 Signal System",fa:"سیستم سیگنال MT5"},
  tagline:{
    en:"Real-time trend signals whose sensitivity is measured by live ATR, not fixed pips — so the system quiets down in chop and sharpens up when the market moves.",
    fa:"سیگنال‌های لحظه‌ای روند که حساسیتشان با ATR زنده سنجیده می‌شود نه پیپ ثابت — پس سیستم در نوسان بی‌حجم آرام می‌شود و وقتی بازار حرکت می‌کند تیز می‌شود."
  },
  price:{en:"$59 lifetime",fa:"۵۹ دلار مادام‌العمر"},
  priceNum:"59",
  features:[
    {en:"<b>ATR-measured sensitivity</b> — the trigger distance grows and shrinks with actual volatility, instead of a number you guessed once.",fa:"<b>حساسیت سنجیده‌شده با ATR</b> — فاصله‌ی ماشه با نوسان واقعی بزرگ و کوچک می‌شود، به‌جای عددی که یک‌بار حدس زده‌ای."},
    {en:"<b>Real-time BUY/SELL arrows</b> — signals print as they form, with pop-up and push alerts.",fa:"<b>فلش‌های BUY/SELL لحظه‌ای</b> — سیگنال‌ها همان‌طور که شکل می‌گیرند چاپ می‌شوند، با هشدار پنجره‌ای و اعلانی."},
    {en:"<b>Multi-symbol coverage</b> — attach to every chart in your watchlist under one license.",fa:"<b>پوشش چندنمادی</b> — زیر یک لایسنس به هر چارتِ دیده‌بانت وصل کن."},
    {en:"<b>Account-locked lifetime license</b> — one payment, permanent access, free updates.",fa:"<b>لایسنس مادام‌العمر قفل‌شده به حساب</b> — یک پرداخت، دسترسی همیشگی، آپدیت رایگان."}
  ],
  how:[
    {h:{en:"Attach and choose your ATR length",fa:"وصل کن و طول ATR را انتخاب کن"},p:{en:"Drop it on a chart and set the ATR period. Shorter reacts faster; longer filters harder. Pick what matches your holding time.",fa:"روی چارت بینداز و دوره‌ی ATR را تنظیم کن. کوتاه‌تر سریع‌تر واکنش می‌دهد؛ بلندتر سخت‌تر فیلتر می‌کند. هرکدام با زمان نگهداری‌ات جور است را بردار."}},
    {h:{en:"Set the multiplier",fa:"ضریب را تنظیم کن"},p:{en:"The multiplier decides how many ATRs of movement a signal needs. Higher means fewer, cleaner signals; lower means earlier, noisier ones.",fa:"ضریب تعیین می‌کند یک سیگنال به چند ATR حرکت نیاز دارد. بالاتر یعنی سیگنال‌های کمتر و تمیزتر؛ پایین‌تر یعنی زودتر و پرنویزتر."}},
    {h:{en:"Trade the arrow, manage the edge",fa:"فلش را معامله کن، لبه را مدیریت کن"},p:{en:"TrailEdge tells you when the trend has genuinely shifted. You decide size and exit — the tool gives timing, you give judgment.",fa:"TrailEdge به تو می‌گوید کی روند واقعاً چرخیده. حجم و خروج را خودت تصمیم می‌گیری — ابزار زمان‌بندی می‌دهد، شما قضاوت."}},
    {h:{en:"Compare against your journal",fa:"با ژورنالت مقایسه کن"},p:{en:"After two weeks, line up the printed signals with your own trades. You will see immediately whether the ATR settings suit your market.",fa:"بعد از دو هفته، سیگنال‌های چاپ‌شده را با معاملات خودت ردیف کن. فوراً می‌بینی آیا تنظیمات ATR با بازارت جور است یا نه."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"Mode",fa:"حالت"},{en:"Signal and alert system (manual execution)",fa:"سیستم سیگنال و هشدار (اجرای دستی)"}],
    [{en:"Engine",fa:"موتور"},{en:"ATR-adaptive trend detection",fa:"تشخیص روند با تطبیق ATR"}],
    [{en:"Markets",fa:"بازارها"},{en:"FX, gold, crypto, indices",fa:"فارکس، طلا، کریپتو، شاخص‌ها"}],
    [{en:"License",fa:"لایسنس"},{en:"Lifetime — locked to MT5 account number",fa:"مادام‌العمر — قفل به شماره حساب MT5"}],
    [{en:"Delivery",fa:"تحویل"},{en:"Instant e-mail after USDT payment",fa:"ایمیل آنی پس از پرداخت USDT"}]
  ]},
  sections:[
    {h:{en:"Why fixed pips fail",fa:"چرا پیپِ ثابت شکست می‌خورد"},
     p:{en:"A 20-pip trigger is perfect on a quiet Tuesday and useless on a news Friday. Fixed thresholds assume the market has one speed. TrailEdge refuses that assumption: it measures the market's current speed with ATR and sets its trigger relative to it, so the same settings survive both regimes.",fa:"یک ماشه‌ی ۲۰ پیپی سه‌شنبه‌ی آرام عالی است و جمعه‌ی خبری بی‌فایده. آستانه‌های ثابت فرض می‌کنند بازار یک سرعت دارد. TrailEdge این فرض را رد می‌کند: سرعت فعلی بازار را با ATR می‌سنجد و ماشه‌اش را نسبت به آن تنظیم می‌کند، پس همان تنظیمات از هر دو حالت جان سالم به در می‌برد."}},
    {h:{en:"Signals, not automation",fa:"سیگنال، نه اتوماسیون"},
     p:{en:"TrailEdge deliberately does not place trades. It is a timing layer for a trader who wants control of size and exit. That design choice keeps you accountable for every position while removing the hardest part — knowing when the trend has actually turned.",fa:"TrailEdge عمداً معامله باز نمی‌کند. یک لایه‌ی زمان‌بندی برای معامله‌گری است که کنترل حجم و خروج را می‌خواهد. این انتخابِ طراحی، شما را مسئول هر پوزیشن نگه می‌دارد و سخت‌ترین بخش را برمی‌دارد — دانستنِ اینکه روند واقعاً کی چرخیده."}}
  ],
  example:{title:{en:"Volatility changes, the edge adapts",fa:"نوسان عوض می‌شود، لبه سازگار می‌شود"},rows:[
    [{en:"Calm week",fa:"هفته‌ی آرام"},{en:"ATR small → tight trigger, early signals",fa:"ATR کوچک → ماشه‌ی تنگ، سیگنال‌های زود"}],
    [{en:"News week",fa:"هفته‌ی خبری"},{en:"ATR large → wide trigger, no whipsaw",fa:"ATR بزرگ → ماشه‌ی پهن، بدون شلاق"}],
    [{en:"Same settings",fa:"همان تنظیمات"},{en:"No re-tuning between regimes",fa:"بدون تنظیم مجدد بین حالت‌ها"}],
    [{en:"Result",fa:"نتیجه"},{en:"Fewer false trend calls overall",fa:"تعداد کمتر فراخوان‌های کاذبِ روند در مجموع"}]
  ]},
  videos:[
    {lang:"fa",yt:"1kjHhuNI4qo",en:"Product tour (Persian)",fa:"گشت محصول"},
    {lang:"en",yt:"O13ovhSklas",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[
    {kind:"gold",en:"Get lifetime license →",fa:"دریافت لایسنس مادام‌العمر ←",href:"/purchase.html?product=trailedge&plan=lifetime"}
  ],
  guide:null,
  faq:[
    {q:{en:"Does it trade for me?",fa:"آیا به‌جای من معامله می‌کند؟"},a:{en:"No. It is a signal system — you execute every trade yourself, which is exactly the point.",fa:"خیر. یک سیستم سیگنال است — هر معامله را خودت اجرا می‌کنی، و دقیقاً همین هدف است."}},
    {q:{en:"How is it different from a normal trend indicator?",fa:"فرقش با یک اندیکاتور روند معمولی چیست؟"},a:{en:"Normal indicators use fixed thresholds and break when volatility shifts. TrailEdge re-measures the market every bar, so one configuration works across calm and storm.",fa:"اندیکاتورهای معمولی از آستانه‌های ثابت استفاده می‌کنند و با تغییر نوسان می‌شکنند. TrailEdge هر میله بازار را دوباره می‌سنجد، پس یک پیکربندی در آرامش و طوفان کار می‌کند."}},
    {q:{en:"Which symbols suit it best?",fa:"کدام نمادها برایش بهترند؟"},a:{en:"Anything that trends: majors, gold, BTC, liquid indices. Range-bound symbols will produce fewer signals — by design.",fa:"هرچیز که روند دارد: اصلی‌ها، طلا، BTC، شاخص‌های پرمنطقه. نمادهای رِنج‌دار سیگنال کمتری می‌دهند — طبق طراحی."}}
  ]
};

/* ═══ ۱۳. وِیل سونار MAHQuant (پولی · لایو) ═══ */
PCONTENT["whale-sonar"] = {
  icon:"whale",
  img:"whale-sonar",
  images:["/images/products/whale-sonar.png"],
  badge:{en:"LIVE",fa:"زنده"},
  badgeKind:"paid",
  name:{en:"MAHQuant Whale Sonar",fa:"وِیل سونار ماه‌کوانت"},
  tag:{en:"Institutional Order Flow",fa:"جریان سفارش نهادی"},
  tagline:{
    en:"A proprietary engine that reads on-chain and order-flow footprints to reveal hidden liquidity, accumulation, and manipulation — so you trade with the smart money instead of against it.",
    fa:"یک موتور اختصاصی که ردپای آن‌چِین و جریان سفارش را می‌خواند تا نقدینگی پنهان، انباشت و دستکاری را آشکار کند — پس با پول هوشمند معامله می‌کنی نه علیه آن."
  },
  price:{en:"See plans",fa:"مشاهده پلن‌ها"},
  features:[
    {en:"<b>Real-time order flow</b> — see where large money is accumulating and distributing as it happens.",fa:"<b>جریان سفارش لحظه‌ای</b> — ببین پول بزرگ کجا انباشته و کجا پخش می‌کند، همان‌طور که اتفاق می‌افتد."},
    {en:"<b>Hidden liquidity detection</b> — surfaces iceberg orders and split positions that the tape hides.",fa:"<b>کشف نقدینگی پنهان</b> — سفارش‌های کوه‌یخی و پوزیشن‌های تقسیم‌شده‌ای که نوار قیمت پنهان می‌کند را بیرون می‌آورد."},
    {en:"<b>Manipulation flags</b> — marks stop hunts and liquidity sweeps before the move they precede.",fa:"<b>پرچم‌های دستکاری</b> — استاپ هانت‌ها و جاروهای نقدینگی را پیش از حرکتی که آن‌ها مقدمه‌اش هستند علامت می‌زند."},
    {en:"<b>On-chain footprint reading</b> — wallet-level accumulation tracked alongside exchange flow.",fa:"<b>خواندن ردپای آن‌چِین</b> — انباشت در سطح کیف‌پول در کنار جریان صرافی پایش می‌شود."},
    {en:"<b>Proprietary engine</b> — built from scratch by MAHQuant, not a repackaged public indicator.",fa:"<b>موتور اختصاصی</b> — از صفر توسط ماه‌کوانت ساخته شده، نه یک اندیکاتور عمومیِ بازبسته‌بندی‌شده."}
  ],
  how:[
    {h:{en:"Open the live dashboard",fa:"داشبورد زنده را باز کن"},p:{en:"Whale Sonar runs as a live system. The dashboard shows current flow pressure, accumulation zones and active manipulation flags in one view.",fa:"وِیل سونار به‌صورت سیستم زنده اجرا می‌شود. داشبورد فشار فعلی جریان، مناطق انباشت و پرچم‌های فعالِ دستکاری را در یک نما نشان می‌دهد."}},
    {h:{en:"Read the flow, not the candle",fa:"جریان را بخوان، نه کندل را"},p:{en:"A green candle tells you price rose. The flow tells you whether institutions were buying that rise or selling into it — the difference decides whether it continues.",fa:"یک کندل سبز می‌گوید قیمت بالا رفت. جریان می‌گوید نهادها آن صعود را می‌خریدند یا داخلش می‌فروختند — همین تفاوت تعیین می‌کند ادامه پیدا کند یا نه."}},
    {h:{en:"Watch for the sweep",fa:"مراقب جارو باش"},p:{en:"Before most real moves, liquidity is swept — stops are hunted below a clean low or above a clean high. The sonar flags that moment as the setup.",fa:"پیش از بیشتر حرکت‌های واقعی، نقدینگی جارو می‌شود — استاپ‌ها زیر یک کف تمیز یا بالای یک سقف تمیز شکار می‌شوند. سونار آن لحظه را به‌عنوان ستاپ علامت می‌زند."}},
    {h:{en:"Enter with the whale",fa:"با نهنگ وارد شو"},p:{en:"When accumulation and flow agree, the direction is no longer a guess. You join the side that already has the size behind it.",fa:"وقتی انباشت و جریان هم‌نظر شوند، جهت دیگر حدس نیست. شما به سمتی می‌پیوندی که حجم همین حالا پشتش است."}}
  ],
  specs:{rows:[
    [{en:"Type",fa:"نوع"},{en:"Live order-flow and on-chain system",fa:"سیستم زنده‌ی جریان سفارش و آن‌چِین"}],
    [{en:"Coverage",fa:"پوشش"},{en:"Major crypto pairs and exchange flow",fa:"جفت‌ارزهای اصلی کریپتو و جریان صرافی"}],
    [{en:"Interface",fa:"رابط"},{en:"Live dashboard with alerts",fa:"داشبورد زنده با هشدارها"}],
    [{en:"Plans",fa:"پلن‌ها"},{en:"Tiered subscriptions — see checkout",fa:"اشتراک‌های پله‌ای — مشاهده در چک‌اوت"}],
    [{en:"Trial",fa:"آزمون"},{en:"3-day free trial available",fa:"آزمون رایگان ۳ روزه در دسترس"}],
    [{en:"Languages",fa:"زبان‌ها"},{en:"English / Persian",fa:"انگلیسی / فارسی"}]
  ]},
  sections:[
    {h:{en:"Charts show price; sonar shows intent",fa:"چارت‌ها قیمت را نشان می‌دهند؛ سونار قصد را"},
     p:{en:"Every candle is the aftermath of orders already placed. Whale Sonar moves you one layer upstream: it reconstructs the order flow and wallet behaviour that produced the candle, so you see the cause instead of the scar. That is the entire edge — acting on the cause before the crowd reads the scar.",fa:"هر کندل پس‌ماندِ سفارش‌هایی است که همین حالا گذاشته شده‌اند. وِیل سونار شما را یک لایه بالادست می‌برد: جریان سفارش و رفتار کیف‌پول‌هایی که آن کندل را ساخته‌اند بازسازی می‌کند، پس علت را می‌بینی نه جای زخم را. همین کل لبه است — عمل کردن روی علت پیش از آنکه جمعیت جای زخم را بخواند."}},
    {h:{en:"What a liquidity sweep really is",fa:"جاروی نقدینگی واقعاً چیست"},
     p:{en:"Large players need counterparties to fill size, and the densest cluster of stop-losses sits just beyond obvious highs and lows. A sweep pushes price into that cluster, fills the institutional order, and reverses. Retail reads it as a breakout; the sonar reads it as the entry — and the difference is the trade.",fa:"بازیگران بزرگ برای پر کردن حجم به طرف‌حساب نیاز دارند، و متراکم‌ترین خوشه‌ی استاپ‌ها دقیقاً آن‌سوی سقف و کف‌های آشکار است. یک جارو قیمت را به آن خوشه فشار می‌دهد، سفارش نهادی را پر می‌کند و برمی‌گردد. خرد آن را شکست می‌خواند؛ سونار آن را ورود — و همین تفاوت، معامله است."}},
    {h:{en:"Why it is a system, not an indicator",fa:"چرا یک سیستم است نه یک اندیکاتور"},
     p:{en:"Order flow cannot be reduced to one line on a chart. Whale Sonar combines exchange flow, wallet accumulation and manipulation detection into a single live view, updated continuously. It is infrastructure you watch, not a formula you backtest once.",fa:"جریان سفارش به یک خط روی چارت قابل تقلیل نیست. وِیل سونار جریان صرافی، انباشت کیف‌پول و تشخیص دستکاری را در یک نمای زنده ترکیب می‌کند که پیوسته به‌روز می‌شود. این زیرساختی است که تماشا می‌کنی، نه فرمولی که یک‌بار بک‌تست کنی."}}
  ],
  example:{title:{en:"A sweep turned into a trend",fa:"جارویی که به روند تبدیل شد"},rows:[
    [{en:"Setup",fa:"ستاپ"},{en:"Clean low sitting above a dense stop cluster",fa:"کف تمیز بالای خوشه‌ی متراکم استاپ"}],
    [{en:"Sonar flag",fa:"پرچم سونار"},{en:"Liquidity sweep detected, flow absorbing",fa:"جاروی نقدینگی تشخیص داده شد، جریان در حال جذب"}],
    [{en:"Retail read",fa:"خوانش خرد"},{en:"Breakdown — shorts enter",fa:"شکست — شورت‌ها وارد می‌شوند"}],
    [{en:"Smart money",fa:"پول هوشمند"},{en:"Accumulating into the sweep",fa:"در حال انباشت داخل جارو"}],
    [{en:"Outcome",fa:"نتیجه"},{en:"Reversal into the real move",fa:"بازگشت به داخل حرکت واقعی"}]
  ]},
  videos:[
    {lang:"fa",yt:"-W5QWEmZ8mg",en:"Demo video 1 (Persian)",fa:"ویدیوی نمایش ۱"},
    {lang:"fa",yt:"Z2xmPuDnYH8",en:"Demo video 2 (Persian)",fa:"ویدیوی نمایش ۲"},
    {lang:"fa",yt:"_ifbuZO53M4",en:"Demo video 3 (Persian)",fa:"ویدیوی نمایش ۳"},
    {lang:"en",yt:"AzR9ZT8BpT4",en:"Demo video 1 (English)",fa:"ویدیوی نمایش ۱ (انگلیسی)"},
    {lang:"en",yt:"JJL8LN7CDf0",en:"Demo video 2 (English)",fa:"ویدیوی نمایش ۲ (انگلیسی)"},
    {lang:"en",yt:"2ehIIJfwiSU",en:"Demo video 3 (English)",fa:"ویدیوی نمایش ۳ (انگلیسی)"}
  ],
  ctas:[
    {kind:"gold",en:"See license plans →",fa:"مشاهده پلن‌های لایسنس ←",href:"/purchase.html?product=whalesonar"},
    {kind:"green",en:"Watch the live preview →",fa:"پیش‌نمایش زنده را ببین ←",href:"/sonar-preview.html"}
  ],
  guide:null,
  faq:[
    {q:{en:"Is there a free trial?",fa:"آیا آزمون رایگان دارد؟"},a:{en:"Yes — a 3-day free trial is offered at checkout so you can judge the flow reading before committing.",fa:"بله — یک آزمون رایگان ۳ روزه در چک‌اوت ارائه می‌شود تا پیش از تعهد، خوانش جریان را قضاوت کنی."}},
    {q:{en:"Does it guarantee profit?",fa:"آیا سود تضمین می‌کند؟"},a:{en:"No tool does. Whale Sonar reveals who is moving price; the decision, size and risk remain yours, and markets can always surprise.",fa:"هیچ ابزاری این کار را نمی‌کند. وِیل سونار نشان می‌دهد چه کسی قیمت را حرکت می‌دهد؛ تصمیم، حجم و ریسک مال شماست و بازارها همیشه می‌توانند غافلگیر کنند."}},
    {q:{en:"Which markets does it cover?",fa:"کدام بازارها را پوشش می‌دهد؟"},a:{en:"It is built around crypto order flow and on-chain accumulation on major pairs, where institutional footprints are readable.",fa:"حول جریان سفارش کریپتو و انباشت آن‌چِین روی جفت‌ارزهای اصلی ساخته شده، جایی که ردپای نهادی خوانا است."}},
    {q:{en:"Do I need to monitor it constantly?",fa:"آیا باید مدام زیر نظرش داشته باشم؟"},a:{en:"Alerts cover the important moments — sweeps, accumulation shifts and manipulation flags notify you, so you do not have to stare at the dashboard.",fa:"هشدارها لحظات مهم را پوشش می‌دهند — جاروها، چرخش‌های انباشت و پرچم‌های دستکاری به شما اطلاع می‌دهند، پس لازم نیست به داشبورد خیره بمانی."}}
  ]
};

/* ═══ ۱۴. سیستم معاملاتی بیت‌کوین (پولی · موتور DCA) ═══ */
PCONTENT["btc-system"] = {
  icon:"btc",
  img:"btc-system",
  images:["/images/products/btc-system.png"],
  badge:{en:"DCA Engine",fa:"موتور DCA"},
  badgeKind:"paid",
  name:{en:"MAHQuant BTC Trading System",fa:"سیستم معاملاتی بیت‌کوین ماه‌کوانت"},
  tag:{en:"Google Sheets Engine",fa:"موتور گوگل شیت"},
  tagline:{
    en:"Cycle-aware Bitcoin accumulation: one daily BUY, SELL or IDLE signal with an exact dollar amount sized to your budget — running entirely inside Google Sheets, no platform lock-in.",
    fa:"انباشت آگاه از سیکل بیت‌کوین: یک سیگنال روزانه BUY، SELL یا IDLE با مبلغ دلاری دقیق متناسب با بودجه‌ات — کاملاً داخل گوگل شیت اجرا می‌شود، بدون قفل پلتفرمی."
  },
  price:{en:"See plans",fa:"مشاهده پلن‌ها"},
  features:[
    {en:"<b>One action per day</b> — a single clear instruction: buy, sell, or wait. No second-guessing, no chart staring.",fa:"<b>یک اقدام در روز</b> — یک دستورِ واضح: بخر، بفروش یا صبر کن. بدون تردید، بدون خیره شدن به چارت."},
    {en:"<b>Exact dollar sizing</b> — every signal carries the amount to deploy, calculated from your daily budget.",fa:"<b>اندازه‌گیری دلاری دقیق</b> — هر سیگنال مبلغی برای تخصیص دارد که از بودجه‌ی روزانه‌ات محاسبه شده."},
    {en:"<b>4-year cycle awareness</b> — deploys heavier early in the cycle, idles when overheated, distributes in chunks near the top.",fa:"<b>آگاهی از سیکل ۴ ساله</b> — اوایل سیکل سنگین‌تر تخصیص می‌دهد، در گرایی بی‌کار می‌ماند و نزدیک سقف پله‌ای توزیع می‌کند."},
    {en:"<b>Runs in Google Sheets</b> — no VPS, no bot, no exchange API keys, nothing to install.",fa:"<b>داخل گوگل شیت اجرا می‌شود</b> — بدون VPS، بدون ربات، بدون کلید API صرافی، بدون چیزی برای نصب."},
    {en:"<b>Full audit trail</b> — every signal and every deployment is recorded, so your results are provable, not remembered.",fa:"<b>مسیر ممیزی کامل</b> — هر سیگنال و هر تخصیص ثبت می‌شود، پس نتایج شما قابل اثبات‌اند نه قابل یادآوری."}
  ],
  how:[
    {h:{en:"Enter your budget once",fa:"بودجه‌ات را یک‌بار وارد کن"},p:{en:"Set the amount you can commit daily. The engine converts every signal into a concrete dollar figure against that budget.",fa:"مبلغی که می‌توانی روزانه تخصیص دهی را تنظیم کن. موتور هر سیگنال را به یک رقم دلاری مشخص نسبت به آن بودجه تبدیل می‌کند."}},
    {h:{en:"Check the daily signal",fa:"سیگنال روزانه را بررسی کن"},p:{en:"Each day the sheet prints BUY, SELL or IDLE with its dollar amount. Three seconds of reading, then you act or skip.",fa:"هر روز شیت BUY، SELL یا IDLE را با مبلغ دلاری‌اش چاپ می‌کند. سه ثانیه خواندن، بعد عمل کن یا رد شو."}},
    {h:{en:"Deploy or distribute",fa:"تخصیص بده یا توزیع کن"},p:{en:"On BUY you deploy the shown amount. On SELL you release the scheduled chunk. On IDLE you do nothing — which is itself a decision the system made for you.",fa:"روی BUY مبلغ نمایش‌داده‌شده را تخصیص می‌دهی. روی SELL پله‌ی زمان‌بندی‌شده را آزاد می‌کنی. روی IDLE هیچ کاری نمی‌کنی — که خودش تصمیمی است که سیستم برایت گرفته."}},
    {h:{en:"Let the cycle do the thinking",fa:"بگذار سیکل فکر کند"},p:{en:"Position within the four-year cycle drives the aggression. You never decide when to be greedy; the engine already priced that in.",fa:"جایگاه در سیکل چهارساله تهاجم را هدایت می‌کند. هرگز خودت تصمیم نمی‌گیری کی حریص باشی؛ موتور همان را قیمت‌گذاری کرده."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"Google Sheets",fa:"گوگل شیت"}],
    [{en:"Asset",fa:"دارایی"},{en:"Bitcoin (BTC)",fa:"بیت‌کوین (BTC)"}],
    [{en:"Cadence",fa:"ریتم"},{en:"One signal per day",fa:"یک سیگنال در روز"}],
    [{en:"Logic",fa:"منطق"},{en:"Cycle-aware DCA with sized deployments",fa:"DCA آگاه از سیکل با تخصیص‌های اندازه‌گیری‌شده"}],
    [{en:"Requirements",fa:"نیازمندی‌ها"},{en:"A Google account and your budget number",fa:"یک حساب گوگل و رقم بودجه‌ات"}],
    [{en:"Plans",fa:"پلن‌ها"},{en:"Tiered — see checkout",fa:"پله‌ای — مشاهده در چک‌اوت"}]
  ]},
  sections:[
    {h:{en:"Blind DCA is a slow way to lose",fa:"DCA کورکورانه راه کُندی برای باختن است"},
     p:{en:"Classic dollar-cost averaging buys the same amount regardless of where the cycle sits — heavy at the top, timid at the bottom. The result is an average price that drifts toward the worst third of the range. Cycle awareness fixes the one variable that matters: how much you deploy, and when you stop.",fa:"میانگین‌گیری دلاری کلاسیک صرف‌نظر از جایگاه سیکل مقدار یکسانی می‌خرد — سنگین در سقف، ترسو در کف. نتیجه میانگین قیمتی است که به سمت بدترین یک‌سوم محدوده کشیده می‌شود. آگاهی از سیکل تنها متغیرِ مهم را اصلاح می‌کند: چقدر تخصیص می‌دهی و کی متوقف می‌شوی."}},
    {h:{en:"Why IDLE is a signal, not a gap",fa:"چرا IDLE یک سیگنال است نه یک فاصله"},
     p:{en:"Most systems only tell you to act. The discipline of waiting is worth as much as the discipline of buying, and harder to hold alone. An explicit IDLE removes the temptation to deploy because a day felt empty — the sheet decided, not your boredom.",fa:"بیشتر سیستم‌ها فقط می‌گویند عمل کن. انضبطِ صبرکردن به اندازه‌ی انضبطِ خریدن ارزش دارد و تنهایی نگه‌داشتنش سخت‌تر. یک IDLE صریح وسوسه‌ی تخصیص را به‌خاطر روزِ خالی از بین می‌برد — شیت تصمیم گرفت، نه بی‌حوصلگیِ شما."}},
    {h:{en:"Selling in chunks, not all at once",fa:"فروش پله‌ای، نه یک‌جا"},
     p:{en:"Nobody escapes at the exact top. Distributing across several SELL signals trades the fantasy of perfection for the reality of a strong average exit — the same principle that makes staged buying work, applied in reverse.",fa:"هیچ‌کس دقیقاً در سقف خارج نمی‌شود. توزیع بین چند سیگنال SELL، توهم کمال را با واقعیت یک خروجِ میانگینِ قوی عوض می‌کند — همان اصلی که خرید پله‌ای را جواب می‌دهد، معکوس‌شده."}}
  ],
  example:{title:{en:"One cycle, three phases",fa:"یک سیکل، سه فاز"},rows:[
    [{en:"Early cycle",fa:"اوایل سیکل"},{en:"BUY signals, larger dollar amounts",fa:"سیگنال‌های BUY، مبالغ دلاری بزرگ‌تر"}],
    [{en:"Overheated",fa:"گرایی"},{en:"IDLE days dominate, budget preserved",fa:"روزهای IDLE غالب، بودجه حفظ می‌شود"}],
    [{en:"Near top",fa:"نزدیک سقف"},{en:"SELL signals release chunks",fa:"سیگنال‌های SELL پله‌ها را آزاد می‌کنند"}],
    [{en:"Outcome",fa:"نتیجه"},{en:"Strong average entry, strong average exit",fa:"میانگین ورود قوی، میانگین خروج قوی"}]
  ]},
  videos:[
    {lang:"fa",yt:"BZ9o-SShG_Y",en:"Product tour (Persian)",fa:"گشت محصول"},
    {lang:"en",yt:"bf0QfhX7Mn8",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[
    {kind:"gold",en:"See license plans →",fa:"مشاهده پلن‌های لایسنس ←",href:"/purchase.html?product=mahquant"}
  ],
  guide:{en:"Read the full DCA guide →",fa:"راهنمای کامل DCA ←",href:"/guides/dca.html"},
  faq:[
    {q:{en:"Does it connect to my exchange?",fa:"آیا به صرافی من وصل می‌شود؟"},a:{en:"No. It never touches your funds or API keys. It produces a number and a direction; you place the trade yourself.",fa:"خیر. هرگز به وجوه یا کلیدهای API شما دست نمی‌زند. یک عدد و یک جهت تولید می‌کند؛ معامله را خودت باز می‌کنی."}},
    {q:{en:"What if I miss a day?",fa:"اگر یک روز را از دست بدهم چه؟"},a:{en:"The sheet keeps history, so you can see what was signalled and decide whether to catch up or stay on schedule. Discipline beats catching up.",fa:"شیت تاریخ را نگه می‌دارد، پس می‌بینی چه سیگنالی داده شده و تصمیم می‌گیری جبران کنی یا روی برنامه بمانی. انضباط بر جبران می‌چربد."}},
    {q:{en:"Is this financial advice?",fa:"این توصیه‌ی مالی است؟"},a:{en:"No. It is an educational, systematic tool for planning accumulation. All decisions and all risk are yours.",fa:"خیر. یک ابزار آموزشی و سیستماتیک برای برنامه‌ریزی انباشت است. همه‌ی تصمیمات و همه‌ی ریسک مال شماست."}},
    {q:{en:"Why Google Sheets and not an app?",fa:"چرا گوگل شیت و نه یک اپ؟"},a:{en:"Because transparency beats convenience here: you can read every formula, audit every signal, and nothing is hidden behind a black box or a subscription server.",fa:"چون شفافیت اینجا بر راحتی می‌چربد: می‌توانی هر فرمول را بخوانی، هر سیگنال را ممیزی کنی، و هیچ‌چیز پشت یک جعبه‌ی سیاه یا سرور اشتراکی پنهان نیست."}}
  ]
};

})();
