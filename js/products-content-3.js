/* محتوای غنی — گروه ۳ از ۳ (پنج محصول Analysis Suite) */
(function(){
"use strict";
window.PCONTENT = window.PCONTENT || {};

PCONTENT["keylevel"] = {
  icon:"levels", img:"keylevel", images:["/images/products/keylevel.png"],
  badge:{en:"Analysis Suite",fa:"مجموعه تحلیل"}, badgeKind:"paid",
  name:{en:"MAHQuant KeyLevel",fa:"ماه‌کوانت کی‌لول"},
  tag:{en:"MT5 Indicator",fa:"اندیکاتور MT5"},
  tagline:{en:"Four signal sources converge on one disciplined entry.",fa:"چهار منبع سیگنال در یک ورود منضبط هم‌گرا می‌شوند."},
  price:{en:"From $29",fa:"از ۲۹ دلار"}, priceNum:"29",
  features:[
    {en:"<b>4 confluence sources</b> — prev week/day levels, today's S/D zones, Ichimoku flats and order blocks on one chart.",fa:"<b>۴ منبع هم‌گرایی</b> — سطوح هفته/روز قبل، نواحی S/D امروز، تختی ایچیموکو و اوردر بلاک روی یک چارت."},
    {en:"<b>Confirmation candle filter</b> — body ≥ ATR × factor, close beyond N candles, limited opposite shadow.",fa:"<b>فیلتر کندل تأیید</b> — بدنه ≥ ATR × ضریب، بسته شدن فراتر از N کندل، سایه مخالف محدود."},
    {en:"<b>HTF trend gate</b> — only signals aligned with the EMA of a higher timeframe.",fa:"<b>دروازه روند HTF</b> — فقط سیگنال‌های هم‌جهت با EMA تایم‌فریم بالاتر."},
    {en:"<b>Live stats panel</b> — win rate, profit factor, net R and net $ after commission.",fa:"<b>پنل آمار زنده</b> — نرخ برد، ضریب سود، خالص R و خالص دلار پس از کمیسیون."},
    {en:"<b>“Why no signal” tooltip</b> — every rejected candle explains itself on hover.",fa:"<b>tooltip «چرا سیگنال نداد»</b> — هر کندل ردشده با hover دلیلش را می‌گوید."}
  ],
  how:[
    {h:{en:"Compute levels & zones",fa:"محاسبه سطوح و نواحی"},p:{en:"Fixed levels (prev week/day) and dynamic zones (today's S/D, Ichimoku flats, OBs) are calculated once per bar.",fa:"سطوح ثابت (هفته/روز قبل) و نواحی پویا (S/D امروز، تختی ایچیموکو، OB) در هر کندل محاسبه می‌شوند."}},
    {h:{en:"Wait for confirmation",fa:"انتظار برای تأیید"},p:{en:"When price touches a zone, the engine waits for a validated candle: right color, strong body, close beyond structure.",fa:"وقتی قیمت ناحیه را لمس می‌کند، موتور منتظر کندل معتبر می‌ماند: رنگ درست، بدنه قوی، بسته شدن فراتر از ساختار."}},
    {h:{en:"Fire with HTF agreement",fa:"شلیک با توافق HTF"},p:{en:"If the higher-timeframe EMA agrees, a BUY/SELL arrow fires with Entry, SL and TP levels drawn automatically.",fa:"اگر EMA تایم‌فریم بالاتر موافق باشد، فلش BUY/SELL با رسم خودکار Entry، SL و TP شلیک می‌شود."}},
    {h:{en:"Read the live stats",fa:"آمار زنده را بخوان"},p:{en:"The panel updates in real time; switch tabs to see results by level group or the full trade list.",fa:"پنل به‌صورت لحظه‌ای به‌روز می‌شود؛ تب‌ها را عوض کن تا نتایج بر اساس گروه سطح یا لیست کامل معاملات را ببینی."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"License",fa:"لایسنس"},{en:"Account-locked, online verification via wininet.dll",fa:"قفل‌شده به حساب، تأیید آنلاین از طریق wininet.dll"}],
    [{en:"Signal sources",fa:"منابع سیگنال"},{en:"Prev Week/Day, Today S/D, Ichimoku Flats, Order Blocks",fa:"هفته/روز قبل، S/D امروز، تختی ایچیموکو، اوردر بلاک"}],
    [{en:"Confirmation",fa:"تأیید"},{en:"Candle body ≥ ATR × factor, close beyond N candles",fa:"بدنه کندل ≥ ATR × ضریب، بسته شدن فراتر از N کندل"}],
    [{en:"Trend filter",fa:"فیلتر روند"},{en:"EMA on user-selected HTF",fa:"EMA روی HTF انتخابی کاربر"}]
  ]},
  sections:[
    {h:{en:"Why four sources, not one",fa:"چرا چهار منبع، نه یکی"},p:{en:"A single-level tool reacts to noise. Four independent sources converging on the same zone is confluence — the kind of agreement that separates high-probability setups from random touches.",fa:"یک ابزار تک‌سطحی به نویز واکنش نشان می‌دهد. چهار منبع مستقل که روی یک ناحیه هم‌گرا شوند، هم‌گرایی است — همان نوع توافقی که ستاپ‌های با احتمال بالا را از لمس‌های تصادفی جدا می‌کند."}},
    {h:{en:"Transparency over magic",fa:"شفافیت به‌جای جادو"},p:{en:"Every skipped signal tells you why: flat too short, against HTF trend, no confirmation candle. No black box — just measurable rules you can trust.",fa:"هر سیگنال ردشده دلیلش را می‌گوید: تخت خیلی کوتاه، خلاف روند HTF، بدون کندل تأیید. بدون جعبه سیاه — فقط قوانین قابل اندازه‌گیری که می‌توانی بهشان اعتماد کنی."}}
  ],
  example:{title:{en:"Gold — four sources agree",fa:"طلا — چهار منبع توافق می‌کنند"},rows:[
    [{en:"Prev Day Low",fa:"کف روز قبل"},{en:"Price bounces off 2,380",fa:"قیمت از ۲٬۳۸۰ برمی‌گردد"}],
    [{en:"Today Demand",fa:"تقاضای امروز"},{en:"Zone at 2,378–2,382 confirmed",fa:"ناحیه ۲٬۳۷۸–۲٬۳۸۲ تأیید شد"}],
    [{en:"Ichimoku Flat",fa:"تختی ایچیموکو"},{en:"Kijun flat at 2,381 across H1",fa:"کیجون در H1 روی ۲٬۳۸۱ تخت است"}],
    [{en:"Order Block",fa:"اوردر بلاک"},{en:"Bullish OB from yesterday's BOS",fa:"OB صعودی از BOS دیروز"}],
    [{en:"Result",fa:"نتیجه"},{en:"BUY arrow · TP hit · +2.4R",fa:"فلش BUY · TP خورد · +۲٫۴R"}]
  ]},
  videos:[], ctas:[{kind:"gold",en:"Get license →",fa:"دریافت لایسنس ←",href:"/purchase.html?product=keylevel"}],
  guide:{href:"/guides/keylevel.html",en:"Read the complete KeyLevel user guide →",fa:"راهنمای کامل کاربرِ کی‌لول را بخوانید ←"},
  faq:[
    {q:{en:"Does it trade automatically?",fa:"آیا خودکار معامله می‌کند؟"},a:{en:"No. It is an analysis tool that draws signals; you decide when to act.",fa:"خیر. یک ابزار تحلیلی است که سیگنال رسم می‌کند؛ شما تصمیم می‌گیرید کی عمل کنید."}},
    {q:{en:"Can I use it offline?",fa:"آیا می‌توانم آفلاین استفاده کنم؟"},a:{en:"Yes, for up to 24 hours after the last successful license check.",fa:"بله، تا ۲۴ ساعت بعد از آخرین بررسی موفق لایسنس."}}
  ]
};

PCONTENT["ichiradar"] = {
  icon:"signal", img:"ichiradar", images:["/images/products/ichiradar.png"],
  badge:{en:"Analysis Suite",fa:"مجموعه تحلیل"}, badgeKind:"paid",
  name:{en:"MAHQuant Ichi Radar",fa:"ماه‌کوانت ایچی رادار"},
  tag:{en:"MT5 Indicator",fa:"اندیکاتور MT5"},
  tagline:{en:"A living radar of Ichimoku direction through valid flats only.",fa:"یک رادار زنده از جهت ایچیموکو فقط از طریق تخت‌های معتبر."},
  price:{en:"From $24",fa:"از ۲۴ دلار"}, priceNum:"24",
  features:[
    {en:"<b>Valid-flat logic</b> — direction changes only when price confirms a new period extreme.",fa:"<b>منطق تخت معتبر</b> — جهت فقط وقتی عوض می‌شود که قیمت سقف/کف جدید دوره را تأیید کند."},
    {en:"<b>Phase dial</b> — ALIGNED / T TURNED / REVERSAL / K DIVERGES at a glance.",fa:"<b>صفحه فاز</b> — هم‌راستا / چرخش تنکان / بازگشت / واگرایی کیجون در یک نگاه."},
    {en:"<b>Built-in simulator</b> — backtest entries with real spread and commission math.",fa:"<b>شبیه‌ساز داخلی</b> — بک‌تست ورودها با ریاضی واقعی اسپرد و کمیسیون."},
    {en:"<b>Lab mode</b> — compare 20+ strategy variants side-by-side.",fa:"<b>حالت Lab</b> — مقایسه ۲۰+ واریانت استراتژی کنار هم."},
    {en:"<b>Rotation alerts + 24h grace</b> — never miss a turn, even offline.",fa:"<b>هشدار چرخش + لطف ۲۴ ساعته</b> — هیچ چرخشی را از دست نده، حتی آفلاین."}
  ],
  how:[
    {h:{en:"Track flats",fa:"ردیابی تختی"},p:{en:"Each Ichimoku line is monitored for segments where its value stays constant for ≥2 candles.",fa:"هر خط ایچیموکو برای بخش‌هایی که مقدارش ≥۲ کندل ثابت می‌ماند پایش می‌شود."}},
    {h:{en:"Validate with extremes",fa:"اعتبارسنجی با ekstremها"},p:{en:"A flat becomes “valid” only if reached by a move that printed a new period high or low.",fa:"یک تخت فقط وقتی «معتبر» می‌شود که با حرکتی رسیده باشد که سقف/کف جدید دوره چاپ کرده است."}},
    {h:{en:"Read the phase dial",fa:"صفحه فاز را بخوان"},p:{en:"The needle combines Tenkan, Kijun and Span B into one angle — up for bull, down for bear, sideways for forming.",fa:"عقربه تنکان، کیجون و اسپن بی را در یک زاویه ترکیب می‌کند — بالا برای صعودی، پایین برای نزولی، افقی برای در حال تشکیل."}},
    {h:{en:"Simulate & compare",fa:"شبیه‌سازی و مقایسه"},p:{en:"The simulator replays history; the Lab table shows 20+ variants so you pick the best fit for your symbol.",fa:"شبیه‌ساز تاریخچه را بازپخش می‌کند؛ جدول Lab بیش از ۲۰ واریانت را نشان می‌دهد تا بهترین تناسب با نمادت را انتخاب کنی."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"License",fa:"لایسنس"},{en:"Account-locked, online verification",fa:"قفل‌شده به حساب، تأیید آنلاین"}],
    [{en:"Lines tracked",fa:"خطوط ردیابی‌شده"},{en:"Tenkan, Kijun, Span B",fa:"تنکان، کیجون، اسپن بی"}],
    [{en:"Simulation",fa:"شبیه‌سازی"},{en:"Win rate, PF, Net R/$, Max DD, Equity curve",fa:"نرخ برد، PF، خالص R/$، حداکثر DD، منحنی سرمایه"}],
    [{en:"Lab variants",fa:"واریانت‌های Lab"},{en:"20+ side-by-side comparisons",fa:"بیش از ۲۰ مقایسه کنار هم"}]
  ]},
  sections:[
    {h:{en:"Why valid flats matter",fa:"چرا تخت‌های معتبر مهم‌اند"},p:{en:"Retail traders get trapped by every wiggle of the cloud. Valid flats require a confirmed extreme — so only real directional shifts trigger signals, not noise.",fa:"معامله‌گران خرد با هر لرزش ابر به دام می‌افتند. تخت‌های معتبر نیاز به ekstrem تأییدشده دارند — پس فقط تغییرات جهت واقعی سیگنال می‌دهند، نه نویز."}},
    {h:{en:"The Lab is your edge",fa:"Lab لبه شماست"},p:{en:"Test 20+ parameter sets on the same history without leaving the chart. See which variant fits your symbol and timeframe before risking capital.",fa:"بیش از ۲۰ مجموعه پارامتر را روی یک تاریخچه بدون ترک چارت تست کن. ببین کدام واریانت با نماد و تایم‌فریمت جور است قبل از ریسک سرمایه."}}
  ],
  example:{title:{en:"EURUSD — phase flips to ALIGNED BULL",fa:"یورو/دلار — فاز به هم‌راستای صعودی تغییر می‌کند"},rows:[
    [{en:"Before",fa:"قبل"},{en:"T turned, K and B still bearish",fa:"تنکان چرخید، کیجون و اسپن بی هنوز نزولی"}],
    [{en:"Trigger",fa:"ماشه"},{en:"New period high confirms Kijun flat",fa:"سقف جدید دوره تختی کیجون را تأیید می‌کند"}],
    [{en:"Dial",fa:"صفحه"},{en:"Needle swings to +90° — ALIGNED BULL",fa:"عقربه به +۹۰° می‌چرخد — هم‌راستای صعودی"}],
    [{en:"Sim result",fa:"نتیجه شبیه‌سازی"},{en:"Win rate 64%, PF 1.8 on H1",fa:"نرخ برد ۶۴٪، PF ۱٫۸ روی H1"}]
  ]},
  videos:[], ctas:[{kind:"gold",en:"Get license →",fa:"دریافت لایسنس ←",href:"/purchase.html?product=ichiradar"}],
  guide:null,
  faq:[
    {q:{en:"Is the simulation real trading?",fa:"آیا شبیه‌سازی معامله واقعی است؟"},a:{en:"No. It is a historical replay with spread and commission math — not live execution.",fa:"خیر. یک بازپخش تاریخی با ریاضی اسپرد و کمیسیون است — نه اجرای زنده."}},
    {q:{en:"Can I disable the Lab panel?",fa:"آیا می‌توانم پنل Lab را غیرفعال کنم؟"},a:{en:"Yes, via Inputs → Show Lab.",fa:"بله، از طریق Inputs → Show Lab."}}
  ]
};

