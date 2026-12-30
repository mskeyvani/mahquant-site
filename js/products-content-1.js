/* محتوای غنی — گروه ۱ از ۳ (پنج محصول اول) — بازنویسیِ کاملِ همان‌ها در فایل پایه */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

/* ═══ ۱. مدیر پوزیشن MAHQuant ═══ */
PCONTENT["position-manager"] = {
  icon:"panel",
  img:"position-manager",
  images:["/images/products/position-manager.png"],
  badge:{en:"FREE v20.2",fa:"رایگان نسخه ۲۰.۲"},
  badgeKind:"free",
  name:{en:"MAHQuant Position Manager",fa:"مدیر پوزیشن ماه‌کوانت"},
  tag:{en:"MT5 Panel",fa:"پنل MT5"},
  tagline:{
    en:"One panel to control every open position across every chart — with hard risk limits, one-click exits, a live P&L dashboard and a panic button that closes everything when the market turns against you.",
    fa:"یک پنل برای کنترل همه‌ی پوزیشن‌های باز روی همه‌ی چارت‌ها — با حدود سخت ریسک، خروج تک‌کلیک، داشبورد لحظه‌ای سود و زیان، و دکمه‌ی وحشت که در یک لحظه همه‌چیز را می‌بندد وقتی بازار علیه شما می‌چرخد."
  },
  price:null,
  features:[
    {en:"<b>Risk-based auto lot</b> — type your risk percent and the panel computes the exact lot size from your stop distance and account equity.",fa:"<b>لات خودکار بر پایه ریسک</b> — درصد ریسک را وارد کنید؛ پنل حجم دقیق را از فاصله‌ی حد ضرر و موجودی حساب محاسبه می‌کند."},
    {en:"<b>Draggable Entry / SL / TP lines</b> — draw your plan directly on the chart and adjust it by dragging, with live recalculation.",fa:"<b>خطوط قابل‌کشیدن ورود/حد ضرر/حد سود</b> — برنامه‌ات را روی چارت بکش و با درگ تنظیم کن، با محاسبه‌ی زنده."},
    {en:"<b>Global Stop Loss</b> — a portfolio-wide ceiling: when total floating loss hits your cap, every position closes at once.",fa:"<b>حد ضرر سراسری</b> — یک سقف برای کل پورتفو: وقتی ضرر شناور کل به حد رسید، همه‌ی پوزیشن‌ها یک‌جا بسته می‌شوند."},
    {en:"<b>Daily Loss Limit with chart line</b> — the day is over when the cap fires; a visible line keeps you honest.",fa:"<b>سقف ضرر روزانه با خط روی چارت</b> — با شلیک سقف، روز تمام است؛ یک خط دیدنی شما را منضبط نگه می‌دارد."},
    {en:"<b>Trailing stop + auto break-even</b> — profits lock themselves as price moves in your favor.",fa:"<b>تریلینگ استاپ + سربه‌سر خودکار</b> — با حرکت قیمت به نفع شما، سود خودبه‌خود قفل می‌شود."},
    {en:"<b>3-level partial exits + Half Close</b> — scale out in stages or close half with one click.",fa:"<b>خروج پله‌ای ۳ سطحی + بستن نصف</b> — مرحله‌ای خارج شوید یا با یک کلیک نصف را ببندید."}
  ],
  how:[
    {h:{en:"Install and attach",fa:"نصب و اتصال"},p:{en:"Drop the panel on any chart. It reads your account, balance and equity instantly and starts tracking every open position across all charts.",fa:"پنل را روی هر چارتی بیندازید. حساب، بالانس و موجودی را فوراً می‌خواند و ردپای همه‌ی پوزیشن‌های باز روی همه‌ی چارت‌ها را شروع می‌کند."}},
    {h:{en:"Set your hard limits once",fa:"حدود سخت را یک‌بار تعیین کنید"},p:{en:"Enter your risk percent, Global Stop, Total Risk cap and Daily Loss cap. These are rules, not suggestions — the panel enforces them whether you are watching or not.",fa:"درصد ریسک، حد ضرر سراسری، سقف ریسک کل و سقف ضرر روزانه را وارد کنید. این‌ها قانون‌اند نه پیشنهاد — پنل آن‌ها را چه ناظر باشید چه نباشید اعمال می‌کند."}},
    {h:{en:"Draw the trade",fa:"معامله را ترسیم کنید"},p:{en:"Drag the Entry, Stop Loss and Take-Profit lines on the chart. Lot size, risk and reward update live as you move them, so you see the math before you click.",fa:"خطوط ورود، حد ضرر و حد سود را روی چارت بکشید. لات، ریسک و ریوارد همان‌طور که حرکت می‌دهید زنده به‌روز می‌شوند، پس ریاضی را قبل از کلیک می‌بینید."}},
    {h:{en:"Manage or panic-close",fa:"مدیریت یا بستنِ وحشت‌زده"},p:{en:"Use trailing, break-even and partial exits to ride winners. If the market flips, the panic button closes everything in one action — no hunting across charts.",fa:"با تریلینگ، سربه‌سر و خروج پله‌ای برنده‌ها را برانید. اگر بازار برگشت، دکمه‌ی وحشت همه‌چیز را در یک اقدام می‌بندد — بدون گشتن بین چارت‌ها."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"Version",fa:"نسخه"},{en:"20.2",fa:"۲۰.۲"}],
    [{en:"Pages",fa:"صفحات"},{en:"5 coordinated pages + live trade dock",fa:"۵ صفحه‌ی هماهنگ + داک زنده معاملات"}],
    [{en:"License",fa:"لایسنس"},{en:"Free — locked to e-mail and MT5 account",fa:"رایگان — قفل به ایمیل و حساب MT5"}],
    [{en:"Languages",fa:"زبان‌ها"},{en:"English / Persian",fa:"انگلیسی / فارسی"}],
    [{en:"Delivery",fa:"تحویل"},{en:"Instant e-mail after payment",fa:"ایمیل آنی پس از پرداخت"}]
  ]},
  sections:[
    {h:{en:"Why professionals refuse to trade without it",fa:"چرا حرفه‌ای‌ها بدون آن معامله نمی‌کنند"},
     p:{en:"Five positions on five charts with five separate stop losses is not risk management — it is hoping with extra steps. The panel replaces hope with <b>portfolio-wide rules</b>: one Global Stop, one Total Risk cap, one Daily Loss cap, enforced automatically so a bad hour never becomes a bad month.",fa:"پنج پوزیشن روی پنج چارت با پنج حد ضرر جدا، مدیریت ریسک نیست — امیدواری با چند قدم اضافه است. پنل امید را با <b>قوانین سراسری</b> جای می‌زند: یک حد ضرر سراسری، یک سقف ریسک کل، یک سقف ضرر روزانه، خودکار اعمال می‌شوند تا یک ساعت بد هرگز به یک ماه بد تبدیل نشود."}},
    {h:{en:"The Global Stop, explained",fa:"حد ضرر سراسری، توضیح داده‌شده"},
     p:{en:"Floating P&L is the lie traders tell themselves: each position looks fine alone, but together they can bleed 5% in minutes. The Global Stop watches the <b>sum</b>, not the parts. When the total crosses your line, it closes everything and locks the day — the single most important safety net in the panel.",fa:"سود و زیان شناور دروغی است که معامله‌گران به خود می‌گویند: هر پوزیشن به‌تنهایی خوب به‌نظر می‌رسد، ولی با هم می‌توانند در دقایق ۵٪ را ببلعند. حد ضرر سراسری <b>مجموع</b> را می‌پاید نه اجزا را. وقتی کل از خط شما گذشت، همه را می‌بندد و روز را قفل می‌کند — مهم‌ترین تور ایمنی پنل."}},
    {h:{en:"Panic sell, on your terms",fa:"فروش وحشت، به شرط شما"},
     p:{en:"When news drops or a cascade begins, there is no time to click chart by chart. The panic button is a single, deliberate action that flattens the whole book instantly. It is independent of the automated limits, so you can pull it even before a cap fires.",fa:"وقتی خبری می‌آید یا آبشار شروع می‌شود، وقت کلیک چارت‌به‌چارت نیست. دکمه‌ی وحشت یک اقدامِ عمدی است که کل پوزیشن‌ها را یک‌جا صاف می‌کند. مستقل از محدودیت‌های خودکار است، پس می‌توانید حتی قبل از شلیک سقف آن را بکشید."}}
  ],
  example:{title:{en:"A losing hour, contained",fa:"یک ساعتِ ضررده، مهارشده"},rows:[
    [{en:"Open positions",fa:"پوزیشن‌های باز"},{en:"3 (EURUSD, XAUUSD, BTCUSD)",fa:"۳ (EURUSD، XAUUSD، BTCUSD)"}],
    [{en:"Daily Loss cap",fa:"سقف ضرر روز"},{en:"2% of equity",fa:"۲٪ موجودی"}],
    [{en:"What happened",fa:"چه شد"},{en:"All three turned red together",fa:"هر سه همزمان قرمز شدند"}],
    [{en:"Panel action",fa:"اقدام پنل"},{en:"Global Stop fired at the cap",fa:"حد سراسری روی سقف شلیک کرد"}],
    [{en:"Result",fa:"نتیجه"},{en:"Day locked at −2%, no revenge trades",fa:"روز روی −۲٪ قفل شد، بدون معامله‌ی انتقام"}]
  ]},
  videos:[
    {lang:"fa",yt:"jNVweLDXvgc",en:"Product tour (Persian)",fa:"گشت محصول"},
    {lang:"en",yt:"F-1wRm6P89o",en:"Product tour (English)",fa:"گشت محصول (انگلیسی)"}
  ],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=positionmanager&plan=free"}],
  guide:{en:"Open the user guide →",fa:"راهنمای کاربری ←",href:"/guides/position-management.html"},
  faq:[
    {q:{en:"Does it open trades for me?",fa:"آیا به‌جای من معامله باز می‌کند؟"},a:{en:"No. It is a manual decision-support panel — every entry is your click. Only the protective limits (Global Stop, Daily Loss) can close positions automatically when they fire.",fa:"خیر. یک پنل پشتیبانِ تصمیم دستی است — هر ورود کلیک شماست. فقط محدودیت‌های حفاظتی (حد سراسری، ضرر روزانه) می‌توانند هنگام شلیک، پوزیشن‌ها را خودکار ببندند."}},
    {q:{en:"Can I transfer the license?",fa:"آیا می‌توانم لایسنس را منتقل کنم؟"},a:{en:"No. Free licenses are locked to one e-mail and one MT5 account and are non-transferable.",fa:"خیر. لایسنس رایگان به یک ایمیل و یک حساب MT5 قفل است و منتقل‌شدنی نیست."}},
    {q:{en:"Will it work on a demo account?",fa:"روی حساب دمو کار می‌کند؟"},a:{en:"Yes — and we strongly recommend testing every limit on demo before going live.",fa:"بله — و اکیداً توصیه می‌کنیم هر محدودیت را اول روی دمو تست کنید قبل از ورود به واقعی."}},
    {q:{en:"How many charts can I use?",fa:"چند چارت می‌توانم داشته باشم؟"},a:{en:"Unlimited charts; the license is per account, not per chart. The panel tracks the whole account across all of them.",fa:"چارت نامحدود؛ لایسنس به‌ازای حساب است نه به‌ازای چارت. پنل کل حساب را روی همه‌ی چارت‌ها پایش می‌کند."}}
  ]
};