PCONTENT["ichimquality"] = {
  icon:"zones", img:"ichimquality", images:["/images/products/ichimquality.png"],
  badge:{en:"Analysis Suite",fa:"مجموعه تحلیل"}, badgeKind:"paid",
  name:{en:"MAHQuant Ichimoku Quality Line",fa:"ماه‌کوانت ایچیموکو کوالیتی لاین"},
  tag:{en:"MT5 Indicator",fa:"اندیکاتور MT5"},
  tagline:{en:"Only lines that earn a quality score deserve a trade.",fa:"فقط خطوطی که امتیاز کیفیت کسب کنند، لایق معامله‌اند."},
  price:{en:"From $19",fa:"از ۱۹ دلار"}, priceNum:"19",
  features:[
    {en:"<b>Quality score 0–100</b> — per line, based on flat duration, touches and break strength.",fa:"<b>امتیاز کیفیت ۰–۱۰۰</b> — برای هر خط، بر اساس طول تخت، لمس‌ها و قدرت شکست."},
    {en:"<b>Single-candle confirmation</b> — body ≥ ATR × multiplier, closing beyond the line.",fa:"<b>تأیید تک‌کندلی</b> — بدنه ≥ ATR × ضریب، بسته شدن فراتر از خط."},
    {en:"<b>HTF trend gate</b> — signals only in the EMA direction of a selected higher timeframe.",fa:"<b>دروازه روند HTF</b> — سیگنال فقط در جهت EMA تایم‌فریم بالاتر انتخابی."},
    {en:"<b>Rejection reason live</b> — the panel shows why each candidate was skipped.",fa:"<b>دلیل رد زنده</b> — پنل نشان می‌دهد چرا هر کاندید رد شد."},
    {en:"<b>Noise stripped</b> — only institutional-grade levels survive.",fa:"<b>نویز حذف‌شده</b> — فقط سطوح درجه‌نهادی باقی می‌مانند."}
  ],
  how:[
    {h:{en:"Score every flat",fa:"هر تخت را امتیاز بده"},p:{en:"Each flat segment of Tenkan/Kijun/Span B is rated on how long it lasted, how many times price touched it, and how strong the break was.",fa:"هر بخش تخت تنکان/کیجون/اسپن بی بر اساس مدت، تعداد لمس و قدرت شکست rating می‌شود."}},
    {h:{en:"Wait for a high-score touch",fa:"منتظر لمس امتیاز بالا باش"},p:{en:"When price approaches a line scoring above your threshold, the engine arms and waits for a confirmation candle.",fa:"وقتی قیمت به خطی با امتیاز بالای آستانه‌ات نزدیک می‌شود، موتور مسلح و منتظر کندل تأیید می‌ماند."}},
    {h:{en:"Confirm body & HTF",fa:"بدنه و HTF را تأیید کن"},p:{en:"If the candle body clears the ATR gate and closes beyond the line, and the HTF trend agrees, the signal fires.",fa:"اگر بدنه کندل از دروازه ATR رد شود و فراتر از خط بسته شود، و روند HTF موافق باشد، سیگنال شلیک می‌شود."}},
    {h:{en:"See why others were skipped",fa:"ببین چرا بقیه رد شدند"},p:{en:"The panel lists every rejection: “flat too short”, “against HTF”, “no confirmation” — full transparency.",fa:"پنل هر رد را فهرست می‌کند: «تخت خیلی کوتاه»، «خلاف HTF»، «بدون تأیید» — شفافیت کامل."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"License",fa:"لایسنس"},{en:"Account-locked, online verification",fa:"قفل‌شده به حساب، تأیید آنلاین"}],
    [{en:"Scoring",fa:"امتیازدهی"},{en:"Flat duration, touch count, break strength",fa:"طول تخت، تعداد لمس، قدرت شکست"}],
    [{en:"Confirmation",fa:"تأیید"},{en:"Body ≥ ATR × multiplier, close beyond line",fa:"بدنه ≥ ATR × ضریب، بسته شدن فراتر از خط"}],
    [{en:"HTF filter",fa:"فیلتر HTF"},{en:"EMA direction on selected timeframe",fa:"جهت EMA در تایم‌فریم انتخابی"}]
  ]},
  sections:[
    {h:{en:"Not all lines are equal",fa:"همه خطوط برابر نیستند"},p:{en:"A 2-candle flat is noise; a 20-candle flat with 3 touches is a wall. Quality Line quantifies that difference so you only trade the walls.",fa:"یک تخت ۲ کندلی نویز است؛ یک تخت ۲۰ کندلی با ۳ لمس یک دیوار است. کوالیتی لاین آن تفاوت را کمّی می‌کند تا فقط دیوارها را معامله کنی."}},
    {h:{en:"Transparency over magic",fa:"شفافیت به‌جای جادو"},p:{en:"Every skipped signal tells you why. No hidden logic — just measurable quality and clear rules you can audit.",fa:"هر سیگنال ردشده دلیلش را می‌گوید. بدون منطق پنهان — فقط کیفیت قابل اندازه‌گیری و قوانین شفافی که می‌توانی ممیزی کنی."}}
  ],
  example:{title:{en:"GBPUSD — only the 92-score line fired",fa:"پوند/دلار — فقط خط با امتیاز ۹۲ شلیک کرد"},rows:[
    [{en:"Line A",fa:"خط A"},{en:"Score 41 — flat too short, skipped",fa:"امتیاز ۴۱ — تخت خیلی کوتاه، رد شد"}],
    [{en:"Line B",fa:"خط B"},{en:"Score 67 — against HTF trend, skipped",fa:"امتیاز ۶۷ — خلاف روند HTF، رد شد"}],
    [{en:"Line C",fa:"خط C"},{en:"Score 92 — 18-candle flat, 4 touches, strong break",fa:"امتیاز ۹۲ — تخت ۱۸ کندلی، ۴ لمس، شکست قوی"}],
    [{en:"Signal",fa:"سیگنال"},{en:"BUY arrow on confirmation candle",fa:"فلش BUY روی کندل تأیید"}],
    [{en:"Result",fa:"نتیجه"},{en:"TP2 hit · +2.0R",fa:"TP2 خورد · +۲٫۰R"}]
  ]},
  videos:[], ctas:[{kind:"gold",en:"Get license →",fa:"دریافت لایسنس ←",href:"/purchase.html?product=ichimquality"}],
  guide:null,
  faq:[
    {q:{en:"Can I adjust the quality threshold?",fa:"آیا می‌توانم آستانه کیفیت را تنظیم کنم؟"},a:{en:"Yes, via Inputs → Min Quality Score.",fa:"بله، از طریق Inputs → Min Quality Score."}},
    {q:{en:"Does it work on all symbols?",fa:"روی همه نمادها کار می‌کند؟"},a:{en:"Yes, but results vary by volatility. Always backtest first.",fa:"بله، ولی نتایج بر اساس نوسان متفاوت است. همیشه اول بک‌تست کنید."}}
  ]
};

PCONTENT["structureflow"] = {
  icon:"strat", img:"structureflow", images:["/images/products/structureflow.png"],
  badge:{en:"Analysis Suite",fa:"مجموعه تحلیل"}, badgeKind:"paid",
  name:{en:"MAHQuant StructureFlow",fa:"ماه‌کوانت استراکچرفلو"},
  tag:{en:"MT5 Indicator",fa:"اندیکاتور MT5"},
  tagline:{en:"Market structure decoded: BOS/CHoCH breaks, Origin & Flip order blocks, and break-candle quality scoring with full trade simulation.",fa:"ساختار بازار رمزگشایی‌شده: شکست‌های BOS/CHoCH، اوردر بلاک‌های Origin و Flip، و امتیازدهی کیفیت کندل شکست با شبیه‌سازی کامل معاملات."},
  price:{en:"From $25",fa:"از ۲۵ دلار"}, priceNum:"25",
  features:[
    {en:"<b>BOS / CHoCH detection</b> — internal and swing layers with wick-sweep logic to filter out fake breaks.",fa:"<b>تشخیص BOS/CHoCH</b> — لایه‌های internal و swing با منطق wick-sweep برای فیلتر شکست‌های فیک."},
    {en:"<b>Origin & Flip order blocks</b> — strong-zone 2/4 candle engulf patterns with FVG validation.",fa:"<b>اوردر بلاک‌های Origin و Flip</b> — الگوهای strong-zone ۲/۴ کندلی انگالف با اعتبارسنجی FVG."},
    {en:"<b>Break-candle quality score</b> — grades (A/B/C) based on body%, break%, and opposite wick%.",fa:"<b>امتیاز کیفیت کندل شکست</b> — درجه‌بندی (A/B/C) بر اساس بدنه٪، شکست٪ و شدو مخالف٪."},
    {en:"<b>Entry 1 + Entry 2</b> — pullback limit orders with independent targets and expiry management.",fa:"<b>ورود ۱ + ورود ۲</b> — سفارش‌های لیمیت در پولبک با اهداف مستقل و مدیریت انقضا."},
    {en:"<b>Full trade simulation</b> — RF, partial exits, trailing stops, and CSV export for deep analysis.",fa:"<b>شبیه‌سازی کامل معاملات</b> — RF، خروج بخشی، تریلینگ استاپ، و خروجی CSV برای تحلیل عمیق."}
  ],
  how:[
    {h:{en:"Map the structure",fa:"نقشه‌برداری ساختار"},p:{en:"The engine tracks internal and swing pivots, identifying valid BOS and CHoCH breaks while ignoring mere data shifts.",fa:"موتور پیوت‌های internal و swing را ردیابی و شکست‌های معتبر BOS و CHoCH را شناسایی می‌کند و جابجایی‌های ساده داده را نادیده می‌گیرد."}},
    {h:{en:"Validate the break or OB",fa:"اعتبارسنجی شکست یا OB"},p:{en:"Signals fire on high-quality break candles or retraces into Origin/Flip order blocks that meet strong-zone engulf and FVG criteria.",fa:"سیگنال‌ها روی کندل‌های شکست باکیفیت یا پولبک‌ها به اوردر بلاک‌های Origin/Flip که معیارهای انگالف strong-zone و FVG را دارند شلیک می‌شوند."}},
    {h:{en:"Manage the trade",fa:"مدیریت معامله"},p:{en:"The simulator applies your Risk-Free, partial exit, and trailing stop rules to every historical signal, showing the true edge.",fa:"شبیه‌ساز قوانین Risk-Free، خروج بخشی و تریلینگ استاپ شما را روی هر سیگنال تاریخی اعمال و لبه واقعی را نشان می‌دهد."}},
    {h:{en:"Export and analyze",fa:"خروجی و تحلیل"},p:{en:"Use the CSV export to dive into every BOS and closed trade, filtering by quality score, OB type, or market phase.",fa:"از خروجی CSV برای بررسی عمیق هر BOS و معامله بسته‌شده استفاده کنید و بر اساس امتیاز کیفیت، نوع OB یا فاز بازار فیلتر کنید."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"License",fa:"لایسنس"},{en:"Account-locked, online verification",fa:"قفل‌شده به حساب، تأیید آنلاین"}],
    [{en:"Signals",fa:"سیگنال‌ها"},{en:"BOS, CHoCH, Origin OB, Flip OB",fa:"BOS، CHoCH، اوردر بلاک Origin، اوردر بلاک Flip"}],
    [{en:"Management",fa:"مدیریت"},{en:"RF, Partial, Trailing, Entry 2",fa:"RF، خروج بخشی، تریلینگ، ورود ۲"}],
    [{en:"Statistics",fa:"آمار"},{en:"Win rate, Net R, Max DD, CSV export",fa:"نرخ برد، خالص R، حداکثر DD، خروجی CSV"}]
  ]},
  sections:[
    {h:{en:"Why structure matters",fa:"چرا ساختار مهم است"},p:{en:"Indicators lag, but market structure leads. By reading the actual breaks of internal and swing pivots, StructureFlow puts you on the right side of the institutional flow before the crowd catches on.",fa:"اندیکاتورها تأخیر دارند، اما ساختار بازار پیشرو است. با خواندن شکست‌های واقعی پیوت‌های internal و swing، استراکچرفلو شما را پیش از آنکه جمعیت متوجه شود در سمت درست جریان نهادی قرار می‌دهد."}},
    {h:{en:"The strong-zone filter",fa:"فیلتر strong-zone"},p:{en:"Most order block tools draw every minor pullback. StructureFlow requires a 2- or 4-candle full engulf pattern and a confirmed FVG, stripping away the noise and leaving only the zones where smart money actually stepped in.",fa:"اکثر ابزارهای اوردر بلاک هر پولبک جزئی را رسم می‌کنند. استراکچرفلو نیاز به الگوی انگالف کامل ۲ یا ۴ کندلی و یک FVG تأییدشده دارد، نویز را حذف و فقط نواحی‌ای را باقی می‌گذارد که پول هوشمند واقعاً وارد آن‌ها شده است."}}
  ],
  example:{title:{en:"Gold — Flip OB retrace",fa:"طلا — پولبک به اوردر بلاک Flip"},rows:[
    [{en:"Structure",fa:"ساختار"},{en:"Bullish BOS breaks internal swing high",fa:"BOS صعودی سقف internal را می‌شکند"}],
    [{en:"OB Formation",fa:"تشکیل OB"},{en:"Flip OB forms at the last healthy pullback",fa:"اوردر بلاک Flip در آخرین پولبک سالم تشکیل می‌شود"}],
    [{en:"Validation",fa:"اعتبارسنجی"},{en:"Strong-zone engulf + 15-pip FVG confirmed",fa:"انگالف strong-zone + FVG ۱۵ پیپی تأیید شد"}],
    [{en:"Entry",fa:"ورود"},{en:"Limit fill at OB edge · SL below FVG",fa:"پر شدن لیمیت در لبه OB · SL زیر FVG"}],
    [{en:"Result",fa:"نتیجه"},{en:"TP2 hit · +4.2R · RF locked",fa:"TP2 خورد · +۴٫۲R · RF قفل شد"}]
  ]},
  videos:[], ctas:[{kind:"gold",en:"Get license →",fa:"دریافت لایسنس ←",href:"/purchase.html?product=structureflow"}],
  guide:null,
  faq:[
    {q:{en:"Does it repaint?",fa:"آیا ریپینت می‌کند؟"},a:{en:"No. Swings are confirmed only after N closed candles, and signals are locked on the bar close. The structure never moves backwards.",fa:"خیر. سوینگ‌ها فقط پس از N کندل بسته‌شده تأیید می‌شوند و سیگنال‌ها در بسته شدن کندل قفل می‌شوند. ساختار هرگز به عقب برنمی‌گردد."}},
    {q:{en:"Can I use it with other indicators?",fa:"آیا می‌توانم آن را با اندیکاتورهای دیگر استفاده کنم؟"},a:{en:"Absolutely. It pairs perfectly with Ichi Radar for trend direction or DivergenceScope for momentum confirmation.",fa:"قطعاً. به خوبی با Ichi Radar برای جهت روند یا DivergenceScope برای تأیید مومنتوم جفت می‌شود."}}
  ]
};