/* ═══ ۲. اسکلپ ATR ماه‌کوانت ═══ */
PCONTENT["atr-scalp"] = {
  icon:"signal",
  img:"atr-scalp",
  images:["/images/products/atr-scalp.png"],
  badge:{en:"FREE",fa:"رایگان"},
  badgeKind:"free",
  name:{en:"MAHQuant ATR Scalp",fa:"اسکلپ ATR ماه‌کوانت"},
  tag:{en:"MT5 Signal",fa:"سیگنال MT5"},
  tagline:{
    en:"Real-time scalp signals that stay silent until the market actually moves — an ATR volatility gate plus candle-pattern confirmation, built for traders who live inside MetaTrader 5.",
    fa:"سیگنال‌های لحظه‌ای اسکلپ که تا بازار واقعاً حرکت نکند ساکت می‌مانند — یک دروازه‌ی نوسان ATR به‌همراه تأیید الگوی کندل، ساخته‌شده برای معامله‌گرانی که داخل متاتریدر ۵ زندگی می‌کنند."
  },
  price:null,
  features:[
    {en:"<b>ATR volatility gate</b> — no signal fires unless live ATR clears your threshold, so quiet chop never tricks you.",fa:"<b>دروازه‌ی نوسان ATR</b> — تا ATR زنده از آستانه‌ات نگذرد سیگنالی شلیک نمی‌شود، پس نوسانِ بی‌حجم هرگز گولت نمی‌زند."},
    {en:"<b>Candle-pattern confirmation</b> — the setup must also match a recognized bar shape before the arrow appears.",fa:"<b>تأیید الگوی کندل</b> — ستاپ باید با یک شکلِ شناخته‌شده‌ی کندل هم‌خوان باشد تا فلش ظاهر شود."},
    {en:"<b>Multi-symbol, multi-timeframe</b> — attach once and let it scan your whole watchlist.",fa:"<b>چندنمادی، چندتایم‌فریمی</b> — یک‌بار وصل کن و بگذار کل دیده‌بانت را اسکن کند."},
    {en:"<b>Push and pop-up alerts</b> — hear the signal even with the chart minimized.",fa:"<b>هشدار اعلانی و پنجره‌ای</b> — حتی با چارتِ کوچک‌شده سیگنال را بشنو."}
  ],
  how:[
    {h:{en:"Attach and set the ATR floor",fa:"وصل کن و کف ATR را بگذار"},p:{en:"Drop it on a chart and choose the minimum ATR you will trade. Below that line the system goes quiet on purpose.",fa:"روی چارت بینداز و کمترین ATR قابل‌معامله را انتخاب کن. زیر آن خط، سیستم عمداً ساکت می‌شود."}},
    {h:{en:"Wait for the dual confirmation",fa:"منتظر تأیید دوگانه بمان"},p:{en:"A signal needs both volatility and a valid candle pattern. One without the other is noise, and the panel knows it.",fa:"سیگنال هم به نوسان و هم به الگوی کندل معتبر نیاز دارد. یکی بدون دیگری نویز است و پنل این را می‌داند."}},
    {h:{en:"Act or ignore",fa:"عمل کن یا نادیده بگیر"},p:{en:"When the arrow prints, you decide. The tool informs; you execute — exactly as a manual scalper should.",fa:"وقتی فلش چاپ شد، تصمیم با توست. ابزار اطلاع می‌دهد؛ شما اجرا می‌کنید — دقیقاً آن‌طور که یک اسکلپر دستی باید."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"Type",fa:"نوع"},{en:"Signal / alert system",fa:"سیستم سیگنال / هشدار"}],
    [{en:"Markets",fa:"بازارها"},{en:"Forex, crypto, indices",fa:"فارکس، کریپتو، شاخص‌ها"}],
    [{en:"License",fa:"لایسنس"},{en:"Free — locked to e-mail and account",fa:"رایگان — قفل به ایمیل و حساب"}],
    [{en:"Languages",fa:"زبان‌ها"},{en:"English / Persian",fa:"انگلیسی / فارسی"}]
  ]},
  sections:[
    {h:{en:"Quiet by design",fa":"عمداً ساکت"},
     p:{en:"Most scalp indicators scream on every candle and drown you in false entries. ATR Scalp is engineered to say nothing most of the time — it only speaks when volatility and pattern align, which is precisely when a scalp has an edge.",fa:"بیشتر اندیکاتورهای اسکلپ روی هر کندل فریاد می‌زنند و شما را در ورود‌های کاذب غرق می‌کنند. اسکلپ A طوری مهندسی شده که بیشترِ وقت هیچ نگوید — فقط وقتی نوسان و الگو هم‌راستا شوند حرف می‌زند، یعنی دقیقاً همان‌جا که اسکلپ لبه‌ی سود دارد."}},
    {h:{en:"The volatility gate, in plain terms",fa:"دروازه‌ی نوسان، به زبان ساده"},
     p:{en:"ATR measures how much price is truly moving. By refusing signals below your chosen floor, the gate filters the dead hours that eat scalpers alive and leaves only the moves worth trading.",fa:"ATR می‌سنجد قیمت چقدر واقعاً حرکت می‌کند. با ردّ سیگنال‌های زیر کفِ انتخابی‌ات، دروازه ساعات مرده‌ای را که اسکلپرها را زنده می‌خورند فیلتر می‌کند و فقط حرکت‌های ارزش معامله را می‌گذارد."}}
  ],
  videos:[],
  ctas:[{kind:"gold",en:"Get free license →",fa:"دریافت لایسنس رایگان ←",href:"/purchase.html?product=atr-scalp&plan=free"}],
  guide:null,
  faq:[
    {q:{en:"Is this an auto-trader?",fa:"این یک معامله‌گر خودکار است؟"},a:{en:"No — it is a signal and alert layer. You place every trade yourself.",fa:"خیر — یک لایه‌ی سیگنال و هشدار است. هر معامله را خودت باز می‌کنی."}},
    {q:{en:"Which timeframe suits it?",fa:"کدام تایم‌فریم مناسبش است؟"},a:{en:"It is built for scalping timeframes (M1–M15), but the ATR gate adapts to whatever chart you attach it to.",fa:"برای تایم‌فریم‌های اسکلپ (M1–M15) ساخته شده، ولی دروازه‌ی ATR با هر چارتی که وصلش کنی سازگار می‌شود."}},
    {q:{en:"Can I tune the sensitivity?",fa:"می‌توانم حساسیت را تنظیم کنم؟"},a:{en:"Yes — the ATR floor and pattern strictness are configurable, so you choose how quiet it stays.",fa:"بله — کف ATR و سختگیری الگو قابل‌تنظیم‌اند، پس خودت انتخاب می‌کنی چقدر ساکت بماند."}}
  ]
};