PCONTENT["divergencescope"] = {
  icon:"diverg", img:"divergencescope", images:["/images/products/divergencescope.png"],
  badge:{en:"Analysis Suite",fa:"مجموعه تحلیل"}, badgeKind:"paid",
  name:{en:"MAHQuant DivergenceScope",fa:"ماه‌کوانت دیورجنس‌اسکوپ"},
  tag:{en:"MT5 Indicator",fa:"اندیکاتور MT5"},
  tagline:{en:"Divergence meets structure: up to 10 oscillators must agree, and only at a meaningful level inside an active session.",fa:"واگرایی با ساختار بازار ملاقات می‌کند: تا ۱۰ اسیلاتور باید توافق کنند، و فقط در یک سطح معنادار داخل یک سشن فعال."},
  price:{en:"From $22",fa:"از ۲۲ دلار"}, priceNum:"22",
  features:[
    {en:"<b>Up to 10 oscillators</b> — RSI, MACD, Stoch, CCI, OBV, MFI and more must concur.",fa:"<b>تا ۱۰ اسیلاتور</b> — RSI، MACD، Stoch، CCI، OBV، MFI و بیشتر باید توافق کنند."},
    {en:"<b>Validated levels only</b> — PDH/PDL, PWH/PWL, swing extremes, live order blocks.",fa:"<b>فقط سطوح معتبر</b> — PDH/PDL، PWH/PWL، ekstremهای سوینگ، اوردر بلاک زنده."},
    {en:"<b>Market structure overlay</b> — BOS/CHoCH, order blocks and fair value gaps drawn automatically.",fa:"<b>پوشش ساختار بازار</b> — BOS/CHoCH، اوردر بلاک و شکاف ارزش منصفانه خودکار رسم می‌شوند."},
    {en:"<b>Global session boxes</b> — Sydney, Tokyo, London, New York with UTC offset.",fa:"<b>جعبه‌های سشن جهانی</b> — سیدنی، توکیو، لندن، نیویورک با آفست UTC."},
    {en:"<b>Built-in simulation</b> — win rate, net pips/R/$, max drawdown on history.",fa:"<b>شبیه‌سازی داخلی</b> — نرخ برد، خالص پیپ/R/$، حداکثر دراوداون روی تاریخچه."}
  ],
  how:[
    {h:{en:"Detect pivots & compare",fa:"پیوت‌ها را تشخیص و مقایسه کن"},p:{en:"Pivots are found on price; each is compared against earlier pivots across every enabled oscillator.",fa:"پیوت‌ها روی قیمت پیدا می‌شوند؛ هر کدام با پیوت‌های قبلی در تمام اسیلاتورهای فعال مقایسه می‌شود."}},
    {h:{en:"Require confluence",fa:"هم‌گرایی را شرط کن"},p:{en:"If ≥ MinCount oscillators diverge AND the pivot sits at a validated level AND inside an active session, a candidate forms.",fa:"اگر ≥ MinCount اسیلاتور واگرایی نشان دهند و پیوت در سطح معتبر و داخل سشن فعال باشد، کاندید تشکیل می‌شود."}},
    {h:{en:"Confirm with a candle",fa:"با کندل تأیید کن"},p:{en:"An optional engulfing candle in the signal direction finalizes the entry; otherwise the close of the pivot bar suffices.",fa:"یک کندل انگالفینگ اختیاری در جهت سیگنال ورود را نهایی می‌کند؛ وگرنه بسته شدن کندل پیوت کافی است."}},
    {h:{en:"Review full statistics",fa:"آمار کامل را مرور کن"},p:{en:"The RESULTS tab shows every simulated trade: win rate, net R, net $, max consecutive losses and drawdown.",fa:"تب RESULTS هر معامله شبیه‌سازی‌شده را نشان می‌دهد: نرخ برد، خالص R، خالص دلار، حداکثر باخت متوالی و دراوداون."}}
  ],
  specs:{rows:[
    [{en:"Platform",fa:"پلتفرم"},{en:"MetaTrader 5",fa:"متاتریدر ۵"}],
    [{en:"License",fa:"لایسنس"},{en:"Account-locked, online verification",fa:"قفل‌شده به حساب، تأیید آنلاین"}],
    [{en:"Oscillators",fa:"اسیلاتورها"},{en:"RSI, MACD, Stoch, CCI, Mom, OBV, VWMACD, CMF, MFI + custom",fa:"RSI، MACD، Stoch، CCI، Mom، OBV، VWMACD، CMF، MFI + سفارشی"}],
    [{en:"Structure",fa:"ساختار"},{en:"BOS/CHoCH (internal + swing), OB, FVG",fa:"BOS/CHoCH (داخلی + سوینگ)، OB، FVG"}],
    [{en:"Sessions",fa:"سشن‌ها"},{en:"Sydney, Tokyo, London, New York (UTC adjustable)",fa:"سیدنی، توکیو، لندن، نیویورک (UTC قابل تنظیم)"}]
  ]},
  sections:[
    {h:{en:"Why confluence matters",fa:"چرا هم‌گرایی مهم است"},p:{en:"A single oscillator can lie. Ten agreeing at a key level inside the London session? That is a story worth trading — the kind of edge retail traders rarely see.",fa:"یک اسیلاتور می‌تواند دروغ بگوید. ده تا که در یک سطح کلیدی داخل سشن لندن توافق کنند؟ این داستانی است که ارزش معامله دارد — همان لبه‌ای که معامله‌گران خرد به‌ندرت می‌بینند."}},
    {h:{en:"Structure confirms divergence",fa:"ساختار واگرایی را تأیید می‌کند"},p:{en:"Divergence without structure is noise. BOS/CHoCH and order blocks provide the context that turns a wobble into a high-probability setup.",fa:"واگرایی بدون ساختار نویز است. BOS/CHoCH و اوردر بلاک‌ها زمینه‌ای فراهم می‌کنند که یک لرزش را به ستاپ با احتمال بالا تبدیل می‌کند."}}
  ],
  example:{title:{en:"BTC — 7 oscillators agree at weekly support",fa:"بیت‌کوین — ۷ اسیلاتور در حمایت هفتگی توافق می‌کنند"},rows:[
    [{en:"Level",fa:"سطح"},{en:"Previous weekly low at 61,200",fa:"کف هفته قبل در ۶۱٬۲۰۰"}],
    [{en:"Session",fa:"سشن"},{en:"London open — kill zone active",fa:"گشایش لندن — Kill Zone فعال"}],
    [{en:"Oscillators",fa:"اسیلاتورها"},{en:"RSI, MACD, Stoch, CCI, OBV, CMF, MFI all bullish-diverge",fa:"RSI، MACD، Stoch، CCI، OBV، CMF، MFI همه واگرایی صعودی"}],
    [{en:"Structure",fa:"ساختار"},{en:"Bullish order block underneath",fa:"اوردر بلاک صعودی زیرین"}],
    [{en:"Result",fa:"نتیجه"},{en:"BUY · TP hit · +3.1R",fa:"BUY · TP خورد · +۳٫۱R"}]
  ]},
  videos:[], ctas:[{kind:"gold",en:"Get license →",fa:"دریافت لایسنس ←",href:"/purchase.html?product=divergencescope"}],
  guide:null,
  faq:[
    {q:{en:"Can I choose which oscillators to use?",fa:"آیا می‌توانم انتخاب کنم کدام اسیلاتورها استفاده شوند؟"},a:{en:"Yes, each has an on/off toggle in Inputs.",fa:"بله، هر کدام کلید روشن/خاموش در Inputs دارد."}},
    {q:{en:"Does it draw the divergence lines?",fa:"آیا خطوط واگرایی را رسم می‌کند؟"},a:{en:"Yes, regular and hidden divergences are drawn with color-coded lines.",fa:"بله، واگرایی‌های معمولی و مخفی با خطوط رنگی رسم می‌شوند."}}
  ]
};

})();