/* ═══ ۳. رنکو شیدو مستر پرو ═══ */
PCONTENT["renko-shadow"] = {
  icon:"renko",
  img:"renko-shadow",
  images:["/images/products/renko-shadow.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Renko Shadow Master Pro",fa:"رنکو شیدو مستر پرو ماه‌کوانت"},
  tag:{en:"TradingView Indicator",fa:"اندیکاتور تریدینگ‌ویو"},
  tagline:{
    en:"Turn Renko bricks into a complete trade plan: it detects valid shadows, confirms trend and color, then prints BUY/SELL with automatic Entry, Stop Loss and three Take-Profit levels.",
    fa:"آجرهای رنکو را به یک برنامه‌ی معاملاتی کامل تبدیل کن: سایه‌های معتبر را تشخیص می‌دهد، روند و رنگ را تأیید می‌کند، و سپس BUY/SELL با ورود، حد ضرر و سه حد سود خودکار چاپ می‌کند."
  },
  price:null,
  features:[
    {en:"<b>Valid-shadow detection</b> — a shadow only counts when it clears an ATR-based threshold, killing the noise.",fa:"<b>تشخیص سایه‌ی معتبر</b> — سایه فقط وقتی معتبر است که از آستانه‌ی مبتنی بر ATR رد شود، و نویز کشته می‌شود."},
    {en:"<b>Automatic Entry / SL / 3 TP</b> — every signal arrives with a ready-to-trade plan drawn on the chart.",fa:"<b>ورود / حد ضرر / ۳ حد سود خودکار</b> — هر سیگنال با یک برنامه‌ی آماده‌ی معامله روی چارت می‌رسد."},
    {en:"<b>Trend + color confirmation</b> — two independent filters must agree before an arrow prints.",fa:"<b>تأیید روند + رنگ</b> — دو فیلتر مستقل باید هم‌نظر باشند تا فلش چاپ شود."},
    {en:"<b>Any pair, any timeframe</b> — EURUSD, gold, BTC, indices — Renko works everywhere.",fa:"<b>هر نماد، هر تایم‌فریم</b> — EURUSD، طلا، BTC، شاخص‌ها — رنکو همه‌جا کار می‌کند."}
  ],
  how:[
    {h:{en:"Set the brick size to the market",fa:"اندازه‌ی آجر را با بازار تنظیم کن"},p:{en:"EURUSD 5–10 pips, gold $1–2, BTC $50–100. The brick is your noise filter — choose it first.",fa:"EURUSD ۵–۱۰ پیپ، طلا ۱–۲ دلار، BTC ۵۰–۱۰۰ دلار. آجر فیلتر نویز توست — اول آن را انتخاب کن."}},
    {h:{en:"Enable the four filters",fa:"چهار فیلتر را فعال کن"},p:{en:"ATR filter, trend filter, color confirmation and signal deduplication each remove a different class of false entry.",fa:"فیلتر ATR، فیلتر روند، تأیید رنگ و حذف تکرار سیگنال، هر کدام یک دسته از ورود‌های کاذب را برمی‌دارند."}},
    {h:{en:"Read the shadow",fa:"سایه را بخوان"},p:{en:"A lower shadow that fails to build a bearish brick is bullish failure of the sellers — a BUY. The reverse is a SELL.",fa:"سایه‌ی پایینی که نتواند آجر نزولی بسازد، شکست صعودیِ فروشندگان است — یک BUY. عکس‌اش یک SELL است."}},
    {h:{en:"Trade the printed plan",fa:"برنامه‌ی چاپ‌شده را معامله کن"},p:{en:"Entry, a stop beyond the shadow, and three TP levels with rising risk/reward are drawn for you — manage, do not guess.",fa:"ورود، یک استاپ آن‌سوی سایه، و سه حد سود با ریسک/ریوارد فزاینده برایت رسم شده‌اند — مدیریت کن، حدس نزن."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Type",fa:"نوع"},{en:"Indicator with signal labels",fa:"اندیکاتور با برچسب سیگنال"}],
    [{en:"Chart type",fa:"نوع چارت"},{en:"Renko",fa:"رنکو"}],
    [{en:"Markets",fa:"بازارها"},{en:"Any symbol with Renko support",fa:"هر نماد با پشتیبانی رنکو"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Why a shadow is information",fa:"چرا سایه اطلاعات است"},
     p:{en:"In Renko, a shadow means price pushed a meaningful distance but could not finish a brick. That unfinished move is a footprint of rejection — sellers tried and failed, or buyers tried and failed. The indicator turns that footprint into a directional signal.",fa:"در رنکو، سایه یعنی قیمت فاصله‌ی معناداری را فشار داد ولی نتوانست آجری تمام کند. آن حرکت ناتمام، ردپای ردّ شدن است — فروشندگان tried و شکست خوردند، یا خریداران tried و شکست خوردند. اندیکاتور آن ردپا را به سیگنال جهت‌دار تبدیل می‌کند."}},
    {h:{en:"The ATR threshold, in practice",fa:"آستانه‌ی ATR، در عمل"},
     p:{en:"Without a threshold, every tiny wick becomes a signal and you trade noise. The ATR filter says: only shadows larger than a fraction of current volatility are real. That single rule removes most false BUY/SELL.",fa:"بدون آستانه، هر فتیله‌ی ریز سیگنال می‌شود و شما نویز معامله می‌کنید. فیلتر ATR می‌گوید: فقط سایه‌های بزرگ‌تر از کسری از نوسان فعلی واقعی‌اند. همان یک قانون بیشتر سیگنال‌های کاذب BUY/SELL را حذف می‌کند."}}
  ],
  example:{title:{en:"EURUSD — a valid BUY",fa:"EURUSD — یک BUY معتبر"},rows:[
    [{en:"Brick size",fa:"اندازه‌ی آجر"},{en:"10 pips",fa:"۱۰ پیپ"}],
    [{en:"ATR",fa:"ATR"},{en:"20 pips",fa:"۲۰ پیپ"}],
    [{en:"ATR filter",fa:"فیلتر ATR"},{en:"10% (min shadow = 2 pips)",fa:"۱۰٪ (حداقل سایه = ۲ پیپ)"}],
    [{en:"Shadow formed",fa:"سایه‌ی تشکیل‌شده"},{en:"8-pip lower shadow",fa:"سایه‌ی پایینی ۸ پیپی"}],
    [{en:"Signal",fa:"سیگنال"},{en:"BUY · Entry 1.1008 · SL 1.1000 · TP 1.1020/30/40",fa:"BUY · ورود 1.1008 · حد ضرر 1.1000 · حد سود 1.1020/30/40"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/TH5tHnT3-MAHQuant-IND-RenkoShadow-v1-0/"}],
  guide:{en:"Read the full Renko guide →",fa:"راهنمای کامل رنکو ←",href:"/guides/renko.html"},
  faq:[
    {q:{en:"Do I need a paid Renko feed?",fa:"آیا به فید رنکو پولی نیاز دارم؟"},a:{en:"No — TradingView renders Renko natively on supported symbols; the indicator reads the bricks it is given.",fa:"خیر — تریدینگ‌ویو رنکو را بومی روی نمادهای پشتیبانی‌شده رندر می‌کند؛ اندیکاتور آجرهای داده‌شده را می‌خواند."}},
    {q:{en:"Why sometimes no signals for hours?",fa:"چرا گاهی ساعت‌ها سیگنال نمی‌دهد؟"},a:{en:"Because the filters are working. No valid shadow, no trend agreement, no arrow — that is the point of a quiet tool.",fa:"چون فیلترها کار می‌کنند. بدون سایه‌ی معتبر، بدون توافق روند، بدون فلش — همین هدف یک ابزار ساکت است."}},
    {q:{en:"Can I change the TP ratios?",fa:"می‌توانم نسبت‌های حد سود را عوض کنم؟"},a:{en:"Yes — the three levels default to 1:1, 1:2, 1:3 and are adjustable in inputs.",fa:"بله — سه سطح به‌صورت پیش‌فرض ۱:۱، ۱:۲، ۱:۳ هستند و در ورودی‌ها قابل‌تنظیم‌اند."}}
  ]
};

/* ═══ ۴. سیگنال فراکتال High-Low (ORB) ═══ */
PCONTENT["fractal-signal"] = {
  icon:"fractal",
  img:"fractal-signal",
  images:["/images/products/fractal-signal.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant High-Low Fractal Signal",fa:"سیگنال فراکتال High-Low ماه‌کوانت"},
  tag:{en:"TradingView Indicator · ORB",fa:"اندیکاتور تریدینگ‌ویو · ORB"},
  tagline:{
    en:"A professional Opening Range Breakout tool: it draws the day's opening range once, then signals BUY above the high and SELL below the low — one clean signal per direction per day.",
    fa:"ابزار حرفه‌ای شکست رنج افتتاحیه: رنج بازگشایی روز را یک‌بار رسم می‌کند، سپس بالای سقف BUY و زیر کف SELL می‌دهد — یک سیگنال تمیز در هر جهت در روز."
  },
  price:null,
  features:[
    {en:"<b>Automatic range drawing</b> — the opening rectangle is built once from the highest high and lowest low of your window.",fa:"<b>رسم خودکار رنج</b> — مستطیل افتتاحیه یک‌بار از بیشترین سقف و کمترین کف پنجره‌ات ساخته می‌شود."},
    {en:"<b>Breakout signals</b> — BUY on a close above the range high, SELL on a close below the range low.",fa:"<b>سیگنال‌های شکست</b> — BUY با بسته‌شدن بالای سقف رنج، SELL با بسته‌شدن زیر کف رنج."},
    {en:"<b>One signal per direction per day</b> — deduplicated, so the chart stays readable.",fa:"<b>یک سیگنال در هر جهت در روز</b> — بدون تکرار، پس چارت خوانا می‌ماند."},
    {en:"<b>Configurable window and timezone</b> — match the range to your actual session.",fa:"<b>پنجره و تایم‌زون قابل‌تنظیم</b> — رنج را با سشن واقعی‌ات هماهنگ کن."}
  ],
  how:[
    {h:{en:"Define the opening window",fa:"پنجره‌ی افتتاحیه را تعریف کن"},p:{en:"Choose how long the range lasts — 30 minutes, 1 hour, 2 hours — and the timezone that matches your market.",fa:"انتخاب کن رنج چقدر طول بکشد — ۳۰ دقیقه، ۱ ساعت، ۲ ساعت — و تایم‌زونی که با بازارت جور است."}},
    {h:{en:"Let the range print",fa:"بگذار رنج چاپ شود"},p:{en:"During the window the indicator only watches and draws. No signals yet — the map is being built.",fa:"در طول پنجره اندیکاتور فقط می‌پاید و رسم می‌کند. هنوز سیگنالی نیست — نقشه در حال ساخت است."}},
    {h:{en:"Trade the break",fa:"شکست را معامله کن"},p:{en:"After the window closes, a breakout above or below fires the signal, with a stop anchored to the opposite range edge.",fa:"پس از بسته‌شدن پنجره، شکست بالا یا پایین سیگنال را شلیک می‌کند، با استاپ لنگرانداز به لبه‌ی مقابل رنج."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Strategy",fa:"استراتژی"},{en:"Opening Range Breakout",fa:"شکست رنج افتتاحیه"}],
    [{en:"Window",fa:"پنجره"},{en:"Adjustable (e.g. 30m – 2h)",fa:"قابل‌تنظیم (مثلاً ۳۰ دقیقه – ۲ ساعت)"}],
    [{en:"Markets",fa:"بازارها"},{en:"Indices, FX, crypto with a clear open",fa:"شاخص‌ها، فارکس، کریپتو با گشایش مشخص"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Why the first hours matter most",fa:"چرا اولین ساعات مهم‌ترین‌اند"},
     p:{en:"The open carries the day's heaviest liquidity and its sharpest information. ORB compresses all of that into one rectangle and trades only when price proves a direction by escaping it — turning chaos into a single, testable rule.",fa:"گشایش سنگین‌ترین نقدینگی و تیزترین اطلاعات روز را حمل می‌کند. ORB همه‌ی آن را در یک مستطیل فشرده می‌کند و فقط وقتی معامله می‌کند که قیمت با خروج از آن جهت را اثبات کند — آشوب را به یک قانونِ تک‌آزمودنی تبدیل می‌کند."}},
    {h:{en:"The deduplication rule",fa:"قانون حذف تکرار"},
     p:{en:"A range can be poked ten times. The indicator prints the first clean break per direction and then stays silent, protecting you from the chop that follows a weak breakout.",fa:"یک رنج می‌تواند ده بار سوراخ شود. اندیکاتور اولین شکستِ تمیز در هر جهت را چاپ می‌کند و سپس ساکت می‌ماند، و شما را از نوسانِ پس از یک شکستِ ضعیف محافظت می‌کند."}}
  ],
  example:{title:{en:"Index open — a clean SELL",fa:"گشایش شاخص — یک SELL تمیز"},rows:[
    [{en:"Window",fa:"پنجره"},{en:"First 30 minutes",fa:"۳۰ دقیقه‌ی اول"}],
    [{en:"Range",fa:"رنج"},{en:"High 5,210 · Low 5,180",fa:"سقف 5,210 · کف 5,180"}],
    [{en:"Trigger",fa:"ماشه"},{en:"Close below 5,180",fa:"بسته‌شدن زیر 5,180"}],
    [{en:"Signal",fa:"سیگنال"},{en:"SELL · SL above 5,210",fa:"SELL · حد ضرر بالای 5,210"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/sxvII3Pt-MAHQuant-IND-HLFractal-v1-0/"}],
  guide:{en:"Read the full ORB guide →",fa:"راهنمای کامل ORB ←",href:"/guides/orb.html"},
  faq:[
    {q:{en:"Does it work outside the open?",fa:"خارج از گشایش هم کار می‌کند؟"},a:{en:"It is built for the opening range; on a mid-day chart the window simply resets to your chosen session start.",fa:"برای رنج افتتاحیه ساخته شده؛ روی چارتِ میانه‌ی روز پنجره به شروع سشنِ انتخابی‌ات بازنشانی می‌شود."}},
    {q:{en:"What stops a false break?",fa:"چه چیزی شکست کاذب را می‌گیرد؟"},a:{en:"Requiring a close beyond the range (not just a wick) plus the one-per-direction rule filters most traps.",fa:"نیاز به بسته‌شدن آن‌سوی رنج (نه فقط فتیله) به‌همراه قانونِ یک‌در‌جهت، بیشتر تله‌ها را فیلتر می‌کند."}},
    {q:{en:"Can I widen the window?",fa:"می‌توانم پنجره را بزرگ‌تر کنم؟"},a:{en:"Yes — longer windows give stronger ranges but fewer trades; tune to your style.",fa:"بله — پنجره‌های بلندتر رنج‌های قوی‌تر ولی معاملات کمتری می‌دهند؛ با استایلت تنظیم کن."}}
  ]
};

/* ═══ ۵. عرضه و تقاضای چندتایم‌فریمی (SMC) ═══ */
PCONTENT["supply-demand"] = {
  icon:"zones",
  img:"supply-demand",
  images:["/images/products/supply-demand.png"],
  badge:{en:"TradingView",fa:"تریدینگ‌ویو"},
  badgeKind:"free",
  name:{en:"MAHQuant Multi-Timeframe Supply & Demand",fa:"عرضه و تقاضای چندتایم‌فریمی ماه‌کوانت"},
  tag:{en:"TradingView Indicator · SMC",fa:"اندیکاتور تریدینگ‌ویو · SMC"},
  tagline:{
    en:"See smart money live: it scans market structure (HH/LH/HL/LL), marks Break of Structure, and paints dynamic Supply and Demand zones across four timeframes at once.",
    fa:"پول هوشمند را زنده ببین: ساختار بازار (HH/LH/HL/LL) را اسکن می‌کند، شکست ساختار را علامت می‌زند، و مناطق عرضه و تقاضای پویا را همزمان در چهار تایم‌فریم رنگ می‌کند."
  },
  price:null,
  features:[
    {en:"<b>Structure scanner</b> — higher highs, lower highs, higher lows and lower lows detected automatically.",fa:"<b>اسکنر ساختار</b> — سقف‌های بالاتر، سقف‌های پایین‌تر، کف‌های بالاتر و کف‌های پایین‌تر خودکار تشخیص داده می‌شوند."},
    {en:"<b>Automatic BOS</b> — break of structure is marked the moment price invalidates the prior swing.",fa:"<b>BOS خودکار</b> — شکست ساختار به‌محض آنکه قیمت نوسان قبلی را باطل کند علامت می‌خورد."},
    {en:"<b>ATR-sized zones</b> — supply and demand areas scale with volatility and are colored by direction.",fa:"<b>مناطق با اندازه‌ی ATR</b> — محدوده‌های عرضه و تقاضا با نوسان مقیاس می‌شوند و به رنگ جهت‌اند."},
    {en:"<b>Four timeframes together</b> — bias from the top, precision from the bottom.",fa:"<b>چهار تایم‌فریم با هم</b> — سوگیری از بالا، دقت از پایین."}
  ],
  how:[
    {h:{en:"Pick your four frames",fa:"چهار قاب را انتخاب کن"},p:{en:"A common stack is H4 for bias, H1 and M15 for zones, M5 for entry. The indicator shows all four on one chart.",fa:"یک چیدمان رایج H4 برای سوگیری، H1 و M15 برای مناطق، M5 برای ورود است. اندیکاتور هر چهار را روی یک چارت نشان می‌دهد."}},
    {h:{en:"Read the structure first",fa:"اول ساختار را بخوان"},p:{en:"Before touching a zone, confirm the trend with HH/HL (up) or LH/LL (down) and watch for a BOS that flips it.",fa:"قبل از دست‌زدن به یک منطقه، روند را با HH/HL (صعودی) یا LH/LL (نزولی) تأیید کن و منتظر BOSی باش که آن را برمی‌گرداند."}},
    {h:{en:"Wait for price to reach a zone",fa:"صبر کن قیمت به منطقه برسد"},p:{en:"Zones are areas, not lines. Let price enter the colored band on the lower frame while the higher frame agrees.",fa:"مناطق محدوده‌اند نه خط. بگذار قیمت روی قاب پایین‌تر به نوار رنگی وارد شود وقتی قاب بالاتر هم‌راستاست."}},
    {h:{en:"Enter with the BOS confirmation",fa:"با تأیید BOS وارد شو"},p:{en:"The cleanest entries come when a lower-frame BOS confirms the higher-frame zone is holding — structure and zone in agreement.",fa:"تمیزترین ورود‌ها وقتی‌اند که یک BOS قابِ پایین‌تر تأیید کند منطقه‌ی قابِ بالاتر پایداری دارد — ساختار و منطقه در توافق."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"TradingView",fa:"تریدینگ‌ویو"}],
    [{en:"Method",fa:"متد"},{en:"Smart Money Concepts (SMC)",fa:"مفاهیم پول هوشمند (SMC)"}],
    [{en:"Timeframes",fa:"تایم‌فریم‌ها"},{en:"Up to 4 simultaneous",fa:"تا ۴ همزمان"}],
    [{en:"Markets",fa:"بازارها"},{en:"FX, gold, crypto, indices",fa:"فارکس، طلا، کریپتو، شاخص‌ها"}],
    [{en:"Access",fa:"دسترسی"},{en:"Public script on TradingView",fa:"اسکریپت عمومی در تریدینگ‌ویو"}]
  ]},
  sections:[
    {h:{en:"Structure before zones, always",fa:"همیشه اول ساختار، بعد مناطق"},
     p:{en:"A beautiful supply zone in a strong uptrend is a trap. The indicator forces the correct order: read the structure, find the BOS, and only then trust the zone that aligns with it. This single discipline separates SMC traders who survive from those who marry a zone and blow up.",fa:"یک منطقه‌ی عرضه‌ی زیبا در یک روند صعودیِ قوی، تله است. اندیکاتور ترتیبِ درست را تحمیل می‌کند: ساختار را بخوان، BOS را پیدا کن، و فقط آنگاه به منطقه‌ای که با آن هم‌راستاست اعتماد کن. همین یک انضباط، معامله‌گران SMC زنده‌مانده را از آن‌هایی که با یک منطقه ازدواج می‌کنند و منفجر می‌شوند جدا می‌کند."}},
    {h:{en:"Why zones are dynamic",fa:"چرا مناطق پویا هستند"},
     p:{en:"Fixed-width zones break in volatile markets and vanish in quiet ones. Sizing them by ATR means the zone breathes with the market — wide when price is wild, tight when it is calm — so the level you trade is always proportionate to reality.",fa:"مناطقِ با عرضِ ثابت در بازارهای پرنوسان می‌شکنند و در بازارهای آرام ناپدید می‌شوند. اندازه‌گیری‌شان با ATR یعنی منطقه با بازار نفس می‌کشد — وقتی قیمت وحشی است پهن، وقتی آرام است تنگ — پس سطحی که معامله می‌کنی همیشه متناسب با واقعیت است."}}
  ],
  example:{title:{en:"XAUUSD — a textbook SELL",fa:"XAUUSD — یک SELL کتاب‌درسی"},rows:[
    [{en:"Bias frame",fa:"قاب سوگیری"},{en:"H4 shows a Lower High",fa:"H4 یک سقف پایین‌تر نشان می‌دهد"}],
    [{en:"Zone",fa:"منطقه"},{en:"H4 supply at 2400–2410",fa:"عرضه‌ی H4 در 2400–2410"}],
    [{en:"Entry frame",fa:"قاب ورود"},{en:"M5 bearish BOS inside the zone",fa:"BOS نزولی M5 داخل منطقه"}],
    [{en:"Trade",fa:"معامله"},{en:"SELL · SL above 2410 · TP at next demand",fa:"SELL · حد ضرر بالای 2410 · حد سود در تقاضای بعدی"}]
  ]},
  videos:[],
  tv:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/",
  ctas:[{kind:"gold",en:"View on TradingView →",fa:"مشاهده در تریدینگ‌ویو ←",href:"https://www.tradingview.com/script/CCYiST4b-MAHQuant-Multi-Timeframe-Supply-Demand/"}],
  guide:{en:"Read the full SMC guide →",fa:"راهنمای کامل SMC ←",href:"/guides/smc.html"},
  faq:[
    {q:{en:"Do I really need four timeframes?",fa:"واقعاً به چهار تایم‌فریم نیاز دارم؟"},a:{en:"Two or three is plenty to start; the fourth adds precision. The indicator lets you enable exactly what you can watch.",fa:"دو یا سه برای شروع کافی است؛ چهارمی دقت اضافه می‌کند. اندیکاتور اجازه می‌دهد دقیقاً همان‌قدری که می‌توانی ببینی فعال کنی."}},
    {q:{en:"Are the zones repainting?",fa:"آیا مناطق بازطراحی می‌شوند؟"},a:{en:"Zones are drawn from confirmed swings and ATR at the time of formation; they do not redraw history.",fa:"مناطق از نوسان‌های تأییدشده و ATR در زمان تشکیل رسم می‌شوند؛ تاریخ را بازطراحی نمی‌کنند."}},
    {q:{en:"What kills an SMC trade?",fa:"چه چیزی معامله‌ی SMC را می‌کُشد؟"},a:{en:"Trading a zone against the higher-frame structure. Always let the top frame veto the bottom frame's signal.",fa:"معامله‌ی یک منطقه خلاف ساختارِ قابِ بالاتر. همیشه بگذار قابِ بالا سیگنالِ قابِ پایین را وتو کند."}}
  ]
};

})();
