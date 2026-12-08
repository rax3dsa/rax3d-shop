const FORCEEN=document.documentElement.dataset.lang==="en";   /* static English pages (en.html, en-<id>.html): the language is fixed by the page, not by the stored choice */
/* PRICE and WEIGHT live in index.html (#pdata): the payment worker re-prices carts by reading them from there. Edit them there only. */
const _pd=document.getElementById("pdata").textContent;
const PRICE=JSON.parse(_pd.match(/const PRICE=(\{.*?\});/)[1]);
const WEIGHT=Object.fromEntries([..._pd.match(/const WEIGHT=\{([\s\S]*?)\};/)[1].matchAll(/(\w+):([\d.]+)/g)].map(x=>[x[1],+x[2]]));
const IMG={"nutbowl": {"thumb": "thumbs/nutbowl.jpg"}, "rubyr": {"thumb": "thumbs/rubyr.jpg"}, "eidcard": {"thumb": "thumbs/eidcard.jpg"}, "wastedcd": {"thumb": "thumbs/wastedcd.jpg"}, "wasteddg": {"thumb": "thumbs/wasteddg.jpg"}, "batspin": {"thumb": "thumbs/batspin.jpg"}, "glring": {"thumb": "thumbs/glring.jpg"}, "redline": {"thumb": "thumbs/redline.jpg"}, "cool": {"thumb": "thumbs/cool.jpg"}, "hdcookie": {"thumb": "thumbs/hdcookie.jpg"}, "batbox": {"thumb": "thumbs/batbox.jpg"}, "hdbuddy": {"thumb": "thumbs/hdbuddy.jpg"}, "hdtray": {"thumb": "thumbs/hdtray.jpg"}, "hdclock": {"thumb": "thumbs/hdclock.jpg"}, "wilson": {"thumb": "thumbs/wilson.jpg"}, "snoopy": {"thumb": "thumbs/snoopy.jpg"}, "pcorn": {"thumb": "thumbs/pcorn.jpg"}, "gmug": {"thumb": "thumbs/gmug.jpg"}, "drip": {"thumb": "thumbs/drip.jpg"}, "dripl": {"thumb": "thumbs/dripl.jpg"}, "dletters": {"thumb": "thumbs/dletters.jpg"}, "dflowers": {"thumb": "thumbs/dflowers.jpg"}, "dflowersa": {"thumb": "thumbs/dflowers.jpg"}, "knobs": {"thumb": "thumbs/knobs.jpg"}, "xkit": {"thumb": "thumbs/xkit.jpg"}, "ttt": {"thumb": "thumbs/ttt.jpg"}, "fncs": {"thumb": "thumbs/fncs.jpg"}, "fish": {"thumb": "thumbs/fish.jpg"}, "disney": {"thumb": "thumbs/disney.jpg"}, "crown": {"thumb": "thumbs/crown.jpg"}, "ltr": {"thumb": "thumbs/ltr.jpg"}, "d2": {"thumb": "thumbs/d2.jpg"}, "d5": {"thumb": "thumbs/d5.jpg"}, "d6": {"thumb": "thumbs/d6.jpg"}, "skel": {"thumb": "thumbs/skel.jpg"}, "lamp": {"thumb": "thumbs/lamp.jpg"}, "lampman": {"thumb": "thumbs/lampman.jpg"}, "pmaskl": {"thumb": "thumbs/pmaskl.jpg"}, "pmaskm": {"thumb": "thumbs/pmaskm.jpg"}, "pmasks": {"thumb": "thumbs/pmasks.jpg"}, "cubea": {"thumb": "thumbs/cubea.jpg"}, "cubeb": {"thumb": "thumbs/cubeb.jpg"}, "ks1": {"thumb": "thumbs/ks1.jpg"}, "ks2": {"thumb": "thumbs/ks2.jpg"}, "ks3": {"thumb": "thumbs/ks3.jpg"}, "kcm": {"thumb": "thumbs/kcm.jpg"}, "chips": {"thumb": "thumbs/chips.jpg"}, "pringles": {"thumb": "thumbs/pringles.jpg"}, "clips": {"thumb": "thumbs/clips.jpg"}, "monk": {"thumb": "thumbs/monk.jpg"}, "ghost": {"thumb": "thumbs/ghost.jpg"}, "abst": {"thumb": "thumbs/abst.jpg"}, "w1": {"thumb": "thumbs/w1.jpg"}, "w2": {"thumb": "thumbs/w2.jpg"}, "w4": {"thumb": "thumbs/w4.jpg"}, "w5": {"thumb": "thumbs/w5.jpg"}, "vase": {"thumb": "thumbs/vase.jpg"}, "vase2": {"thumb": "thumbs/vase2.jpg"}, "vase3": {"thumb": "thumbs/vase3.jpg"}};
const COLORS=[["اللون الأساسي",null],["أبيض","#f3f1ec"],["أسود","#242424"],["رمادي","#8f969a"],["أحمر","#cc2f2f"],["برتقالي","#ee7a1f"],["أصفر","#f2c22c"],["أخضر","#2f9a57"],["أزرق","#2a5cc8"],["بنفسجي","#7a4cc2"],["وردي","#ee6f9e"],["ذهبي","#c79a32"],["بني","#6e4a2e"]];
/* dynamic colours (owner 11-27): every colour registered in a site-linked stock type shows on the site by itself (Blue Sky is not Blue, Dark green is not Green); a colour deleted from stock stays here marked "غير متوفر". They are appended after the 13 fixed ones (indexes never change), come from the worker GET /stock `colors`, and the last list is cached in localStorage `rax3d_dyn` so carts and pages render them at once. They have no pre-rendered photos: choosing one opens the 3D view in that colour. */
const BASEN=13,DYN_EN={};
function extendColors(list){let n=0;const k=s=>String(s||"").replace(/[ً-ٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim();
 (Array.isArray(list)?list:[]).slice(0,40).forEach(c=>{if(!c||typeof c.ar!=="string"||!/^#[0-9a-f]{6}$/i.test(c.h||""))return;DYN_EN[c.ar]=String(c.en||c.ar).slice(0,30);if(COLORS.some(x=>k(x[0])===k(c.ar)))return;COLORS.push([c.ar.slice(0,30),c.h]);n++});return n}
try{extendColors(JSON.parse(localStorage.getItem("rax3d_dyn")||"[]"))}catch(_){}
const XIMG={eidcard:[1,2].map(n=>`hq/eidcard-x${n}.webp`),w2:["hq/w2-x1.webp"],redline:[1,2,3,4,5].map(n=>`hq/redline-x${n}.webp`),hdcookie:["hq/hdcookie-x1.webp"],batbox:["hq/batbox-x1.webp"]};   /* extra photos per piece (shown as small buttons over the main image): hq/<id>-x1.webp ... */
const xth=id=>false?`<div class="xth">${[`hq/${id}-0.webp`,...XIMG[id]].map((s,i)=>`<button type="button" data-x="${s}"${i?"":' data-main="1"'} aria-pressed="${i===0}" aria-label="${DISTP[id]&&DISTP[id].v&&i?`تصميم ${i}`:`صورة ${i+1}`}"><img src="${s}" width="56" height="56" alt="" loading="lazy">${DISTP[id]&&DISTP[id].v&&i?`<i class="xn">${i}</i>`:""}</button>`).join("")}</div>`:"";
const HID=new Set([9]); /* purple: not stocked, hidden from every colour picker (index kept so the 13-image numbering and old carts stay valid) */
const OUT=new Set((()=>{try{const a=JSON.parse(localStorage.getItem("rax3d_out")||"null");if(Array.isArray(a))return COLORS.map((c,i)=>i&&a.includes(c[0])?i:0).filter(Boolean)}catch(_){}return[]})()); /* colours not in stock right now: last list from the invoicing app (stock tab, via the worker /stock), else 9 = purple */
const DUCK="تعليقة سيارة أو ديكور طبلون", KS="ميدالية مفاتيح وستاند جوال", XB="إكسسوار مكينة xBloom";
/* PRICES:START — generated from the invoicing-app formula (print file weight + time, shared settings). [single, wholesale(=set)] */
const OLD={};
/* عروض خاصة: DISTOFF = سعر الحبة المخفّض لشريحة توزيعات {id:{الكمية:سعر الحبة}}. أي قطعة لها سعر قديم في OLD أو عرض في DISTOFF تظهر تلقائيًا في قسم «التخفيضات» وعليها شارة «عرض خاص». */
const DISTOFF={cool:{100:2.50},eidcard:{100:3.85},"eidcard#1":{100:5.00},"eidcard#2":{100:3.85},redline:{100:2.65},"redline#1":{100:2.70},"redline#2":{100:2.45},"redline#3":{100:4.00}},SALE_CAT="التخفيضات",isSale=id=>!!(OLD[id]||(DISTOFF[id]&&Object.keys(DISTOFF[id]).length));
/* PRICES:END */
const ITEMS=[
 {id:"eidcard",cat:"التوزيعات",name:"بطاقة العيدية",use:"بطاقة تحمل العيدية بتصميمين لتوزيعات العيد، ابتداءً من 50 حبة",sp:1},
 {id:"redline",cat:"التوزيعات",name:"السعودية خط أحمر",use:"خمسة تصاميم وطنية مجسمة للتوزيعات، ابتداءً من 50 حبة",sp:1},
 {id:"cool",cat:"التوزيعات",name:"البطة الكول",use:"بطة بنظارة وقبعة للتوزيعات والمناسبات، ابتداءً من 50 حبة",sp:1},
 {id:"hdcookie",cat:"سناك وضيافة",name:"قاطعة كوكيز مجنّحة",use:"قاطعة عجين بشعار مجنّح تطبعه بارزًا على كل كوكيز، للضيافة والهدايا"},
 {id:"d2",cat:"إكسسوارات السيارة",name:"البطة الرايقة",use:DUCK},
 {id:"d5",cat:"إكسسوارات السيارة",name:"البطة الكيوت",use:DUCK},
 {id:"d6",cat:"إكسسوارات السيارة",name:"بطة اليوغا",use:DUCK},
 {id:"skel",cat:"ميداليات",name:"هيكل عظمي",use:"ميدالية أو ديكور مكتب"},
 {id:"ks1",cat:"ميداليات",name:"ميدالية وستاند جوال، ثلاثي",use:KS},
 {id:"ks2",cat:"ميداليات",name:"ميدالية وستاند جوال، مدمج",use:KS},
 {id:"ks3",cat:"ميداليات",name:"ميدالية وستاند جوال، إطار",use:KS},
 {id:"kcm",cat:"ميداليات",name:"ميدالية مكينة القهوة",use:"ميدالية مفاتيح"},
 {id:"drip",cat:"إكسسوارات القهوة",name:"نيقوشيتر لأومني دريبر xBloom",use:XB,vg:"dripg",vt:"التصميم",vl:"تصميم 1",vs:"54 مم"},
 {id:"dripl",cat:"إكسسوارات القهوة",name:"نيقوشيتر لأومني دريبر xBloom",use:XB,vg:"dripg",vt:"التصميم",vl:"تصميم 2",vs:"79 مم",hid:true},
 {id:"knobs",cat:"إكسسوارات القهوة",name:"طقم 3 مقابض ريترو xBloom Studio",use:XB},
 {id:"xkit",cat:"إكسسوارات القهوة",name:"طقم حامل وكوب جانبي مع غطاء xBloom",use:XB},
 {id:"chips",cat:"سناك وضيافة",name:"حامل علبة الشيبس",use:"حامل مع صينية، والعبارة حسب طلبك"},
 {id:"pringles",cat:"سناك وضيافة",name:"حامل العلب الأسطوانية مع صينية",use:"حامل مع صينية لعلب الشيبس الأسطوانية"},
 {id:"clips",cat:"سناك وضيافة",name:"صحون الشيبس",use:"صحن صغير للشيبس"},
 {id:"monk",cat:"إكسسوارات المكتب",name:"الحكماء الثلاثة",use:"ديكور مكتب أو رف"},
 {id:"abst",cat:"إكسسوارات المكتب",name:"الحكماء الثلاثة، تجريدي",use:"ديكور مكتب أو رف"},
 {id:"ghost",cat:"إكسسوارات المكتب",name:"الحكماء الثلاثة، بالأقنعة",use:"ديكور مكتب أو رف"},
 {id:"vase",cat:"الديكور",name:"مزهرية حلزونية",use:"مزهرية ديكور للورد الصناعي أو المجفف"},
 {id:"vase2",cat:"الديكور",name:"مزهرية الموجة",use:"مزهرية طويلة للورد الصناعي أو المجفف"},
 {id:"vase3",cat:"الديكور",name:"مزهرية الأضلاع",use:"مزهرية صغيرة لوردة أو ورد مجفف"},
 {id:"lamp",cat:"الإضاءات",name:"مصباح اللولب",use:"مصباح طاولة بتصميم لولبي، مع إضاءة LED"},
 {id:"lampman",cat:"الإضاءات",name:"مصباح الرجل الصغير",use:"مصباح طاولة على شكل رجل جالس بغطاء أسود، مع إضاءة LED"},
 {id:"cubea",cat:"الإضاءات",name:"مصباح المكعبات",use:"مصباح طاولة من مكعبات معلّقة، مع إضاءة LED",vg:"cube",vl:"تصميم 1",vs:"135 مم"},
 {id:"cubeb",cat:"الإضاءات",name:"مصباح المكعبات",use:"مصباح طاولة من مكعبات معلّقة، مع إضاءة LED",vg:"cube",vl:"تصميم 2",vs:"216 مم",hid:true},
 {id:"pmaskl",cat:"الديكور",name:"قناع اليقطين",use:"قناع يقطين مرعب للهالوين، للارتداء أو التعليق",vg:"pmask",vt:"المقاس",vl:"مقاس L",vs:"210 مم"},
 {id:"pmaskm",cat:"الديكور",name:"قناع اليقطين",use:"قناع يقطين مرعب للهالوين، للارتداء أو التعليق",vg:"pmask",vt:"المقاس",vl:"مقاس M",vs:"183 مم",hid:true},
 {id:"pmasks",cat:"الديكور",name:"قناع اليقطين",use:"قناع يقطين مرعب للهالوين، للارتداء أو التعليق",vg:"pmask",vt:"المقاس",vl:"مقاس S",vs:"157 مم",hid:true},
 {id:"ttt",cat:"ألعاب وقيمرز",name:"لعبة إكس أو",use:"لعبة إكس أو بحجم الجيب، تركيبها بدون غراء"},
 {id:"w1",cat:"ألعاب وقيمرز",name:"صفارة البط",use:"صفارة بصوت البط"},
 {id:"w2",cat:"ألعاب وقيمرز",name:"صفارة العصفور",use:"صفارة مائية: ماء قليل وانفخ فتسمع التغريد"},
 {id:"w4",cat:"ألعاب وقيمرز",name:"صفارة الجبن",use:"صفارة"},
 {id:"w5",cat:"ألعاب وقيمرز",name:"صفارة الجمجمة",use:"صفارة بصوت قوي"},
 {id:"fncs",cat:"ألعاب وقيمرز",name:"كأس البطولة",use:"كأس مجسّم بشعار البطولة على قاعدة"},
 {id:"fish",cat:"ألعاب وقيمرز",name:"كأس السمكة الأسطورية",use:"كأس سمكة ذهبية على قاعدة، قطعتان تركّبهما"},
 {id:"crown",cat:"ألعاب وقيمرز",name:"تاج الانتصار",use:"تاج الانتصار، ديكور أو هدية"},
 {id:"glring",cat:"ألعاب وقيمرز",name:"خاتم الفانوس",use:"خاتم مجسّم بشعار الفانوس، للهواة والهدايا"},
 {id:"batspin",cat:"ألعاب وقيمرز",name:"سبينر الخفاش",use:"سبينر بتصميم الخفاش بمحمل مدمج، يدور مباشرة بعد الطباعة"},
 {id:"wasteddg",cat:"ألعاب وقيمرز",name:"غطاء PS5 WASTED",use:"غطاء جانبي لجهاز PS5 بنقش WASTED بحروف حمراء على إطار أسود، بنسختين: بقارئ الأقراص أو الرقمية",vg:"wasted",vt:"النسخة",vl:"النسخة الرقمية",vs:"158×70 مم"},
 {id:"wastedcd",cat:"ألعاب وقيمرز",name:"غطاء PS5 WASTED",use:"غطاء جانبي لجهاز PS5 بنقش WASTED بحروف حمراء على إطار أسود، بنسختين: بقارئ الأقراص أو الرقمية",vg:"wasted",vt:"النسخة",vl:"بقارئ الأقراص",vs:"204×85 مم",hid:true},
 {id:"disney",cat:"الديكور",name:"لوحة الفأرين الجدارية",use:"لوحة جدارية بنقش ستنسل، تُثبت بلاصق"},
 {id:"snoopy",cat:"الديكور",name:"لوحة تشيل الجدارية",use:"لوحة جدارية بأربعة ألوان، كلمة CHILL بلونك، للغرفة أو المكتب"},
 {id:"batbox",cat:"إكسسوارات المكتب",name:"علبة تخزين البطاريات",use:"علبة بغطاء ومفصلات تنطبع قطعة واحدة، تتسع لـ18 بطارية AA و12 بطارية AAA وبطاريتين زر، للمكتب والمنزل"},
 {id:"wilson",cat:"سناك وضيافة",name:"كوب تيكي بالوجه",use:"كوب تيكي بوجه مميز، يتسع لكوب بلاستيك 9 أونس يوضع بداخله، للديكور والضيافة"},
 {id:"hdclock",cat:"الديكور",name:"ساعة جدارية لعشاق الدراجات",use:"ساعة جدارية بشعار ثلاثي الأبعاد، عرضها 25 سم ومعها ميكانيزم الساعة، لغرف المحبين والمرآب"},
 {id:"hdtray",cat:"إكسسوارات المكتب",name:"صينية مجنّحة لحفظ الأغراض",use:"صينية بتصميم مجنّح، لحفظ المفاتيح والمحفظة والعملات والسماعات"},
 {id:"hdbuddy",cat:"إكسسوارات السيارة",name:"مجسم الدراجين المتحرك",use:"مجسم بأرجل متحركة، يُطبع جاهزًا بدون تركيب، هدية ظريفة للمكتب أو السيارة"},
 {id:"pcorn",cat:"إكسسوارات المكتب",name:"كوب أقلام الأبطال",use:"كوب أقلام بشعار بطل خارق، يرتّب مكتبك وهدية لمحبي الأبطال"},
 {id:"gmug",cat:"إكسسوارات المكتب",name:"كوب الجمجمة الصارخة",use:"كوب بوجه جمجمة وزخارف، للديكور أو حفظ الأقلام"},
 {id:"ltr",cat:"الديكور",name:"حرف باسمك",use:"حرف مع اسمك وقلوب وزهرة، والاسم حسب طلبك"},
 {id:"rubyr",cat:"الديكور",name:"مزهرية حرف R باسم RUBY",use:"مزهرية حرف R كبير باسم RUBY على القاعدة، بحوض خلفي للزهور، قطعة واحدة"},
 {id:"nutbowl",cat:"سناك وضيافة",name:"وعاء الفستق بصينية وغطاء",use:"وعاء تقديم بثلاث خانات للمكسرات مع حاوية للقشور وغطاء، للضيافة والجلسات"}
];
/* piece weight in grams (from Bambu Studio). Fill as: d1:24 */
/* original size in mm [X width, Y depth, Z height]. Fill as: d1:[60,55,80] */
const DIM={
 rubyr:[132,79,165],nutbowl:[200,200,84],
 wastedcd:[85,204,6],wasteddg:[158,70,4],glring:[48,33,50],batspin:[67,102,6],
 hdcookie:[100,71,11],batbox:[188,150,32],
 drip:[73,74,54],
 dripl:[73,74,79],
 knobs:[20,20,13],
 xkit:[166,209,13],
 ks3:[39,66,12],
 ks2:[81,62,31],
 crown:[56,51,34],
 fish:[117,145,175],
 fncs:[94,62,153],
 ttt:[69,81,15],
 kcm:[22,53,25],
 disney:[207,173,3],
 chips:[81,222,81],
 clips:[61,79,57],
 pringles:[82,227,82],
 monk:[157,73,84],
 ghost:[139,76,73],abst:[184,69,100],ks1:[46,100,20],w1:[37,37,80],w2:[86,45,61],w4:[45,35,21],w5:[63,43,51],
 vase:[150,150,150],
 vase2:[143,146,180],
 vase3:[48,48,119],
 ltr:[163,21,177],
 d2:[19,39,36],d5:[25,25,30],d6:[28,69,75],skel:[129,116,16],pmaskl:[210,140,225],pmaskm:[183,122,196],pmasks:[157,105,169],lamp:[94,94,245],lampman:[139,163,233],cubea:[122,122,135],cubeb:[122,122,216],gmug:[92,114,119],pcorn:[95,93,100],snoopy:[162,136,10],wilson:[140,142,139],hdclock:[249,245,14],hdtray:[240,150,30],hdbuddy:[69,46,49],
};
const MAXD=255;
/* وصف تسويقي لكل قطعة (يظهر في صفحة القطعة وفي وصف محركات البحث). المتغيرات المخفية (vg) ترث وصف أول قطعة من مجموعتها. أضف وصفاً هنا مع كل قطعة جديدة. */
const DESC={"rubyr": "مزهرية على شكل حرف R كبير بالاسم الذي تختاره (RUBY افتراضيًا) بارز على القاعدة، بحوض خلفي للزهور، تُطبع قطعة واحدة بلونك.", "nutbowl": "وعاء ضيافة بصينية من ثلاث خانات للفستق والمكسرات، تنزل القشور من فتحة المنتصف إلى الوعاء، مع غطاء محكم.", "eidcard": "بطاقة مجسمة تحمل العيدية بتصميمين: «هات العيدية اخبيها لك» و«خذها ولا تعلم أحد». ابتداءً من 50 حبة والطلب بالخاص.", "wastedcd": "نقش WASTED بحروف بارزة على إطار أسود، يعطي PS5 بقارئ الأقراص طابعًا جريئًا. تختار لون الحروف.", "wasteddg": "نقش WASTED بحروف بارزة على إطار أسود يعطي PS5 طابعًا جريئًا، بنسختين: بقارئ الأقراص أو الرقمية. تختار لون الحروف.", "glring": "خاتم أخضر مجسّم بشعار الفانوس بتفاصيل ناعمة، تطبعه بلونك. للهواة والهدايا وعشاق الأبطال.", "batspin": "سبينر الخفاش بمحمل كرات مدمج يدور مباشرة بعد الطباعة، بدون براغي أو قطع إضافية.", "redline": "خمسة تصاميم مجسمة بألوان الوطن لليوم الوطني ومناسباتك: «السعودية» و«خط أحمر» وخرائط وسيف. ابتداءً من 50 حبة بالخاص.", "cool": "بطة صفراء بنظارة سوداء وقبعة، مطبوعة بالأبعاد الثلاثية. توزيعات مميزة لمناسباتك وفعالياتك، ابتداءً من 50 حبة والطلب بالخاص.", "hdcookie": "قاطعة كوكيز بشعار مجنّح تقص العجين وتطبع الشعار بارزًا على كل قطعة، مقاسها 10×7 سم تقريبًا.", "batbox": "علبة مرتبة لحفظ البطاريات بغطاء ومفصلات، تتسع 18 بطارية AA و12 AAA وبطاريتين زر. البطاريات للتوضيح فقط.", "hdclock": "ساعة جدارية بشعار ثلاثي الأبعاد مع ميكانيزم الساعة، ديكور مميز لمحبي الدراجات والمرآب.","hdtray": "صينية بتصميم مجنّح، تلم مفاتيحك ومحفظتك وسماعاتك على المكتب أو الكوميدينو.","hdbuddy": "مجسم بأرجل متحركة، يُطبع جاهزًا بمفاصله بدون تركيب. هدية ظريفة للمكتب أو للسيارة.","d2": "بطة رايقة تعطي طبلون سيارتك شخصية ومزاج، وتبتسم لك كل ما ركبت. تختار لونها وتوصلك مطبوعة بدقة.","d5": "بطة كيوت صغيرة تضيف لمسة لطيفة لطبلون سيارتك أو مكتبك، وهدية خفيفة تفرّح من يستلمها. تختار لونها.","d6": "بطة بوضعية اليوغا، هادئة ومرحة، تهدّي مزاجك على الطبلون أو المكتب. تختار لونها.","skel": "هيكل عظمي بتصميم جريء ولافت، ميدالية أو ديكور مكتب لمحبي الطابع الغامض. تختار لونه.","ks1": "ميدالية مفاتيح وستاند للجوال في قطعة وحدة: تحملها معك وتنصب جوالك وقت ما تحتاج. بتصميم ثلاثي عملي، وتختار لونها.","ks2": "ميدالية مفاتيح وستاند للجوال بتصميم مدمج خفيف، تنصب جوالك أينما كنت وتبقى معك في مفاتيحك. تختار لونها.","ks3": "ميدالية مفاتيح وستاند للجوال بتصميم إطار أنيق، عملية للمشاهدة والمكالمات المرئية. تختار لونها.","kcm": "ميدالية على شكل مكينة قهوة لمحبي القهوة، وهدية خفيفة تعبّر عن ذوقهم. تختار لونها.","drip": "نيقوشيتر لأومني دريبر xBloom Studio بتصميمين: عامود قصير أو أطول، وتقدر تضيف حتى 3 حروف بلون تختاره.","knobs": "طقم 3 مقابض بطابع ريترو لجهاز xBloom Studio، يعطي جهازك روحًا كلاسيكية ولمسة تميّزه. تختار الألوان.","xkit": "طقم حامل وكوب جانبي مع غطاء لمكينة xBloom، يرتّب ركن القهوة ويجمع أغراضك في مكان واحد.","chips": "حامل علبة شيبس مع صينية، والعبارة عليه تكتبها أنت. ضيافة مرتبة وهدية مميزة لمحبي السناكات.","pringles": "حامل علب شيبس أسطوانية مع صينية، يرتّب جلستك وسهرات الأفلام والألعاب.","clips": "صحون صغيرة للشيبس تقسّم السناك وتخلي جلستك مرتبة ونظيفة.","monk": "قطعة ديكور رمزية من الحكماء الثلاثة، تضفي هدوء وحكمة على مكتبك أو رفك. تختار لونها.","abst": "نسخة تجريدية من الحكماء الثلاثة بخطوط حديثة، تناسب المكاتب والرفوف العصرية. تختار لونها.","ghost": "نسخة الحكماء الثلاثة بالأقنعة، بطابع غامض ولافت لمكتبك أو رفك. تختار لونها.","vase": "مزهرية حلزونية بارتفاع 15 سم تقريبًا، للورد الصناعي أو المجفف. تضيف حركة وأناقة لأي زاوية.","vase2": "مزهرية الموجة الطويلة، بارتفاع 18 سم تقريبًا، للورد الصناعي أو المجفف. تعطي رفك انسيابية.","vase3": "مزهرية الأضلاع الصغيرة، بارتفاع 12 سم تقريبًا، لوردة وحدة أو ورد مجفف. تناسب المكتب والطاولة الجانبية.","lamp": "مصباح طاولة بتصميم لولبي مع إضاءة LED، ينوّر زاويتك بدفء ويضيف لمسة ديكور. تختار لونه.","lampman": "مصباح طاولة على شكل رجل جالس بغطاء أسود مع إضاءة LED، قطعة ديكور تفتح الحديث.","cubea": "مصباح طاولة من مكعبات معلّقة بإضاءة LED تعطي المكان أجواء هادئة. بتصميمين: الأول 13.5 سم والثاني 21.6 سم ارتفاعًا.","pmaskl": "قناع يقطين مرعب للهالوين، للارتداء أو التعليق. متوفر بثلاثة مقاسات (L وM وS) حسب استخدامك.","ttt": "لعبة إكس أو بحجم الجيب، تركيبها بدون غراء. خذها معك وتسلّى مع أصحابك في أي مكان.","w1": "صفارة بصوت البط، مرحة وتضحك كل من يسمعها. تختار لونها.","w2": "صفارة مائية على شكل عصفور: صبّ قليلًا من الماء في الذيل وانفخ، وتسمع تغريدة عصفور حقيقية. بلون تختاره.","w4": "صفارة بتصميم الجبن الطريف، هدية صغيرة تضحك. تختار لونها.","w5": "صفارة جمجمة بصوت قوي، تلفت الانتباه وتناسب محبي الطابع الغامض.","fncs": "كأس مجسّم بشعار البطولة على قاعدة، لمحبي الألعاب وهواة جمع الكؤوس.","fish": "كأس السمكة الذهبية على قاعدة، قطعتان تركّبهما بنفسك. كأس يستاهل رف الانتصارات عند القيمرز.","crown": "تاج الانتصار، ديكور أو هدية لكل من يستاهل لقب البطل.","disney": "لوحة جدارية بنقش ستنسل لفأرين مرحين، تُثبت بلاصق بدون مسامير. تضيف مرحًا للغرفة أو المكتب.","snoopy": "لوحة تشيل الجدارية بأربعة ألوان، وكلمة CHILL بلونك المفضل. تهدّي أجواء غرفتك أو مكتبك.","wilson": "كوب تيكي بوجه مميز، يتسع لكوب بلاستيك 9 أونس يوضع بداخله. للديكور والضيافة.","pcorn": "كوب أقلام بشعار بطل خارق يرتّب مكتبك، وهدية رائعة لمحبي الأبطال.","gmug": "كوب بوجه جمجمة وزخارف، لحفظ الأقلام أو ديكور بطابع جريء.","ltr": "حرف باسمك مع قلوب وزهرة، والاسم حسب طلبك. هدية شخصية تفرّح من تحب."};
const DESC_EN={"rubyr": "A big letter R vase with the name you choose (RUBY by default) and a flower trough behind, one piece, in your colour.", "nutbowl": "A serving bowl with a three-section tray for pistachios and nuts, shells fall through the centre hole, plus a lid.", "eidcard": "A 3D Eidiyah card holder in two designs, for Eid giveaways. Starting from 50 pieces, ordered by message.", "wastedcd": "The WASTED lettering in raised letters on a black frame gives a disc-drive PS5 a bold look. Pick the letter colour.", "wasteddg": "Raised WASTED lettering on a black frame gives your PS5 a bold look, in disc or digital edition. Pick the letter colour.", "glring": "A 3D-printed ring with a lantern emblem and smooth detail, in your colour. For fans and gifts.", "batspin": "A sleek bat-design fidget spinner with a built-in ball bearing that spins right off the printer. No screws or extra parts.", "redline": "Five 3D designs in the national colours for National Day and your events. Starting from 50 pieces, by message.", "cool": "A yellow duck with sunglasses and a cap, 3D printed. Giveaways for your events, starting from 50 pieces, by message.", "hdcookie": "A winged-emblem cookie cutter that cuts the dough and embosses the emblem on every cookie, about 10 x 7 cm.", "batbox": "A tidy hinged box for batteries: holds 18 AA, 12 AAA and 2 button cells. Batteries shown for illustration only.", "hdclock": "A wall clock with a 3D emblem and a clock mechanism, a standout piece for riders and garages.","hdtray": "A winged tray, for keys, wallet and earbuds on a desk or nightstand.","hdbuddy": "A buddy figure with movable legs, printed with working joints and no assembly. A fun gift for desk or car.","d2": "A chill duck that gives your dashboard personality and a smile every time you get in. Pick its colour.","d5": "A small cute duck for your dashboard or desk, and a light gift that makes someone smile. Pick its colour.","d6": "A duck in a yoga pose, calm and playful, to settle your mood on the dashboard or desk. Pick its colour.","skel": "A skeleton with a bold, eye-catching design, a keychain or desk decor for fans of the mysterious look. Pick its colour.","ks1": "A keychain and phone stand in one piece: carry it and prop your phone up whenever you need. Pick its colour.","ks2": "A light, compact keychain and phone stand: prop your phone anywhere while it stays on your keys. Pick its colour.","ks3": "A keychain and phone stand with an elegant frame design, handy for watching videos and video calls. Pick its colour.","kcm": "A coffee machine keychain for coffee lovers, and a light gift that shows their taste. Pick its colour.","drip": "The Negotiator for the xBloom Omni Dripper in two designs, short or longer stem, with up to 3 letters in your colour.","knobs": "A set of 3 retro-style knobs for the xBloom Studio that gives your machine a classic feel. Pick the colours.","xkit": "A holder and side cup set with a lid for the xBloom machine, keeping your coffee corner tidy with everything in one place.","chips": "A chips can holder with a tray, with the phrase on it written by you. Neat serving and a special gift for snack lovers.","pringles": "A holder for tube-shaped chip cans with a tray that keeps your movie and gaming nights tidy.","clips": "Small chip plates that portion your snacks and keep your seating area neat and clean.","monk": "A symbolic decor piece of the Three Wise Ones, bringing calm and wisdom to your desk or shelf. Pick its colour.","abst": "An abstract take on the Three Wise Ones with modern lines, suited to contemporary desks and shelves. Pick its colour.","ghost": "The Three Wise Ones with masks, with a mysterious, eye-catching look for your desk or shelf. Pick its colour.","vase": "A spiral vase about 15 cm tall, for artificial or dried flowers. It adds movement and elegance to any corner.","vase2": "The tall Wave vase, about 18 cm, for artificial or dried flowers. It gives your shelf a flowing line.","vase3": "The small Ribbed vase, about 12 cm, for a single flower or dried stems. Suits a desk or side table.","lamp": "A table lamp with a spiral design and LED light that warms your corner and adds a decor touch. Pick its colour.","lampman": "A table lamp shaped like a seated man with a black shade and LED light, a decor piece that starts conversations.","cubea": "A table lamp of hanging cubes with LED light for a calm mood. Two designs: A, 13.5 cm tall, and B, 21.6 cm tall.","pmaskl": "A scary pumpkin mask for Halloween, to wear or hang. Three sizes (L, M and S) to suit your use.","ttt": "A pocket-sized X-O game that assembles without glue. Take it anywhere and play with your friends.","w1": "A duck-sound whistle that makes everyone who hears it laugh. Pick its colour.","w2": "A water bird whistle: pour a little water into the tail, blow, and hear a real bird chirp. In the colour you choose.","w4": "A whistle in a funny cheese design, a small gift that raises a smile. Pick its colour.","w5": "A skull whistle with a loud sound that grabs attention and suits fans of the mysterious look.","fncs": "A sculpted trophy with a championship emblem on a base, for gamers and trophy collectors.","fish": "A golden fish trophy on a base, two pieces you assemble yourself. A trophy that deserves a spot on a gamer's victory shelf.","crown": "The Victory Crown, decor or a gift for anyone who deserves the champion title.","disney": "A wall art piece with a stencil mouse-duo design, mounted with adhesive and no nails. Adds fun to a room or desk.","snoopy": "A Chill wall art in four colours, with the word CHILL in your favourite colour. Calms the mood of your room or desk.","wilson": "A tiki mug with a distinctive face that holds a 9 oz plastic cup inside it. For decor and serving.","pcorn": "A pen cup with a superhero emblem that tidies your desk, and a great gift for superhero fans.","gmug": "A mug with a skull face and ornaments, for holding pens or as bold decor.","ltr": "A letter with your name, hearts and a flower, with the name as you request. A personal gift that delights the one you love."};

/* product specs + longer details on every piece page (owner 12-04). SPEC: c/e = compatibility AR/EN, x/xe = extra paragraph AR/EN. Variants inherit from their lead piece. Add an entry with every new piece. */
const SPEC={"rubyr":{"c":"الزهور الطبيعية أو الصناعية في الحوض الخلفي","e":"Natural or artificial flowers in the back trough","x":"تُطبع قطعة واحدة بارتفاع نحو 16.5 سم، والاسم RUBY بارز على واجهة القاعدة. مناسبة للهدايا وديكور الطاولة والرف.","xe":"Printed in one piece about 16.5 cm tall, with the name RUBY raised on the front of the base. A good gift and a neat table or shelf decor."},"nutbowl":{"c":"الفستق والمكسرات والبذور","e":"Pistachios, nuts and seeds","x":"ثلاث قطع تركّبها: وعاء، وصينية بثلاث خانات، وغطاء. القشور تنزل من فتحة المنتصف إلى الوعاء تحت الصينية فتبقى الضيافة مرتبة. القطر نحو 20 سم.","xe":"Three parts you stack: a bowl, a three-section tray and a lid. Shells drop through the centre hole into the bowl under the tray, keeping the table tidy. About 20 cm across."},"eidcard":{"c":"بطاقة تحمل العيدية، بتصميمين تختار بينهما","e":"A card that holds the Eidiyah, in two designs","x":"تصلح كتوزيعة للعيد أو هدية على الطاولة، وتقدر تطلب خليطًا من التصميمين. الطلب بالخاص ابتداءً من 50 حبة، والسعر يظهر حسب الكمية.","xe":"A neat Eid giveaway or table gift, and you can order a mix of both designs. Ordered by message from 50 pieces, with the price shown by quantity."},"redline":{"c":"للتوزيعات والمناسبات الوطنية، بخمسة تصاميم","e":"Giveaways and national occasions, in five designs","x":"كل تصميم له رقمه وسعره حسب وزنه، وتقدر تطلب خليطًا من التصاميم في نفس الطلب. مناسبة لليوم الوطني ومناسبات الشركات والمدارس.","xe":"Each design has its own number and price by weight, and you can mix designs in one order. Suited to National Day and company or school events."},"cool":{"c":"للتوزيعات والمناسبات، تُركَّب عليها إضافات اختيارية","e":"Giveaways and events, with optional add-ons","x":"بطة صغيرة خفيفة، مناسبة لتوزيعات الأطفال والفعاليات، وتختار الإضافة اللي تناسبك: لاصق، ميدالية، مغناطيس، أو حبل يد أو سيارة.","xe":"A small, light duck for kids' giveaways and events, with the add-on you prefer: adhesive, keychain, magnet, or a hand or car strap."},"hdcookie":{"c":"العجين والكوكيز، المقاس نحو 10×7 سم","e":"Dough and cookies, about 10 x 7 cm","x":"تقص العجين وتطبع الشعار بارزًا على كل قطعة، فتطلع الكوكيز بشكل موحّد للضيافة والهدايا.","xe":"It cuts the dough and embosses the logo, so every cookie comes out the same for serving and gifts."},"d2":{"c":"طبلون السيارة أو المكتب","e":"Car dashboard or desk","x":"بطة صغيرة بوضعية رايقة تعطي مقصورة سيارتك أو مكتبك شخصية. وهي هدية خفيفة تناسب كل الأعمار.","xe":"A small chilled-out duck that gives your car cabin or desk some character, and an easy gift for any age."},"d5":{"c":"طبلون السيارة أو المكتب","e":"Car dashboard or desk","x":"بطة صغيرة بوجه لطيف، حجمها يناسب الطبلون أو المكتب، وتصلح هدية رمزية.","xe":"A small duck with a sweet face, sized for a dashboard or desk, and a nice token gift."},"d6":{"c":"طبلون السيارة أو المكتب","e":"Car dashboard or desk","x":"بطة بوضعية يوغا هادئة، قطعة مرحة تناسب من يحب التفاصيل الظريفة.","xe":"A duck in a calm yoga pose, a playful piece for anyone who loves cute details."},"skel":{"c":"المفاتيح أو مكتبك","e":"Keys or your desk","x":"هيكل بتفاصيل واضحة، تعلّقه مع مفاتيحك أو تضعه على المكتب كقطعة ديكور صغيرة.","xe":"A skeleton with crisp detail: hang it on your keys or set it on your desk as a small decor piece."},"ks1":{"c":"الجوالات (كستاند) والمفاتيح","e":"Phones (as a stand) and keys","x":"قطعة وحدة تجمع الميدالية والستاند بتصميم ثلاثي، تحملها مع مفاتيحك وتنصب جوالك وقت ما تحتاج.","xe":"One piece that is both keychain and stand, in a three-part design: keep it on your keys and prop your phone when needed."},"ks2":{"c":"الجوالات (كستاند) والمفاتيح","e":"Phones (as a stand) and keys","x":"تصميم مدمج خفيف يبقى مع المفاتيح، وتستعمله لنصب الجوال أثناء المشاهدة أو المكالمات المرئية.","xe":"A light, compact design that stays on your keys and props your phone for watching or video calls."},"ks3":{"c":"الجوالات (كستاند) والمفاتيح","e":"Phones (as a stand) and keys","x":"تصميم بإطار أنيق، عملي للمشاهدة والمكالمات المرئية وتعلّقه في المفاتيح.","xe":"An elegant framed design, handy for videos and video calls, and it hangs on your keys."},"kcm":{"c":"المفاتيح","e":"Keys","x":"ميدالية على شكل مكينة قهوة، هدية خفيفة لمحبي القهوة.","xe":"A coffee-machine keychain, a light gift for coffee lovers."},"drip":{"c":"جهاز xBloom Studio (إكسسوار غير رسمي)","e":"xBloom Studio machine (unofficial accessory)","x":"يُطبع بتصميمين: عامود قصير بارتفاع 54 مم أو عامود أطول بارتفاع 79 مم، وتقدر تضيف حتى 3 حروف بلون تختاره في صفحة التخصيص.","xe":"Printed in two designs: a short 54 mm stem or a longer 79 mm stem, and you can add up to 3 letters in your colour on the customise page."},"knobs":{"c":"جهاز xBloom Studio (إكسسوار غير رسمي)","e":"xBloom Studio machine (unofficial accessory)","x":"ثلاثة مقابض بطابع ريترو تعطي جهازك مظهرًا كلاسيكيًا، وتختار ألوانها.","xe":"Three retro knobs that give your machine a classic look, in colours you choose."},"xkit":{"c":"مكينة xBloom (إكسسوار غير رسمي)","e":"xBloom machine (unofficial accessory)","x":"طقم يجمع حاملًا وكوبًا جانبيًا مع غطاء، يرتّب ركن القهوة ويجمع أغراضك في مكان واحد.","xe":"A set with a holder and a side cup with a lid, keeping your coffee corner tidy with everything in one place."},"chips":{"c":"علب الشيبس","e":"Chips cans","x":"حامل بصينية تلم الفتات، والعبارة المكتوبة عليه تحددها أنت عند الطلب.","xe":"A holder with a tray that catches crumbs, with the phrase on it set by you when you order."},"pringles":{"c":"علبة شيبس أسطوانية","e":"Tube-shaped chips can","x":"حامل بصينية يرتّب جلسات الأفلام والألعاب ويبقي السناك في متناول يدك.","xe":"A holder with a tray that tidies movie and gaming nights and keeps snacks within reach."},"clips":{"c":"الشيبس والسناكات","e":"Chips and snacks","x":"صحون صغيرة تقسّم السناك على الضيوف وتخلي الجلسة مرتبة.","xe":"Small plates that portion snacks for guests and keep the seating tidy."},"monk":{"c":"المكتب أو الرف","e":"Desk or shelf","x":"قطعة ديكور رمزية للحكماء الثلاثة، تعطي مكتبك أو رفك هدوءًا.","xe":"A symbolic decor piece of the Three Wise Ones that brings calm to your desk or shelf."},"abst":{"c":"المكتب أو الرف","e":"Desk or shelf","x":"نسخة بخطوط حديثة تجريدية تناسب المكاتب والرفوف العصرية.","xe":"A modern abstract take with clean lines, suited to contemporary desks and shelves."},"ghost":{"c":"المكتب أو الرف","e":"Desk or shelf","x":"نسخة بالأقنعة بطابع غامض ولافت.","xe":"A masked version with a mysterious, eye-catching look."},"vase":{"c":"الورد الصناعي أو المجفف","e":"Artificial or dried flowers","x":"مزهرية حلزونية بارتفاع نحو 15 سم، تضيف حركة لأي زاوية.","xe":"A spiral vase about 15 cm tall that adds movement to any corner."},"vase2":{"c":"الورد الصناعي أو المجفف","e":"Artificial or dried flowers","x":"مزهرية طويلة بخط انسيابي بارتفاع نحو 18 سم تناسب الرفوف.","xe":"A tall vase with a flowing line, about 18 cm, suited to shelves."},"vase3":{"c":"وردة وحدة أو ورد مجفف","e":"A single flower or dried stems","x":"مزهرية صغيرة بارتفاع نحو 12 سم تناسب المكتب والطاولة الجانبية.","xe":"A small vase about 12 cm tall for a desk or side table."},"lamp":{"c":"إضاءة LED","e":"LED light","x":"مصباح طاولة بتصميم لولبي ينوّر زاويتك بدفء.","xe":"A spiral-design table lamp that lights your corner warmly."},"lampman":{"c":"إضاءة LED","e":"LED light","x":"مصباح على شكل رجل جالس بغطاء أسود، قطعة ديكور تفتح الحديث.","xe":"A lamp shaped like a seated man with a black shade, a decor piece that starts conversations."},"cubea":{"c":"إضاءة LED","e":"LED light","x":"مصباح من مكعبات معلّقة بتصميمين: تصميم 1 بارتفاع 13.5 سم وتصميم 2 بارتفاع 21.6 سم.","xe":"A lamp of hanging cubes in two designs: design 1 at 13.5 cm and design 2 at 21.6 cm tall."},"pmaskl":{"c":"للارتداء أو التعليق، بثلاثة مقاسات","e":"To wear or hang, in three sizes","x":"قناع يقطين للهالوين بمقاسات L وM وS، تختار المناسب لك.","xe":"A pumpkin mask for Halloween in sizes L, M and S, so you pick the one that suits you."},"ttt":{"c":"لعبة بدون غراء، للجيب","e":"A glue-free pocket game","x":"تركّبها بدون غراء وتأخذها معك، وتلعب مع أصحابك في أي مكان.","xe":"Assemble it without glue and take it anywhere to play with friends."},"w1":{"c":"للنفخ","e":"Blow to play","x":"صفارة بصوت البط، مرحة وتضحك من يسمعها.","xe":"A duck-sound whistle that makes everyone who hears it laugh."},"w2":{"c":"الماء: قليل منه في الذيل","e":"Water: a little in the tail","x":"صبّ قليلًا من الماء في الذيل وانفخ لتسمع تغريدة عصفور.","xe":"Pour a little water into the tail and blow to hear a bird chirp."},"w4":{"c":"للنفخ","e":"Blow to play","x":"صفارة بتصميم الجبن الطريف، هدية صغيرة تضحك.","xe":"A whistle in a funny cheese design, a small gift that raises a smile."},"w5":{"c":"للنفخ","e":"Blow to play","x":"صفارة جمجمة بصوت قوي تلفت الانتباه.","xe":"A skull whistle with a loud sound that grabs attention."},"fncs":{"c":"للعرض على رف أو مكتب","e":"For display on a shelf or desk","x":"كأس مجسّم على قاعدة، لمحبي الألعاب وهواة جمع الكؤوس.","xe":"A sculpted trophy on a base, for gamers and trophy collectors."},"fish":{"c":"للعرض على رف أو مكتب","e":"For display on a shelf or desk","x":"قطعتان تركّبهما بنفسك: الكأس والقاعدة، وتصلح لرف الانتصارات.","xe":"Two pieces you assemble yourself, the trophy and its base, fit for a victory shelf."},"crown":{"c":"للعرض أو الهدية","e":"For display or gifting","x":"تاج مجسّم لمن يستاهل لقب البطل.","xe":"A sculpted crown for anyone who deserves the champion title."},"glring":{"c":"خاتم، ويمكن تعديل المقاس عند الطلب","e":"A ring, size adjustable when you order","x":"خاتم بتفاصيل ناعمة للهواة والهدايا، يُطبع بلونك.","xe":"A ring with smooth detail for fans and gifts, printed in your colour."},"batspin":{"c":"بمحمل مدمج: بدون براغي أو قطع إضافية","e":"Built-in bearing: no screws or extra parts","x":"يدور مباشرة بعد الطباعة، قطعة صغيرة للتسلية وتخفيف التوتر.","xe":"It spins right off the printer, a small piece for fun and fidgeting."},"wasteddg":{"c":"جهاز PS5 (النسخة الرقمية)","e":"PS5 console (digital edition)","x":"غطاء جانبي بحروف بارزة على إطار أسود، وتختار لون الحروف.","xe":"A side cover with raised lettering on a black frame, with the letter colour of your choice."},"wastedcd":{"c":"جهاز PS5 (بقارئ الأقراص)","e":"PS5 console (disc edition)","x":"غطاء جانبي بحروف بارزة على إطار أسود، وتختار لون الحروف.","xe":"A side cover with raised lettering on a black frame, with the letter colour of your choice."},"disney":{"c":"الجدران، تُثبت بلاصق بدون مسامير","e":"Walls, mounted with adhesive and no nails","x":"لوحة بنقش ستنسل تضيف مرحًا للغرفة أو المكتب بدون ثقب الجدار.","xe":"A stencil-style wall piece that adds fun to a room or desk without drilling."},"snoopy":{"c":"الجدران","e":"Walls","x":"لوحة بأربعة ألوان وكلمة CHILL بلونك المفضل، تهدّي أجواء الغرفة.","xe":"A four-colour piece with the word CHILL in your favourite colour, calming the room."},"batbox":{"c":"بطاريات AA (18) وAAA (12) وبطاريتين زر","e":"AA (18), AAA (12) and 2 button cells","x":"علبة بغطاء ومفصلات تنطبع قطعة واحدة بدون تركيب. البطاريات في الصور للتوضيح فقط.","xe":"A box with a lid and hinges printed as one piece, no assembly. Batteries in the photos are for illustration only."},"wilson":{"c":"كوب بلاستيك 9 أونس يوضع داخله","e":"A 9 oz plastic cup that sits inside","x":"كوب تيكي بوجه مميز للديكور والضيافة.","xe":"A tiki mug with a distinctive face for decor and serving."},"hdclock":{"c":"مع ميكانيزم الساعة","e":"With the clock mechanism","x":"ساعة جدارية بعرض نحو 25 سم وشعار ثلاثي الأبعاد، لمحبي الدراجات والمرآب.","xe":"A wall clock about 25 cm wide with a 3D logo, for riders and garages."},"hdtray":{"c":"المفاتيح والمحفظة والعملات والسماعات","e":"Keys, wallet, coins and earbuds","x":"صينية بتصميم مجنّح تلم أغراضك اليومية على المكتب أو الكوميدينو.","xe":"A winged tray that gathers your everyday items on a desk or nightstand."},"hdbuddy":{"c":"المكتب أو السيارة","e":"Desk or car","x":"مجسم بأرجل متحركة يُطبع جاهزًا بمفاصله بدون تركيب.","xe":"A figure with movable legs, printed ready with working joints and no assembly."},"pcorn":{"c":"الأقلام والمكتب","e":"Pens and your desk","x":"كوب أقلام يرتّب مكتبك وهدية لمحبي الأبطال.","xe":"A pen cup that tidies your desk, and a gift for superhero fans."},"gmug":{"c":"الأقلام والديكور","e":"Pens and decor","x":"كوب بوجه جمجمة وزخارف لحفظ الأقلام أو للديكور.","xe":"A cup with a skull face and ornaments, for pens or as decor."},"ltr":{"c":"حرف واسم حسب طلبك","e":"A letter and a name as you request","x":"حرف مع اسمك وقلوب وزهرة، وتختار الخط والألوان في صفحة التخصيص.","xe":"A letter with your name, hearts and a flower, with the font and colours chosen on the customise page."}};
const WAR=["هل يشمل المنتج ضمانًا؟","نضمن لك سلامة القطعة عند الاستلام: إذا وصلتك مكسورة، أو فيها عيب طباعة، أو تختلف عن طلبك في اللون أو المقاس، راسلنا خلال 3 أيام من الاستلام مع صورة واضحة، ونعيد طباعتها أو نستبدلها مجانًا ونتحمل الشحن. الفرق البسيط في درجة اللون وظهور خطوط الطبقات طبيعي في الطباعة ثلاثية الأبعاد ولا يُعتبر عيبًا.","Does the product come with a warranty?","We stand behind every piece on arrival: if it arrives broken, with a print defect, or differs from your order in colour or size, message us within 3 days of receiving it with a clear photo and we reprint or replace it free of charge, and we cover the shipping. A slight colour difference or visible layer lines are normal in 3D printing and are not a defect."];
const SPEC_INH={dripl:"drip",cubeb:"cubea",pmaskm:"pmaskl",pmasks:"pmaskl"};
const ptsNote=it=>PRICE[it.id]?`<p class="note ptsn">⭐ ${LANG==="en"?`Earn ${PRICE[it.id][0]} loyalty points with this piece`:`اكسب ${PRICE[it.id][0]} نقطة ولاء مع هذه القطعة`}</p>`:"";
const vatNote=()=>`<p class="note vatn">${LANG==="en"?"Prices are in Saudi riyals":"الأسعار بالريال السعودي"}</p>`;
function specHtml(it,part){const L=LANG==="en",S=SPEC[it.id]||SPEC[SPEC_INH[it.id]]||{},nc=COLORS.filter((c,i)=>i&&!HID.has(i)&&!OUT.has(i)).length,g=!!it.sp,
 col=g?(L?"As you request: colours and design are agreed by message":"حسب طلبك: نتفق على الألوان والتصميم بالخاص"):MODELS[it.id]?(L?`Choose from ${nc} colours and check each one on the 3D model before you order`:`اختر من ${nc} لونًا وتعاين كل لون على القطعة بالثلاثي الأبعاد قبل الطلب`):(L?`Choose from ${nc} colours`:`اختر من ${nc} لونًا`),
 rows=[[L?"Material":"الخامة","PLA"],[L?"Compatibility":"التوافق",(L?S.e:S.c)||(L?"Decor or gift, no extra device needed":"ديكور أو هدية، لا تحتاج جهازًا إضافيًا")],[L?"Design":"التصميم",L?(tr(it.name)+(it.vl?" — "+tr(it.vl):"")):(it.name+(it.vl?" — "+it.vl:""))],[L?"Colours":"الألوان",col]],
 gen=g?(L?"Giveaways are ordered by message from 50 pieces and priced by quantity. Add, per piece, 3M adhesive, a keychain, a magnet, or a hand or car strap. Lead time depends on the order and quantity and we agree it by message. Printed in PLA.":"توزيعات ابتداءً من 50 حبة بالسعر حسب الكمية، وتقدر تضيف لكل حبة لاصق 3M أو ميدالية أو مغناطيس أو حبل يد أو سيارة. المدة حسب الطلب والعدد ونتفق عليها بالخاص. تُطبع بخامة PLA."):(L?`Printed after you order on a 3D printer in Saudi Arabia, in PLA, and you can adjust its size up to ${MAXD} mm on the customise page. Preparation takes 3 to 7 days.`:`تُطبع القطعة بعد طلبك بطابعة ثلاثية الأبعاد في السعودية بخامة PLA، وتقدر تعدّل مقاسها حتى ${MAXD} مم من صفحة التخصيص. التجهيز من 3 إلى 7 أيام.`);
 const det=`<h2>${L?"Product details":"تفاصيل المنتج"}</h2><p>${esc((L?S.xe:S.x)||"")}</p><p>${esc(gen)}</p>`;
 const spc=`<dl class="specl">${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>`,
 faq=`<details class="pfaq"><summary>${L?WAR[2]:WAR[0]}</summary><p>${L?WAR[3]:WAR[1]}</p></details><button type="button" class="linkbtn" data-pol="ret">🔁 ${L?"Returns & exchanges":"سياسة الاستبدال والاسترجاع"}</button>`;
 return`<section class="spec spec-top" aria-label="${L?"Product details":"تفاصيل المنتج"}">${det}<details class="acc"><summary>${L?"Specifications":"المواصفات"}</summary>${spc}</details><details class="acc"><summary>${L?"FAQ":"الأسئلة الشائعة"}</summary>${faq}</details>${PRICE[it.id]?`<ul class="trust"><li>🔒 ${L?"Secure payment with mada and Apple Pay":"دفع آمن بمدى و Apple Pay"}</li><li>💵 ${L?"Cash on delivery available":"الدفع عند الاستلام متاح"}</li></ul>`:""}</section>`}const PROF={"abst":[0.52,98,99,98,98,100,100,100,100,96,87,86,85],"batbox":[0.8,83,100,100,100,100,80,80,100,100,100,100,83],"batspin":[1.52,21,50,65,100,100,93,66,67,60,52,57,58],"chips":[1.0,70,84,92,98,100,100,100,100,98,93,84,70],"clips":[0.45,100,100,99,97,96,81,100,100,99,97,93,86],"crown":[0.61,100,100,100,100,30,33,24,28,28,28,20,2],"cubea":[1.11,100,100,100,100,100,100,100,100,100,100,100,100],"cubeb":[1.77,100,100,100,100,100,100,100,100,100,100,100,100],"d2":[1.94,95,95,95,91,90,100,100,100,90,60,60,60],"d5":[1.2,95,100,100,100,95,82,64,64,64,64,61,53],"d6":[2.64,51,34,70,96,100,100,100,90,59,63,66,66],"disney":[0.83,50,58,62,63,63,85,96,100,100,100,100,95],"drip":[0.74,70,72,75,78,81,84,88,90,94,96,99,100],"dripl":[1.08,72,76,81,84,89,94,97,100,100,39,40,40],"fish":[1.5,50,50,36,48,74,100,100,96,77,77,70,49],"fncs":[1.62,69,69,66,36,68,68,68,100,100,100,81,81],"ghost":[0.53,100,100,99,94,86,86,86,85,84,83,80,78],"glring":[1.04,71,85,93,98,100,100,100,100,97,90,79,71],"gmug":[1.3,100,100,97,91,93,93,93,93,93,90,89,80],"hdbuddy":[0.71,100,100,67,94,94,92,92,94,94,62,62,62],"hdclock":[0.98,69,81,90,100,100,100,100,100,100,90,80,68],"hdcookie":[0.7,33,49,71,96,100,100,100,100,96,71,49,33],"hdtray":[0.62,100,100,100,100,100,100,100,100,100,100,100,100],"kcm":[2.48,100,100,63,93,93,93,98,94,94,83,88,98],"knobs":[0.19,100,100,94,94,93,93,93,90,88,86,94,94],"ks1":[0.44,88,97,98,98,100,91,91,17,14,14,14,13],"ks2":[0.5,100,100,100,100,100,100,100,100,100,100,100,100],"ks3":[0.32,100,100,100,98,62,62,62,62,62,62,62,62],"lamp":[2.61,81,81,81,97,100,100,100,91,91,90,79,78],"lampman":[1.65,98,96,84,80,88,100,100,96,77,68,68,62],"ltr":[1.09,100,100,96,79,79,66,63,60,56,41,29,24],"monk":[0.53,100,100,96,96,94,86,84,82,80,79,79,71],"nutbowl":[0.99,92,96,99,100,100,100,100,100,97,92,83,69],"pcorn":[1.06,83,84,85,88,89,91,93,94,96,97,100,100],"pmaskl":[1.07,79,90,95,98,100,100,100,99,93,91,87,78],"pmaskm":[1.07,79,90,95,98,100,100,100,99,93,91,87,78],"pmasks":[1.07,79,90,95,98,100,100,100,99,93,91,87,78],"pringles":[1.0,74,84,92,98,100,100,100,100,98,92,84,69],"rubyr":[1.25,100,94,100,100,100,11,50,56,57,57,57,84],"skel":[0.9,26,26,24,23,23,22,21,91,100,100,25,14],"snoopy":[0.84,99,100,100,91,91,88,72,70,67,64,53,48],"ttt":[1.17,100,100,86,86,86,86,86,86,86,86,100,100],"vase":[1.0,100,100,100,100,94,73,70,70,70,65,44,41],"vase2":[1.26,100,100,100,99,94,86,74,60,46,43,65,69],"vase3":[2.46,99,100,100,99,90,80,71,59,54,58,70,74],"w1":[2.17,28,43,47,49,55,60,60,71,71,85,85,100],"w2":[0.71,56,65,72,78,84,89,94,96,99,100,94,33],"w4":[0.47,100,100,84,98,96,96,96,96,98,91,100,100],"w5":[0.81,98,100,99,100,97,92,86,85,75,68,59,53],"wastedcd":[2.4,56,63,65,69,73,76,80,80,88,88,94,100],"wasteddg":[0.44,38,79,100,100,100,86,86,100,100,100,76,49],"wilson":[0.99,86,93,98,100,100,100,99,96,91,85,82,79],"xkit":[0.97,35,100,100,100,100,100,100,100,97,92,92,92]};   /* piece silhouettes for the loading printer: [height/width, 12 layer widths %], built by tools/piece-profiles.py */
const PLD_SVG=`<svg class="pld-svg" viewBox="0 0 100 100" width="104" height="104" aria-hidden="true" focusable="false"><rect x="8" y="87" width="84" height="5" rx="2.5" class="pl-bed"/><rect class="pl-l" style="--i:0" x="35.0" y="82" width="30" height="5" rx="1.6"/><rect class="pl-l" style="--i:1" x="32.0" y="76" width="36" height="5" rx="1.6"/><rect class="pl-l" style="--i:2" x="29.0" y="70" width="42" height="5" rx="1.6"/><rect class="pl-l" style="--i:3" x="27.0" y="64" width="46" height="5" rx="1.6"/><rect class="pl-l" style="--i:4" x="29.0" y="58" width="42" height="5" rx="1.6"/><rect class="pl-l" style="--i:5" x="33.0" y="52" width="34" height="5" rx="1.6"/><rect class="pl-l" style="--i:6" x="36.0" y="46" width="28" height="5" rx="1.6"/><rect class="pl-l" style="--i:7" x="37.0" y="40" width="26" height="5" rx="1.6"/><rect class="pl-l" style="--i:8" x="34.0" y="34" width="32" height="5" rx="1.6"/><rect class="pl-l" style="--i:9" x="30.0" y="28" width="40" height="5" rx="1.6"/><g transform="translate(50 82)"><g class="pl-u"><rect x="-46" y="-6" width="92" height="3" rx="1.5" class="pl-rail"/><g class="pl-s"><rect x="-8" y="-17" width="16" height="9" rx="2.5" class="pl-car"/><path d="M-3.4-8h6.8L0 0z" class="pl-nz"/></g></g></g></svg>`;const pldSvg=id=>{const p=PROF[id];if(!p)return PLD_SVG;   /* print the SAME piece: 12 layers with the piece's own silhouette (PROF) */
 const N=12,wm=Math.min(80,60/p[0]),H=Math.max(24,wm*p[0]),h=H/N;let L="";
 for(let k=0;k<N;k++){const w=Math.max(3,wm*p[k+1]/100);L+=`<rect class="pl-l" style="--i:${k}" x="${(50-w/2).toFixed(1)}" y="${(82-(k+1)*h+.3).toFixed(2)}" width="${w.toFixed(1)}" height="${(h-.6).toFixed(2)}" rx="1.2"/>`}
 return `<svg class="pld-svg" style="--h:${H.toFixed(1)}px;--d:${(1.8/N).toFixed(3)}s" viewBox="0 0 100 100" width="104" height="104" aria-hidden="true" focusable="false"><rect x="8" y="87" width="84" height="5" rx="2.5" class="pl-bed"/>${L}<g transform="translate(50 82)"><g class="pl-u"><rect x="-46" y="-6" width="92" height="3" rx="1.5" class="pl-rail"/><g class="pl-s"><rect x="-8" y="-17" width="16" height="9" rx="2.5" class="pl-car"/><path d="M-3.4-8h6.8L0 0z" class="pl-nz"/></g></g></g></svg>`};
const pldH=(t,sm,id)=>`<div class="pld${sm?" sm":""}" role="status">${pldSvg(id)}<span>${t}</span></div>`;   /* printer printing a small piece while the customer waits */
const lead=it=>it.vg?ITEMS.find(i=>i.vg===it.vg):it;
const dsc=it=>DESC[it.id]||DESC[lead(it).id]||"";
/* 3D models from the print files. file: path published next to the page. keep: names of 3MF parts that keep their own colour (beak, eyes...). Fill as: d1:{file:"models/d1.3mf",keep:["beak","eyes"]} */
const MODELS={rubyr:{file:"models/rubyr.json",grid:true,def:10},nutbowl:{file:"models/nutbowl.json",grid:true,keep:["keep"],def:1},wastedcd:{file:"models/wastedcd.json",grid:true,keep:["keep"],def:4,up:1},wasteddg:{file:"models/wasteddg.json",grid:true,keep:["keep"],def:4,up:1},glring:{file:"models/glring.json",grid:true,def:7,az:-0.6},batspin:{file:"models/batspin.json",grid:true,def:2},hdcookie:{file:"models/hdcookie.json",grid:true,def:6},batbox:{file:"models/batbox.json",grid:true,keep:["keep"],def:2,az:-0.6},hdtray:{file:"models/hdtray.json",grid:true,keep:["keep"],def:1},hdbuddy:{file:"models/hdbuddy.json",grid:true,def:1},hdclock:{file:"models/hdclock.json",grid:true,keep:["keep"],def:2,up:1},wilson:{file:"models/wilson.json",grid:true,keep:["keep"],def:1,az:-0.6},pmaskl:{file:"models/pmaskl.json",grid:true,def:5,az:-0.6},pmaskm:{file:"models/pmaskm.json",grid:true,def:5,az:-0.6},pmasks:{file:"models/pmasks.json",grid:true,def:5,az:-0.6},lampman:{file:"models/lampman.json",grid:true,keep:["keep"],def:1,az:-1.35,two:1},cubea:{file:"models/cubea.json",grid:true,def:2},cubeb:{file:"models/cubeb.json",grid:true,def:2},lamp:{file:"models/lamp.json",grid:true,keep:["keep"],def:1},snoopy:{file:"models/snoopy.json",grid:true,keep:["keep"],def:2,up:1},pcorn:{file:"models/pcorn.json",grid:true,def:1},gmug:{file:"models/gmug.json",grid:true,def:1},drip:{file:"models/drip.json",grid:true,def:2},dripl:{file:"models/dripl.json",grid:true,def:2},knobs:{file:"models/knobs.json",grid:true,keep:["keep"],def:1},xkit:{file:"models/xkit.json",grid:true,keep:["keep"],def:1},d2:{file:"models/d2.json",grid:true,def:1},d5:{file:"models/d5.json",grid:true,keep:["keep"],def:1},d6:{file:"models/d6.json",grid:true,def:1},skel:{file:"models/skel.json",grid:true,def:1,up:true},ltr:{file:"models/ltr.json",grid:true,keep:["keep"],def:10},vase:{file:"models/vase.json",grid:true},vase2:{file:"models/vase2.json",grid:true},vase3:{file:"models/vase3.json",grid:true},w5:{file:"models/w5.json",grid:true,def:3},w4:{file:"models/w4.json",grid:true,def:6},w2:{file:"models/w2.json",grid:true,def:6},w1:{file:"models/w1.json",grid:true,keep:["keep"],def:2},ks1:{file:"models/ks1.json",grid:true,keep:["keep"],def:2},ks2:{file:"models/ks2.json",grid:true,keep:["keep"]},ks3:{file:"models/ks3.json",grid:true,keep:["keep"],up:true},chips:{file:"models/chips.json",grid:true,keep:["keep"],def:2,rotZ:Math.PI*0.85},clips:{file:"models/clips.json",grid:true,keep:["keep"],def:4},crown:{file:"models/crown.json",grid:true,def:1},disney:{file:"models/disney.json",grid:true,def:2},fish:{file:"models/fish.json",grid:true,def:11},fncs:{file:"models/fncs.json",grid:true,def:11},kcm:{file:"models/kcm.json",grid:true,def:2},ttt:{file:"models/ttt.json",grid:true,keep:["keep"],def:6},pringles:{file:"models/pringles.json",grid:true,keep:["keep"],def:4,rotZ:Math.PI*0.85},monk:{file:"models/monk.json",grid:true,def:12},abst:{file:"models/abst.json",grid:true,def:2},ghost:{file:"models/ghost.json",grid:true,keep:["keep"],def:2}};
ITEMS.forEach(i=>{if(WEIGHT[i.id])i.g=WEIGHT[i.id];if(DIM[i.id])i.d=DIM[i.id]});
const CATP={"التوزيعات": {"s": "giveaways", "t": "توزيعات مناسبات مطبوعة 3D ابتداءً من 50 حبة | RAX3D", "d": "توزيعات مطبوعة بالطباعة ثلاثية الأبعاد للمناسبات والفعاليات: بطاقة العيدية والبطة الكول وتصاميم وطنية. السعر حسب الكمية ابتداءً من 50 حبة.", "te": "3D Printed Event Giveaways from 50 pieces | RAX3D", "de": "3D printed giveaways for events and occasions: Eid money cards, the Cool Duck and national designs. Price by quantity, starting from 50 pieces."}, "الإضاءات": {"s": "lamps", "t": "مصابيح ديكور مطبوعة 3D في السعودية | RAX3D", "d": "مصابيح طاولة وديكور مطبوعة بالطباعة ثلاثية الأبعاد بتصاميم مميزة. اختر اللون وشوف المصباح ثلاثي الأبعاد قبل الطلب.", "te": "3D Printed Decor Lamps in Saudi Arabia | RAX3D", "de": "3D printed table and decor lamps in distinctive designs. Pick the colour and view the lamp in 3D before you order."}, "الديكور": {"s": "decor", "t": "ديكور منزل مطبوع 3D: مزهريات ولوحات جدارية | RAX3D", "d": "مزهريات ولوحات جدارية وقطع ديكور مطبوعة ثلاثية الأبعاد بتصاميم حلزونية وهندسية. اختر اللون وشوف القطعة قبل الطلب.", "te": "3D Printed Home Decor: Vases and Wall Art | RAX3D", "de": "3D printed vases, wall boards and decor pieces in spiral and geometric designs. Pick the colour and preview the piece before ordering."}, "إكسسوارات المكتب": {"s": "office", "t": "ديكور وإكسسوارات مكتب مطبوعة 3D | RAX3D", "d": "قطع مكتب عملية ومميزة مطبوعة ثلاثية الأبعاد: كوب أقلام وصينية وعلبة تخزين بطاريات. تصلح هدية للموظفين والزملاء.", "te": "3D Printed Desk Decor and Office Accessories | RAX3D", "de": "Practical 3D printed office pieces: pen cup, tray and battery storage box. A great gift for staff and colleagues."}, "إكسسوارات القهوة": {"s": "coffee", "t": "إكسسوارات قهوة xBloom مطبوعة 3D في السعودية | RAX3D", "d": "إكسسوارات مطبوعة لماكينة xBloom Studio: دريبر نيقوشيتر ومقابض ريترو وطقم حامل وكوب جانبي. اختر اللون وشوفها ثلاثية الأبعاد قبل الطلب.", "te": "3D Printed xBloom Coffee Accessories in Saudi Arabia | RAX3D", "de": "Printed accessories for the xBloom Studio machine: Omni Dripper negotiator, retro knobs and a stand and side cup set. Pick the colour and preview in 3D before ordering."}, "سناك وضيافة": {"s": "snacks", "t": "حاملات شيبس وأدوات ضيافة مطبوعة 3D | RAX3D", "d": "حامل شيبس وصحون وقاطعة كوكيز مطبوعة ثلاثية الأبعاد لتقديم الضيافة بشكل مختلف في الجلسات والمناسبات.", "te": "3D Printed Chip Holders and Hospitality Tools | RAX3D", "de": "Chip holders, plates and a cookie cutter, 3D printed to serve guests in a different way at gatherings and events."}, "ميداليات": {"s": "keychains", "t": "ميداليات مفاتيح وستاند جوال مطبوعة 3D | RAX3D", "d": "ميداليات مفاتيح بتصاميم مميزة وميداليات ستاند للجوال مطبوعة ثلاثية الأبعاد. هدية صغيرة وتوزيعات بألوان تختارها.", "te": "3D Printed Keychains and Phone Stands | RAX3D", "de": "Keychains in distinctive designs and phone-stand medals, 3D printed. A small gift or giveaway in the colours you choose."}, "إكسسوارات السيارة": {"s": "car", "t": "تعليقات وإكسسوارات سيارة مطبوعة 3D | RAX3D", "d": "بطات ومجسمات وتعليقات للسيارة مطبوعة ثلاثية الأبعاد بألوان تختارها. إضافة بسيطة تعطي سيارتك طابعًا مختلفًا.", "te": "3D Printed Car Hangers and Accessories | RAX3D", "de": "Ducks, figures and car hangers, 3D printed in the colours you choose. A simple add-on that gives your car its own character."}, "ألعاب وقيمرز": {"s": "games", "t": "ألعاب وصفارات وهدايا قيمرز مطبوعة 3D | RAX3D", "d": "صفارات وألعاب وأكواب وجوائز ومجسمات للقيمرز والأطفال مطبوعة ثلاثية الأبعاد، من لعبة إكس أو إلى كأس البطولة.", "te": "3D Printed Toys, Whistles and Gamer Gifts | RAX3D", "de": "Whistles, toys, cups, trophies and figures for gamers and kids, 3D printed, from a tic-tac-toe game to the championship trophy."}};   /* صفحات الأقسام الثابتة c-<s>.html: العنوان والوصف (يولّدها seo-build.py) */
const CAT_ORDER=["التخفيضات","التوزيعات","الإضاءات","الديكور","إكسسوارات المكتب","إكسسوارات القهوة","سناك وضيافة","ميداليات","إكسسوارات السيارة","ألعاب وقيمرز"];
const CATS=[...new Set([...(ITEMS.some(i=>isSale(i.id))?[SALE_CAT]:[]),...ITEMS.map(i=>i.cat)])].sort((a,b)=>CAT_ORDER.indexOf(a)-CAT_ORDER.indexOf(b));
/* "وصل حديثاً": آخر 6 قطع أُضيفت، الأحدث أولاً. عند إضافة قطعة جديدة تُوضع في أول القائمة وتخرج الأقدم (وتبقى في قسمها). */
const DIST=["eidcard","redline","cool"]; /* home strip «توزيعات»: the giveaway products, newest first. Not part of the NEW/FEATURED rotation. */
const NEW=["nutbowl","rubyr","drip","eidcard","wasteddg","batspin"];
const FEATURED=["glring","redline","hdcookie","batbox","hdbuddy","hdtray"]; /* "الأكثر طلباً" on the home page (6 slots). STANDING RULE (Nov 7 2026): when a new piece is added it goes FIRST in NEW; the piece that falls out of NEW is added FIRST in FEATURED, and the LAST item of FEATURED is dropped (it stays in its category). */
const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let cart=[], EDITLN=null, cur=null, hist=[{v:"home"}], hi=0;

/* ---------- navigation with back / forward ---------- */
function go(view){hist=hist.slice(0,hi+1);hist.push(view);hi++;render(true)}
$("#homeBtn").onclick=()=>{closeDrawer();if(hist[hi].v!=="home")go({v:"home"})};
$("#back").onclick=()=>{if(hi>0){hi--;render(true)}};
$("#fwd").onclick=()=>{if(hi<hist.length-1){hi++;render(true)}};
function setMeta(sel,val){let e=document.querySelector(sel);if(!e){e=document.createElement('meta');const k=sel.match(/\[(name|property)="([^"]+)"\]/);e.setAttribute(k[1],k[2]);document.head.appendChild(e)}e.setAttribute('content',val)}
function ldSet(o){const e=document.getElementById("ldPage");if(e)e.textContent=o?JSON.stringify(o):""}
function setCanon(u){let e=document.querySelector('link[rel="canonical"]');if(!e){e=document.createElement("link");e.rel="canonical";document.head.appendChild(e)}e.href=u}
function seoFor(id,cat){const en=LANG==="en";   // روابط القطع تنشر بصورتها واسمها في واتساب وانستقرام، وبيانات منظمة لمحركات البحث
  const HOMEKW=en?'3D printing, 3D printing Saudi Arabia, 3D print store, printed gifts, desk decor, home decor, vases, keychains, whistles, coffee accessories, xBloom accessories, custom cup, graduation gifts, custom printing, RAX3D':'طباعة ثلاثية الأبعاد, طباعة 3D السعودية, متجر طباعة 3D, هدايا مطبوعة, هدايا مميزة, ديكور مكتب, ديكور منزل, مزهريات, ميداليات, ميدالية مفاتيح, صفارات, إكسسوارات القهوة, إكسسوارات xBloom, كأس مخصص, هدايا تخرج, طباعة حسب الطلب, مجسمات, RAX3D',base='https://rax3d.com/', it=id&&ITEMS.find(i=>i.id===id);
  const T0=en?'RAX3D | 3D printing in Saudi Arabia: gifts, decor and accessories made to order':'RAX3D | طباعة ثلاثية الأبعاد في السعودية: هدايا وديكور وإكسسوارات حسب الطلب',D0=en?'A 3D printing store in Saudi Arabia: vases, gifts, keychains, xBloom coffee accessories, whistles and desk decor. Pick the piece, colour and size and see it in 3D before you order.':'متجر طباعة 3D في السعودية: مزهريات وهدايا وميداليات وإكسسوارات قهوة xBloom وصفارات وديكور مكتب وكؤوس. اختر القطعة واللون والمقاس وشوفها ثلاثية الأبعاد قبل الطلب.';
  const cp0=!it&&cat&&CATP[cat],cp=cp0&&(en?{t:cp0.te,d:cp0.de}:cp0);
  if(cp){document.title=cp.t;setMeta('meta[name="description"]',cp.d);setMeta('meta[property="og:title"]',cp.t);setMeta('meta[property="og:description"]',cp.d);setMeta('meta[property="og:url"]',catUrl(cat));setMeta('meta[name="twitter:title"]',cp.t);setMeta('meta[name="twitter:description"]',cp.d);setCanon(catUrl(cat));
   ldSet({"@context":"https://schema.org","@type":"CollectionPage","name":cp.t,"description":cp.d,"url":catUrl(cat),"mainEntity":{"@type":"ItemList","itemListElement":ITEMS.filter(i=>i.cat===cat&&!i.hid).map((i,n)=>({"@type":"ListItem","position":n+1,"url":pageUrl(i.id),"name":en?tr(i.name):i.name}))}});return}
  if(!it){document.title=T0;setMeta('meta[name="description"]',D0);setMeta('meta[name="keywords"]',HOMEKW);setMeta('meta[property="og:title"]',T0);setMeta('meta[property="og:description"]',D0);setMeta('meta[property="og:image"]',base+'icon-512.png');setMeta('meta[property="og:url"]',pageUrl());setMeta('meta[name="twitter:title"]',T0);setMeta('meta[name="twitter:description"]',D0);setMeta('meta[name="twitter:image"]',base+'icon-512.png');setCanon(pageUrl());
   ldSet({"@context":"https://schema.org","@type":"ItemList","name":en?"RAX3D pieces":"قطع RAX3D","itemListElement":ITEMS.map((i,n)=>({"@type":"ListItem","position":n+1,"url":base+"?p="+encodeURIComponent(i.id),"name":en?tr(i.name):i.name}))});return}
  const KWC={"التوزيعات":"توزيعات, توزيعات مناسبات, هدايا توزيع, توزيعات 3D","إكسسوارات السيارة":"إكسسوارات سيارة, تعليقة سيارة","إكسسوارات القهوة":"إكسسوارات قهوة, xBloom, أدوات تحضير القهوة","إكسسوارات المكتب":"إكسسوارات مكتب, ديكور مكتب, هدايا موظفين","الديكور":"ديكور منزل, مزهرية, هدايا ديكور","الإضاءات":"مصباح طاولة, إضاءة ديكور, مصباح LED, إضاءة مكتب","ميداليات":"ميدالية مفاتيح, توزيعات, هدية صغيرة","سناك وضيافة":"ضيافة, حامل شيبس, ديكور طاولة","ألعاب وقيمرز":"ألعاب, صفارة, هدايا أطفال, ألعاب فيديو, كأس, هدايا قيمرز"},KWE={"التوزيعات":"giveaways, event giveaways, bulk giveaways, 3D giveaways","إكسسوارات السيارة":"car accessories, car hanger","إكسسوارات القهوة":"coffee accessories, xBloom, coffee brewing tools","إكسسوارات المكتب":"office accessories, desk decor, staff gifts","الديكور":"home decor, vase, decor gifts","الإضاءات":"table lamp, decor lighting, LED lamp, desk lighting","ميداليات":"keychain, giveaways, small gift","سناك وضيافة":"hospitality, chips holder, table decor","ألعاب وقيمرز":"toys, whistle, kids gifts, video games, gamer gifts"},kw=(en?[tr(it.name),KWE[it.cat],"3D printing Saudi Arabia","3D printing","RAX3D"]:[it.name,KWC[it.cat],"طباعة ثلاثية الأبعاد السعودية","طباعة 3D","RAX3D"]).filter(Boolean).join(', '),TI={"التوزيعات":"توزيعات مناسبات مطبوعة 3D","إكسسوارات السيارة":"تعليقة سيارة مطبوعة 3D","إكسسوارات القهوة":"إكسسوار قهوة مطبوع 3D","ميداليات":"ميدالية مطبوعة 3D","إكسسوارات المكتب":"ديكور مكتب مطبوع 3D","الديكور":"ديكور منزل مطبوع 3D","الإضاءات":"إضاءة ديكور مطبوعة 3D","سناك وضيافة":"ضيافة مطبوعة 3D","ألعاب وقيمرز":"ألعاب وهدايا قيمرز مطبوعة 3D"},sz=(it.d&&ITEMS.filter(i=>i.name===it.name).length>1)?' ('+Math.round(it.d[2]/10)+(en?' cm)':' سم)'):'',TIE={"التوزيعات":"3D printed giveaways","إكسسوارات السيارة":"3D printed car hanger","إكسسوارات القهوة":"3D printed coffee accessory","ميداليات":"3D printed keychain","إكسسوارات المكتب":"3D printed desk decor","الديكور":"3D printed home decor","الإضاءات":"3D printed decor lamp","سناك وضيافة":"3D printed hospitality","ألعاب وقيمرز":"3D printed toys and gamer gifts"},nm=en?tr(it.name):it.name,t=en?nm+sz+' – '+(TIE[it.cat]||'3D printed')+' | RAX3D':it.name+sz+' – '+(TI[it.cat]||'مطبوع ثلاثي الأبعاد')+' | RAX3D', pr=PRICE[it.id], desc=en?((DESC_EN[it.id]||DESC_EN[lead(it).id]||(tr(it.use||it.name)+sz+'. Order your piece 3D printed in the colours and size you want'))+(pr?' From '+pr[1]+' SAR.':'')):((dsc(it)||((it.use||it.name)+sz+'. اطلب قطعتك بالطباعة ثلاثية الأبعاد بالألوان والمقاس اللي تبيه'))+(pr?' من '+pr[1]+' ريال.':''));
  document.title=t;setMeta('meta[name="description"]',desc);setMeta('meta[name="keywords"]',kw);
  setMeta('meta[property="og:title"]',t);
  setMeta('meta[property="og:description"]',desc);
  const img=base+(IMG[it.id]?IMG[it.id].thumb:'icon-512.png');
  setMeta('meta[property="og:image"]',img);
  setMeta('meta[property="og:url"]',pageUrl(it.id));setMeta('meta[name="twitter:title"]',t);setMeta('meta[name="twitter:description"]',desc);setMeta('meta[name="twitter:image"]',img);
  setCanon(pageUrl(it.id));
  const o={"@context":"https://schema.org","@type":"Product","name":nm,"description":desc,"image":[base+"hq/"+it.id+"-0.webp",img],"sku":it.id,"keywords":kw,"brand":{"@type":"Brand","name":"RAX3D"},"category":en?tr(it.cat):it.cat};
  if(it.g)o.weight={"@type":"QuantitativeValue","value":it.g,"unitCode":"GRM"};
  if(pr)o.offers={"@type":"Offer","url":pageUrl(it.id),"priceCurrency":"SAR","price":String(pr[0]),"availability":"https://schema.org/InStock","itemCondition":"https://schema.org/NewCondition","seller":{"@type":"Organization","name":"RAX3D"}};
  ldSet(o);
}
function render(scroll){
  const v=hist[hi];$("#back").disabled=hi===0;$("#homeBtn").hidden=v.v==="home";$("#fwd").disabled=hi===hist.length-1;
  closeDrawer();
  const activeCat=v.v==="cat"?v.cat:(v.v==="item"||v.v==="edit")?ITEMS.find(i=>i.id===v.id).cat:null;
  rail(activeCat);
  cur=null;V.on=false;
  if(EDITLN&&!(v.v==="edit"&&v.id===EDITLN.id))EDITLN=null;document.body.classList.remove("ltrp");if(v.v==="home")home();else if(v.v==="cat")catView(v.cat);else if(v.v==="item")itemView(v.id);else if(v.v==="edit")editView(v.id);else if(v.v==="fav")favView();else if(v.v==="search")searchView(v.q);else if(v.v==="rem")remView();else cartView();document.body.classList.toggle("nofoot",v.v!=="home");document.body.classList.toggle("ed",v.v==="edit");sbarUI(v);document.body.classList.add("rdy");
  seoFor(v.v==="item"||v.v==="edit"?v.id:null,v.v==="cat"?v.cat:null);
  document.body.classList.toggle("rmd",!!v.r);
  {let m=document.querySelector('meta[name="robots"][data-r]');if(v.r){if(!m){m=document.createElement("meta");m.name="robots";m.dataset.r="1";document.head.appendChild(m)}m.content="noindex,nofollow"}else if(m)m.remove()}
  if(scroll){if(window.LENIS)LENIS.scrollTo(0,{immediate:true,force:true});else window.scrollTo(0,0)}
  if(window.motionView)motionView();
}
/* shop search (owner 12-04): matches names, uses, descriptions and categories in Arabic and English; opens a results view */
const nrm=s=>String(s||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
let SIDX=null;
function searchIds(q){const T=nrm(q).split(" ").filter(Boolean);if(!T.length)return[];
 if(!SIDX)SIDX=ITEMS.filter(i=>!i.hid).map(i=>({id:i.id,n:nrm([i.name,i.vl,EN[i.name]].join(" ")),h:nrm([i.use,dsc(i),DESC_EN[i.id]||DESC_EN[lead(i).id]||"",EN[i.use]||"",i.cat,EN[i.cat]||"",ITEMS.filter(x=>x.vg&&x.vg===i.vg).map(x=>x.vl).join(" ")].join(" "))}));
 const sc=(x,t)=>x.n.includes(t)?3:x.h.includes(t)?1:0;
 let R=SIDX.map(x=>({id:x.id,s:T.map(t=>sc(x,t)),n:x.n})).filter(r=>r.s.every(v=>v>0));
 if(!R.length)R=SIDX.map(x=>({id:x.id,s:T.map(t=>sc(x,t)),n:x.n})).filter(r=>r.s.some(v=>v>0));
 return R.sort((a,b)=>b.s.reduce((p,c)=>p+c,0)-a.s.reduce((p,c)=>p+c,0)).map(r=>r.id)}
function searchView(q){const L=LANG==="en",ids=searchIds(q),list=ids.map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);$("#ttl").textContent=L?"Search":"بحث";
 $("#main").innerHTML=`<div class="sechd"><h2>${L?"Search results":"نتائج البحث"}: «${esc(q)}»</h2><small>${list.length} ${L?"pieces":"قطع"}</small></div>`+(list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<p class="note">${L?"No pieces match your search. Try another word, or browse the categories from the menu.":"ما لقينا قطعة تطابق بحثك. جرّب كلمة ثانية أو تصفّح الأقسام من القائمة."}</p><button type="button" class="btn gold" data-home>${L?"Back to the shop":"ارجع للمتجر"}</button>`)}
function sbarUI(v){const L=LANG==="en",i=$("#sq"),b=$("#sbtn");if(!i)return;i.placeholder=L?"Search the shop":"ابحث في المتجر";i.setAttribute("aria-label",i.placeholder);b.textContent=L?"Search":"بحث";if(document.activeElement!==i)i.value=v&&v.v==="search"?v.q:""}
$("#sbar").addEventListener("submit",e=>{e.preventDefault();const q=$("#sq").value.trim();if(!q)return;$("#sq").blur();const v={v:"search",q};if(hist[hi].v==="search"){hist[hi]=v;render(true)}else go(v)});
$("#brandBtn").onclick=()=>{closeDrawer();if(hist[hi].v!=="home")go({v:"home"});else window.scrollTo(0,0)};
function openDrawer(){$("#rail").classList.add("open");$("#drawerBg").classList.add("open");$("#menuBtn").setAttribute("aria-expanded","true")}
function closeDrawer(){$("#rail").classList.remove("open");$("#drawerBg").classList.remove("open");$("#menuBtn").setAttribute("aria-expanded","false")}
document.getElementById("drawerBg").addEventListener("click",closeDrawer);
function rail(active){
  $("#rail").innerHTML=`<div class="rail-hd"><b>الأقسام</b><button type="button" id="railClose" aria-label="إغلاق">×</button></div><button type="button" data-home aria-current="${active===null&&hist[hi].v==="home"}"><span class="homeic"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg></span>الرئيسية</button>`+(RMS?`<button type="button" class="inst" data-rem>🏪 <span>${LANG==="en"?"Back to the Remedy page (shelf pieces)":"العودة لصفحة Remedy (قطع الرف)"}</span></button>`:"")+`<button type="button" class="inst" data-acc>👤 ${CUST?esc(CUST.n):"سجّل واكسب نقاط"}${CUST?`<span data-ptsn>${PTS==null?"":" · ⭐ "+PTS}</span>`:""}</button>`+(CUST?`<button type="button" class="inst" data-favs>❤️ <span>مفضلتي</span> <span>(${favs().length})</span></button>`:"")+(INST.standalone?"":`<button type="button" class="inst" data-inst><img src="icon-192.png" alt="">حمّل التطبيق</button>`)+
  CATS.map(c=>`<button type="button" data-cat="${c}"${c===SALE_CAT?' class="sale"':''} aria-current="${c===active}"><img src="${IMG[(c===SALE_CAT?ITEMS.find(i=>isSale(i.id)):ITEMS.find(i=>i.cat===c)).id].thumb}" alt="">${c}</button>`).join("");
}
const CARDIMG={drip:"thumbs/dripl.jpg"}; /* list cards show the newest design of a two-design piece */
const CARDOPEN={drip:"dripl"}; /* the card opens the newest design of a two-design piece (same id as its CARDIMG) */
const card=(i,k)=>`<button type="button" class="item" data-open="${CARDOPEN[i.id]||i.id}">${isSale(i.id)?`<span class="stag">${LANG==="en"?"Special offer":"عرض خاص"}</span>`:""}${CUST?`<span class="fv" role="button" data-fav="${i.id}" aria-label="المفضلة">${isFav(i.id)?"♥":"♡"}</span>`:""}<img src="${CARDIMG[i.id]||IMG[i.id].thumb}" alt="${i.name}" width="320" height="320"${k<4?` fetchpriority="high"`:` loading="lazy"`}><span class="cap"><b>${i.name}</b><small>${i.use}</small>${PRICE[i.id]?`<em class="pr">${OLD[i.id]?`<s class="old">${SAR(OLD[i.id])}</s> `:""}${SAR(PRICE[i.id][0])}</em>`:(i.sp?`<em class="pr">${DISTOFF[i.id]?Object.entries(DISTOFF[i.id]).map(([q,p])=>(LANG==="en"?`Special offer: ${q} pcs for ${Math.round(p*q)} SAR`:`عرض خاص: ${q} حبة بـ ${Math.round(p*q)} ريال`)).join(" · "):"ابتداءً من 50 حبة · بالخاص"}</em>`:"")}</span></button>`;
/* suggested pieces at the bottom of every item page (owner 11-20): complementary categories first, then the same category; never the piece itself, its variants or hidden variants */
const CATX={"الإضاءات":["الديكور","إكسسوارات المكتب"],"الديكور":["الإضاءات","إكسسوارات المكتب"],"إكسسوارات المكتب":["إكسسوارات القهوة","الإضاءات","سناك وضيافة"],"إكسسوارات القهوة":["سناك وضيافة","إكسسوارات المكتب"],"سناك وضيافة":["إكسسوارات القهوة","إكسسوارات المكتب"],"ميداليات":["إكسسوارات السيارة","ألعاب وقيمرز"],"إكسسوارات السيارة":["ميداليات","ألعاب وقيمرز"],"ألعاب وقيمرز":["إكسسوارات المكتب","الإضاءات"],"التوزيعات":[]};
function suggestIds(it,n=6){const h=[...it.id].reduce((a,c)=>a+c.charCodeAt(0),0),pool=c=>{const L=ITEMS.filter(i=>i.cat===c&&!i.hid&&i.id!==it.id&&!(it.vg&&i.vg===it.vg)&&(!RC()||REMIDS.includes(i.id)));return L.length?L.slice(h%L.length).concat(L.slice(0,h%L.length)):L},lists=(CATX[it.cat]||[]).map(pool).filter(l=>l.length).concat([pool(it.cat)]),out=[];for(let r=0;out.length<n&&lists.some(l=>l[r]);r++)lists.forEach(l=>{if(l[r]&&out.length<n&&!out.includes(l[r].id))out.push(l[r].id)});return out}
const suggestHtml=it=>{const ids=suggestIds(it);return ids.length?`<section class="xs" aria-label="قطع مقترحة"><h2>${it.cat==="التوزيعات"?"توزيعات أخرى تناسب مناسبتك":"قطع تكمّل هذه القطعة"}</h2>${carousel(ids,6)}</section>`:""}
const carousel=(ids,n=4)=>`<div class="car" data-car>${ids.slice(0,n).map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean).map(card).join("")}</div>`;
/* شريط يتحرك لوحده كل 3.5 ثانية، يوقف عند اللمس أو خروجه من الشاشة أو لو الجوال مفعّل تقليل الحركة، والعميل يقدر يسحبه بإصبعه */
let carT=null;
function startCars(){clearInterval(carT);const cars=[...document.querySelectorAll("[data-car]")];if(!cars.length||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const st=new Map(cars.map(c=>[c,{i:0,pause:false,vis:true}]));
 cars.forEach(c=>{const s=st.get(c);["touchstart","pointerdown","mouseenter","focusin"].forEach(e=>c.addEventListener(e,()=>{s.pause=true},{passive:true}));["touchend","mouseleave","focusout"].forEach(e=>c.addEventListener(e,()=>{setTimeout(()=>{s.pause=false},4000)},{passive:true}));
  if("IntersectionObserver" in window)new IntersectionObserver(en=>{s.vis=en[0].isIntersecting}).observe(c)});
 carT=setInterval(()=>{if(!document.querySelector("[data-car]")){clearInterval(carT);return}cars.forEach(c=>{const s=st.get(c);if(s.pause||!s.vis||document.hidden)return;const its=c.children;if(its.length<3)return;
  s.i=(s.i+1)%(its.length-1);const x=its[s.i];if(!x)return;{const rtl=getComputedStyle(c).direction==="rtl",d=rtl?x.getBoundingClientRect().right-c.getBoundingClientRect().right:x.getBoundingClientRect().left-c.getBoundingClientRect().left;c.scrollBy({left:d,behavior:"smooth"})}})},3500)}
function home(){
  $("#ttl").innerHTML='<span><img src="icon-192.png" alt="">RAX3D</span>';
  $("#main").innerHTML=`<section class="hero">
   <h1 class="tag">قطع مميزة بطباعة ثلاثية الأبعاد</h1>
   <p class="lead">اختر القطعة واللون والمقاس، ونطبعها لك عند الطلب.</p>
   <button type="button" class="btn gold shop" data-shop>تسوّق الآن</button>
   <button type="button" class="btn alt qbtn" data-pol="req">✍️ جهّز طلبك: ملف أو فكرة أو تعديل</button>
   ${CUST?"":`<button type="button" class="reglink" data-acc>سجّل واكسب نقاط ولاء على كل طلب ⭐</button>`}</section>
   <section class="hsec"><h2 id="distHd">توزيعات لمناسبتك</h2>${carousel(DIST,6)}</section>
   <section class="hsec how"><h2>كيف أطلب؟</h2><div class="hgrid"><button type="button" class="hs" data-hs="1" aria-expanded="false" aria-controls="hd1"><i>1</i><b>اختر القطعة</b></button><button type="button" class="hs" data-hs="2" aria-expanded="false" aria-controls="hd2"><i>2</i><b>أكمل طلبك</b></button><button type="button" class="hs" data-hs="3" aria-expanded="false" aria-controls="hd3"><i>3</i><b>نأكد طلبك</b></button><button type="button" class="hs" data-hs="4" aria-expanded="false" aria-controls="hd4"><i>4</i><b>نطبع ونسلّم</b></button></div><div class="hdet" aria-live="polite"><p class="hstp" id="hd1" hidden><b>اختر القطعة</b> <span>واللون والمقاس والعدد، وأضفها لطلبك.</span></p><p class="hstp" id="hd2" hidden><b>أكمل طلبك</b> <span>ادفع أونلاين (مدى، Apple Pay)، أو اطلب بالدفع عند الاستلام، أو أرسل الطلب بالخاص على واتساب.</span></p><p class="hstp" id="hd3" hidden><b>نأكد طلبك</b> <span>نتواصل معك بتأكيد الطلب. التجهيز من 3 إلى 7 أيام، وطلبات الجملة مدتها حسب الطلب والعدد ونتواصل معك بالخاص لتحديدها.</span></p><p class="hstp" id="hd4" hidden><b>نطبع ونسلّم</b> <span>تتابع طلبك برقم الطلب اللي في فاتورتك.</span></p></div></section>
   <section class="hsec"><h2 id="newHd">وصل حديثاً</h2>${carousel(NEW,6)}</section>
   <div id="voteBox"></div>
   <ul class="perks out"><li><b data-ncol>${COLORS.length}</b><span>لون تختار منها</span></li><li><b>3D</b><span>شوف القطعة قبل الطلب</span></li><li><b>⭐</b><span>نقطة ولاء على كل ريال</span></li></ul>
   <section class="hsec"><h2>الأكثر طلباً</h2>${carousel(FEATURED,6)}</section>
   <section class="about hsec"><h2>نقاط الولاء</h2><div id="loyBox">${loyHtml()}</div></section>
   ${INST.standalone?"":`<button type="button" class="instbtn" data-inst><img src="icon-192.png" alt="">حمّل تطبيق RAX3D على جهازك</button>`}`;
  startCars();loadPoll();loadLoy();
}
function catView(c){
  const list=ITEMS.filter(i=>(c===SALE_CAT?isSale(i.id):i.cat===c)&&!i.hid);$("#ttl").textContent=c;
  $("#main").innerHTML=`<div class="sechd"><h1>${c}</h1><small>${list.length} قطع</small></div><div id="voteChip" data-cat="${esc(c)}"></div><div class="grid">${list.map(card).join("")}</div>`;loadPoll();
}
/* Giveaway (التوزيعات) price tabs on the piece page: quantity tabs, each showing the unit price, the total and the approximate days.
   DISTP = per giveaway piece: g = grams, h = print hours per piece. Same formula, margins and floors as tools/dist-price.py and distUnit in the invoicing app:
   cost = (g*0.138 + h*1.15)*1.05 + 0.5; price = max(ceil((cost + 1.2/q)/(0.968 - margin)) to 0.05, floor); days = ceil(q*h/24) + DIST_BUF (prep + packing). A new giveaway only needs its entry here. */
const DISTX={"redline#3":{50:4.85,100:4.80,500:4.75,1000:4.70}}; /* price overrides per design {id#n:{qty:price}}; redline uses its real plate weights with no floor (nf); design 3 prices are set by the owner by hand (11-15) */
const DISTP={eidcard:{def:1,v:{1:{g:17.7,h:0.9934},2:{g:12.7,h:0.7834}}},redline:{def:1,nf:1,v:{1:{g:7.80,h:0.5772},2:{g:6.54,h:0.5106},3:{g:13.69,h:0.8611},4:{g:7.67,h:0.5508},5:{g:7.70,h:0.5556}}},cool:{g:2.55,h:0.357}},DIST_T=[[50,25,3.00],[100,20,2.75],[500,15,2.40],[1000,10,2.10]],DIST_BUF=2;
function distRow(id,q,n){const D=DISTP[id],t=DIST_T.find(x=>x[0]===q);if(!D||!t)return null;if(D.v&&!n)n=D.def||1;const d=D.v?D.v[n]:D;if(!d)return null;const k=D.v?id+"#"+n:id,cost=(d.g*0.138+d.h*1.15)*1.05+0.5,raw=Math.ceil(((cost+1.2/q)/(0.968-t[1]/100))/0.05-1e-9)*0.05,ov=(DISTX[k]||{})[q],p0=ov||Math.round((D.nf?raw:Math.max(raw,t[2]))*100)/100,off=(DISTOFF[k]||DISTOFF[id]||{})[q],p=off||p0;return{q,n,p,tot:Math.round(p*q),days:Math.ceil(q*d.h/24-1e-9)+DIST_BUF,old:off&&off<p0?{p:p0,tot:Math.round(p0*q)}:null}}
const distNs=id=>DISTP[id]&&DISTP[id].v?Object.keys(DISTP[id].v).map(Number):[],distMin=(id,q)=>distNs(id).length?Math.min(...distNs(id).map(n=>distRow(id,q,n).p)):distRow(id,q).p;
function distSel(id,n){const pn=$("#dpanel");if(!pn)return;pn.dataset.n=n;pn.innerHTML=distPanel(id,+pn.dataset.q,n);document.querySelectorAll(".dsel button").forEach(b=>b.setAttribute("aria-selected",+b.dataset.dn===n));{const bg=$("#dbadge b");if(bg)bg.textContent=Math.max(1,distNs(id).indexOf(n)+1)}const x=XIMG[id]&&XIMG[id][n-1],p=$("#pv");if(x&&p){p.src=x;document.querySelectorAll(".xth button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.x===x))}}
function distDays(n){return LANG==="en"?`About ${n} day${n>1?"s":""}`:`نحو ${n} ${n<=2?(n===1?"يوم":"يومين"):n<=10?"أيام":"يومًا"}`}
/* giveaway add-ons (owner approved 11-19): ONE is mandatory, 3M adhesive is free and preselected; the price per piece is added to the whole order. Same in the invoicing app's giveaway calculator (DIST_ADD). */
const DIST_ADD=[["m3","3M adhesive","لاصق 3M",0],["key","Keychain","ميدالية",3],["mag","Magnet","مغناطيس",5.5],["hand","Hand strap 20 cm","تعليقة يد 20 سم",4],["car","Car strap 40 cm","تعليقة سيارة 40 سم",6]];let DAD="m3";
const dAdd=()=>(DIST_ADD.find(x=>x[0]===DAD)||DIST_ADD[0]);
function distPanel(id,q,n){const L=LANG==="en",ns=distNs(id),r0=distRow(id,q,n);if(!r0)return"";const ad=dAdd()[3],r=Object.assign({},r0,{p:r0.p+ad,tot:Math.round((r0.p+ad)*q*100)/100,old:r0.old?{p:r0.old.p+ad,tot:Math.round((r0.old.p+ad)*q*100)/100}:r0.old}),o=r.old,S=L?"SAR":"ريال";
 let h=ns.length?`<div class="dp-row"><span>${L?"Design":"التصميم"}</span><b>${L?"No. ":"رقم "}${r.n}</b></div>`:"";
 h+=(o?`<div class="dp-sale">🔥 ${L?"Special offer":"عرض خاص"}</div>`:"")+`<div class="dp-row"><span>${L?"Price per piece":"سعر الحبة"}</span><b>${o?`<s class="old">${o.p.toFixed(2)}</s> `:""}${r.p.toFixed(2)} ${S}</b></div><div class="dp-row"><span>${L?"Total":"الإجمالي"}</span><b>${o?`<s class="old">${o.tot.toLocaleString("en-US")}</s> `:""}${r.tot.toLocaleString("en-US")} ${S}</b></div><div class="dp-row"><span>${L?"Approx. time":"المدة التقريبية"}</span><b>${distDays(r.days)}</b></div>`;
 return h}
function distBox(it){if(!DISTP[it.id])return"";const L=LANG==="en";return `<div class="dbox">${distNs(it.id).length?`<div class="lbl">${L?"Design number":"رقم التصميم"}</div><div class="dsel" role="tablist">${distNs(it.id).map(n=>`<button type="button" role="tab" data-dn="${n}" data-di="${it.id}" aria-selected="${n===DISTP[it.id].def}"><img src="hq/${it.id}-x${n}.webp" width="64" height="64" alt="" loading="lazy"><b>${n}</b></button>`).join("")}</div>`:""}<div class="lbl">${L?"Add-on (choose one)":"الإضافة (اختر واحدة)"}</div><div class="dadd" role="radiogroup">${DIST_ADD.map(x=>`<button type="button" role="radio" data-dadd="${x[0]}" data-di="${it.id}" aria-checked="${x[0]===DAD}">${L?x[1]:x[2]}<small>${x[3]?"+"+x[3]+(L?" SAR":" ريال"):(L?"free":"مجاني")}</small></button>`).join("")}</div><div class="lbl">${L?"Quantity":"العدد"}</div><div class="dtabs" role="tablist">${DIST_T.map((t,i)=>`<button type="button" role="tab" data-dq="${t[0]}" data-di="${it.id}" aria-selected="${i===0}">${t[0]}${L?" pcs":" حبة"}${(DISTOFF[it.id]||{})[t[0]]?`<i class="tsale">${L?"Special offer":"عرض خاص"}</i>`:""}</button>`).join("")}</div><div class="dpanel" id="dpanel" data-q="${DIST_T[0][0]}" data-n="${DISTP[it.id].def||0}" role="tabpanel">${distPanel(it.id,DIST_T[0][0],DISTP[it.id].def)}</div><p class="note">${L?"Prices and time are approximate for this piece; we agree the details by message for your occasion and date. For another quantity, or more than 1000, message us.":"الأسعار والمدة تقريبية لهذه القطعة، ونتفق على التفاصيل بالخاص حسب مناسبتك وموعدها. وللكميات الأخرى أو أكثر من 1000 كلّمنا بالخاص."}</p></div>`}
function dnav(it){const L=LANG==="en";let n=0,c=0;if(it.vg){const l=ITEMS.filter(x=>x.vg===it.vg);n=l.length;c=l.findIndex(x=>x.id===it.id)+1}else if(DISTP[it.id]&&distNs(it.id).length>1){const l=distNs(it.id);n=l.length;c=l.indexOf(DISTP[it.id].def)+1||1}
  if(!n&&XIMG[it.id]){n=XIMG[it.id].length+1;c=1}
  if(n<2)return"";const a=L?["Previous design","Next design"]:["التصميم السابق","التصميم التالي"];
  const sz=it.vg&&it.vs?(L?it.vs.replace(/مم/g,"mm"):it.vs):"";
  const st="position:absolute;top:10px;z-index:3;display:flex;align-items:center;gap:6px;direction:rtl;background:rgba(255,255,255,.92);border:2px solid #8a6a2c;border-radius:999px;font:800 15px/1 inherit;color:#2b251c;box-shadow:0 2px 8px rgba(0,0,0,.18)";
  const pill=it.vg?`<span class="dnum" style="${st};left:10px;padding:3px 10px 3px 4px"><b style="min-width:24px;height:24px;border-radius:50%;background:#8a6a2c;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:14px">${c}</b>${L?"Design":"تصميم"}</span>`:"";
  return pill+`<span class="dbadge" id="dbadge" aria-live="polite">${(!it.vg&&!DISTP[it.id])?(L?"Photo":"صورة"):(L?"Design":"تصميم")} <b>${c}</b> / ${n}</span><button type="button" class="dnav pv" data-dnav="-1" data-id="${it.id}" aria-label="${a[0]}"><span dir="ltr">${L?"‹":"›"}</span></button><button type="button" class="dnav nx" data-dnav="1" data-id="${it.id}" aria-label="${a[1]}"><span dir="ltr">${L?"›":"‹"}</span></button>`}
function itemView(id){   /* the piece page: photo + details only. Editing happens on the customise page (editView). */
  const it=ITEMS.find(i=>i.id===id);cur=null;$("#ttl").textContent=it.name;
  $("#main").innerHTML=`<div class="pwrap"><div class="pic"><div class="pimg"><img id="pv" src="hq/${it.id}-0.webp" width="800" height="800" alt="${it.name}" decoding="async">${xth(it.id)}${dnav(it)}</div><div class="acts"><button type="button" data-fav="${it.id}" class="${CUST&&isFav(it.id)?"on":""}">${CUST&&isFav(it.id)?"♥ في المفضلة":"♡ أضف للمفضلة"}</button><button type="button" data-share="${it.id}">🔗 شارك</button><button type="button" data-copylink="${it.id}">📋 انسخ الرابط</button></div></div>
  <div class="pinfo">
  <div class="hd"><h1>${it.name}</h1><span class="use">${it.use}</span></div><div id="revTop"></div>${dsc(it)?`<p class="pdesc">${dsc(it)}</p>`:""}
  <div class="price">${PRICE[it.id]?`<b>السعر: ${PRICE[it.id][0]} ريال</b>${OLD[it.id]?`<s class="old">${OLD[it.id]} ريال</s>`:""}${isFinite(WQ(it.id,RC()))?`<span>الجملة: ${PRICE[it.id][1]} ريال للحبة من ${WQ(it.id,RC())} حبة</span>`:""}<span class="shipn">🚚 التوصيل: ${PAY.ship||DELIV_FEE} ريال · التجهيز: من 3 إلى 7 أيام${isFinite(WQ(it.id,RC()))?" · الجملة بالخاص: عربون 25% والمدة حسب الطلب والعدد":""}</span>`:(DISTP[it.id]?(LANG==="en"?`<b>Price by quantity</b><span>From ${distMin(it.id,1000).toFixed(2)} SAR per piece</span>`:`<b>السعر حسب العدد</b><span>من ${distMin(it.id,1000).toFixed(2)} ريال للحبة</span>`):`<b>السعر بالخاص</b>`)}${vatNote()}${ptsNote(it)}</div>
  ${specHtml(it,"d")}
  ${it.vg?`<div class="vsel"><span class="lbl">${it.vt||"نوع التصميم"}</span><div class="vopts">${ITEMS.filter(x=>x.vg===it.vg).map(x=>`<button type="button" data-var="${x.id}" aria-pressed="${x.id===it.id}"><b>${x.vl}</b><small>${x.vs}</small><em>${PRICE[x.id]?SAR(PRICE[x.id][0]):""}</em></button>`).join("")}</div></div>`:""}
  ${it.sp?`${DISTP[it.id]?distBox(it):`<p class="note">توزيعات ابتداءً من 50 حبة، والسعر والمدة نتفق عليهما بالخاص حسب العدد.</p>`}<button type="button" class="btn gold" data-distask="${it.id}">اطلب التوزيعات بالخاص</button>`:`<div class="ordbox"><p class="note">متوفرة بـ ${COLORS.filter((c,i)=>i&&!HID.has(i)&&!OUT.has(i)).length} لون، وتقدر تعدّل مقاسها حتى ${MAXD} مم.</p>
  <button type="button" class="btn gold" data-edit="${it.id}">${MODELS[it.id]?"🧊 شوفها 3D واختر اللون وأضفها للطلب":"🎨 اختر اللون والمقاس وأضفها للطلب"}</button>
  <p class="note imgnote">صور الألوان والمعاينة مولّدة بالحاسوب لتوضيح اللون، والقطعة المطبوعة قد تختلف قليلاً في درجة اللون.</p>
  <ol class="steps3" aria-label="خطوات الإضافة للطلب"><li>افتح المعاينة</li><li>اختر اللون والمقاس</li><li>اضغط «اعتمد وأضف للطلب»</li></ol></div>`}
  ${it.sp?"":`<div class="dims"><div class="dims-hd"><b>المقاسات الأصلية</b><button type="button" class="help" id="helpBtn">مم ← سم؟</button></div>
   <div class="axes">${AX.map((a,i)=>`<div class="ax"><span class="k">${a[0]}</span><small>${a[1]}</small><span class="v">${it.d?it.d[i]+" مم":"—"}</span><span class="cm">${it.d?cm(it.d[i])+" سم":"يُضاف قريباً"}</span></div>`).join("")}</div>
   <div class="dims-row"><span>الوزن: ${it.g?`<span class="num">${it.g}</span> غرام`:"يُضاف قريباً"}</span><span>القسم: ${it.cat}</span></div></div>`}
  </div></div><section class="rev" id="rev" aria-label="${LANG==="en"?"Reviews":"التقييمات"}"></section>${suggestHtml(it)}`;

  renderRev(lead(it).id);
  /* ?rev=1 (link sent on WhatsApp after delivery): scroll once to the reviews box of this piece */
  if(!window.__revGo&&/[?&]rev=1(&|$)/.test(location.search)){window.__revGo=1;setTimeout(()=>{const b=document.getElementById("rev");if(b)b.scrollIntoView({block:"start"})},900)}}
function editView(id){   /* customise page: preview (3D when available) + colour, size, quantity, other, then confirm */
  const it=ITEMS.find(i=>i.id===id);cur={it,color:0,color2:2,pc:{},pt:-2,qty:1,mc:[],mcOpen:false,other:false,note:"",sizeOn:false,dim:null};$("#ttl").textContent=it.name;
  $("#main").innerHTML=`<div class="sechd"><h2>خصّص: ${it.name}${it.vl?` (${it.vl})`:""}</h2></div>
  <div class="pwrap"><div class="pstage"><div class="pic"><img id="pv" src="hq/${it.id}-0.webp" width="800" height="800" alt="${it.name}" decoding="async">${xth(it.id)}
   ${MODELS[it.id]?`<div class="v3d-stage" id="v3dStage" hidden><div class="v3d-msg" id="v3dMsg">${pldH("جاري تحميل المجسم…",1,it.id)}</div><button type="button" class="arbtn" id="arBtn" hidden>📱 شوفها في غرفتك</button><div class="v3d-hint">اسحب بإصبعك لتدوير القطعة، وقرّب بإصبعين</div>${envHtml()}</div>
   `:""}</div>
   ${MODELS[it.id]?envPanel(it.id):""}<p class="tip3d">${MODELS[it.id]?"🧊 لفّ القطعة بإصبعك وشوفها من كل جهة، واختر اللون من تحت ويتغير عليها مباشرة.":"🎨 اختر اللون من تحت ويتغير على الصورة مباشرة."}</p></div>
  <div class="pinfo">${MODELS[it.id]?`<div class="opt" id="partsBox" hidden></div>`:""}
  <div class="opt" id="mainOpt"><span class="lbl">${it.id==="ltr"?"لون الحرف":"اللون"}: <span id="cname">${COLORS[0][0]}</span></span><div class="sws">${COLORS.map((c,i)=>HID.has(i)?"":`<button type="button" class="sw ${c[1]?"":"orig"}${OUT.has(i)?" out":""}"${OUT.has(i)?` aria-disabled="true" title="${c[0]} — غير متوفر حالياً"`:""} style="${c[1]?"background:"+c[1]:""}" aria-label="${c[0]}" aria-pressed="${i===0}" data-c="${i}"></button>`).join("")}</div></div>${MODELS[it.id]&&MODELS[it.id].two?`
  <div class="opt" hidden><span class="lbl">لون الغطاء العلوي: <span id="cname2">${COLORS[2][0]}</span></span><div class="sws">${COLORS.map((c,i)=>c[1]&&!OUT.has(i)&&!HID.has(i)?`<button type="button" class="sw2" style="background:${c[1]}" aria-label="${c[0]}" aria-pressed="${i===2}" data-s="${i}"></button>`:"").join("")}</div></div>`:""}
  ${it.id==="ltr"?nmCard():""}${LT_IDS[it.id]?ltCard():""}${RN_IDS[it.id]?rnCard():""}${FL_IDS[it.id]?flCard():""}<div class="opt mcopt"${it.id==="ltr"||PARTCOL.has(it.id)?" hidden":""}><button type="button" class="other" id="mcBtn" aria-expanded="false">🎨 ألوان مختلفة للقطع <em class="adp sp">السعر بالخاص</em> <span>+</span></button>
   <div id="mcBox" hidden><small class="pnote">اختر الألوان اللي تبيها، واكتب أي جزء بأي لون. هذا طلب خاص: السعر يختلف عن السعر المعروض حسب عدد الألوان والأجزاء، ونؤكده معك بالخاص قبل الطباعة.</small>
    <div class="sws mcsws">${COLORS.map((c,i)=>c[1]&&!HID.has(i)?`<button type="button" class="mcsw${OUT.has(i)?" out":""}" style="background:${c[1]}" aria-label="${c[0]}"${OUT.has(i)?` aria-disabled="true" title="${c[0]} — غير متوفر حالياً"`:""} aria-pressed="false" data-mc="${i}"></button>`:"").join("")}</div>
    <small class="pnote" id="mcSelRow" hidden><span>الألوان المختارة:</span> <b id="mcNames"></b></small>
    <textarea id="mcNote" maxlength="110" rows="2" placeholder="مثال: الغطاء أسود والباقي أبيض"></textarea></div></div>
  <small class="pnote" id="partHint2"${it.id==="ltr"||PARTCOL.has(it.id)?" hidden":""}>💡 تقدر تغيّر الأجزاء أو الكتابات بلون مختلف: اختر «ألوان مختلفة للقطع» تحت.</small>
  <div class="dims"><div class="dims-hd"><b>تبي مقاس مختلف؟</b><label class="lock"><input type="checkbox" id="sizeOn"> تعديل المقاس</label></div>
   <div id="sizeBox" hidden>
    <div class="axes">${AX.map((a,i)=>`<label class="ax"><span class="k">${a[0]}</span><small>${a[1]} (مم)</small><input type="number" inputmode="decimal" min="1" max="${MAXD}" step="1" id="dim${i}" data-dim="${i}" value="${it.d?it.d[i]:""}" placeholder="مم"><span class="cm" id="cm${i}">${it.d?cm(it.d[i])+" سم":""}</span></label>`).join("")}</div>
    <div class="dims-row">${it.d?`<label class="lock"><input type="checkbox" id="keepRatio" checked> حافظ على النسبة</label><button type="button" class="linkbtn" id="resetDim">رجّع المقاس الأصلي</button>`:"<span>اكتب المقاس اللي تبيه بالمليمتر</span>"}</div>
    <div class="dmsg" id="dmsg" aria-live="polite">أقصى مقاس لكل محور ${MAXD} مم.</div>
   </div></div>
  <div class="opt"><span class="lbl">العدد</span><div class="qty"><button type="button" data-q="1" aria-label="زيادة">+</button><output id="qv">1</output><button type="button" data-q="-1" aria-label="إنقاص">−</button><span class="badge" id="qb"></span></div></div>
  <div class="opt"><button type="button" class="other" id="otherBtn" aria-expanded="false">تفاصيل إضافية قبل الطباعة <em class="adp sp">قد تتغير التكلفة</em> <span>+</span></button>
   <div id="otherBox" hidden><textarea id="note" maxlength="200" rows="3" placeholder="اكتب طلبك، مثلاً: أبيها تعليقة، أو حجم أكبر، أو اسم عليها"></textarea><div class="count"><span id="cnt">0</span>/200</div></div></div>
  <div class="confirm"><b>ملخص اختيارك</b><span id="sumLine"></span><div id="sumPrice" class="prs" aria-live="polite"></div>
   <button type="button" class="btn gold" data-add>اعتمد وأضف للطلب</button></div></div></div><div class="addbar" id="addBar" hidden><div><small>${LANG==="en"?"Total":"الإجمالي"}</small><b id="barTot"></b></div><button type="button" class="btn gold" data-add>اعتمد وأضف للطلب</button></div>`;
  addBarUI();
  qtyUI();prep(id);sumUI();if(it.id==="ltr"){document.body.classList.add("ltrp");const mo=$("#mainOpt"),pl=$("#nmPL");if(mo&&pl)pl.appendChild(mo);nmDraw();NMFONTS.forEach(f=>document.fonts.load("96px '"+f[0]+"'").then(nmDraw))}if(MODELS[it.id])setTimeout(()=>{if(cur&&cur.it.id===id&&!V.on)open3D()},60);
}
function sumUI(){const s=$("#sumLine");if(!s||!cur)return;const sz=cur.sizeOn&&dimsValid()?cur.dim.map(fmt).join(" × ")+" مم":(cur.it.d?cur.it.d.join(" × ")+" مم (الأصلي)":"المقاس الأصلي");
 s.textContent=`اللون: ${cur.mcOpen&&cur.mc.length?"ألوان متعددة ("+cur.mc.map(i=>COLORS[i][0]).join("، ")+")":ctxt()} · المقاس: ${sz} · العدد: ${cur.qty}${cur.qty>=WQ(cur.it.id,RC())?" (جملة)":""}`;const sp=$("#sumPrice");if(sp){const L=LANG==="en",q=cur.qty,u=UP(cur.it.id,q,RC()),la=cur.lt&&PRICE.dletters?PRICE.dletters[0]:0,fk=FL_IDS[cur.it.id]?cur.fl:"",fa=fk==="n"&&PRICE.dflowers?PRICE.dflowers[0]:fk==="a"&&PRICE.dflowersa?PRICE.dflowersa[0]:0,R=n=>n+" "+(L?"SAR":"ريال");let h="",bt="";
  if(cur.mcOpen){h=`<div class="pr-row tot"><span>${L?"Price":"السعر"}</span><b>${L?"Agreed by message (mixed colours)":"يتحدد بالخاص (ألوان متعددة)"}</b></div>`;bt=L?"By message":"السعر بالخاص"}
  else if(u){h=`<div class="pr-row"><span>${L?"Piece":"سعر القطعة"}${q>1?` (${R(u)} × ${q})`:""}</span><b>${R(u*q)}</b></div>`+(la?`<div class="pr-row add"><span>${L?"+ Letters add-on":"+ إضافة الحروف"} (${R(la)}${q>1?" × "+q:""})</span><b>+${R(la*q)}</b></div>`:"")+(fa?`<div class="pr-row add"><span>${fk==="n"?(L?"+ Natural flowers":"+ زهور طبيعية"):(L?"+ Artificial flowers":"+ زهور اصطناعية")} (${R(fa)}${q>1?" × "+q:""})</span><b>+${R(fa*q)}</b></div>`:"")+`<div class="pr-row tot"><span>${L?"Total":"الإجمالي"}</span><b>${R((u+la+fa)*q)}</b></div>`+(cur.sizeOn?`<small class="pnote">${L?"(for the original size)":"(للمقاس الأصلي)"}</small>`:"");bt=R((u+la+fa)*q)}
  sp.innerHTML=h;const b=$("#barTot");if(b)b.textContent=bt}}
let EDIO=null;
function addBarUI(){if(EDIO){EDIO.disconnect();EDIO=null}const c=$(".confirm"),b=$("#addBar");if(!c||!b||!("IntersectionObserver" in window))return;EDIO=new IntersectionObserver(e=>{b.hidden=e[0].isIntersecting||!document.body.classList.contains("ed")},{threshold:0});EDIO.observe(c);sumUI()}
function accCard(){return CUST?`<div class="acc on"><div class="row"><span>الطلب باسم <b>${esc(CUST.n)}</b> · <span dir="ltr">${CUST.p}</span></span><button type="button" class="linkbtn" data-acc>تعديل</button></div><span class="pts" data-pts>${ptsTxt()}</span><span class="pts">⭐ تنضاف لك نقطة ولاء على كل ريال في هذا الطلب</span><button type="button" class="linkbtn" data-favs>❤️ مفضلتي</button></div>`
   :`<div class="acc"><b>سجّل واكسب نقاط ولاء ⭐</b><span class="inote">اسمك وجوالك بس، بدون رقم سري. كل ريال = نقطة، ويوصلنا طلبك جاهز باسمك.</span><button type="button" class="btn alt" data-acc>سجّل الحين</button></div>`}
function cartView(){
  $("#ttl").textContent="طلبي";
  $("#main").innerHTML=`<h2>طلبي</h2>${cart.length?`<div class="lines">${cart.map((o,i)=>`<div class="line"><img src="${o.snap||IMG[o.id].thumb}" alt=""><div><b>${esc(String(o.name))}</b><small>${esc(String(o.color))} · ${o.qty} حبة${isW(o)?" · جملة":""}${o.size?" · مقاس "+esc(String(o.size)):""}${o.note?" · "+esc(o.note):""}</small></div>${isSP(o)?`<em class="pr">السعر بالخاص</em>`:UP(o.id,o.qty,o.rm)?`<em class="pr">${SAR(LT(o))}</em>`:""}${o.id!=="dletters"&&o.id!=="ltr"&&ITEMS.some(x=>x.id===o.id)?`<button type="button" class="lnedit" data-ledit="${i}">تعديل</button>`:""}<button type="button" data-del="${i}" aria-label="حذف">×</button></div>`).join("")}</div>
  ${cart.some(PU)?`<p class="total">الإجمالي: ${TOT()} ريال${cart.some(isSP)?`<small>+ الطلب الخاص (سعره يتحدد بالخاص)</small>`:""}</p>${cart.some(isW)?`<p class="inote dep">💰 ${LANG==="en"?`Deposit required (25% of the order value): <b>${DEP()} SAR</b>`:`العربون المطلوب (25% من قيمة الطلب): <b>${DEP()} ريال</b>`}</p>`:""}${PAY.ship&&!RMD()&&cart.every(o=>UP(o.id,o.qty,o.rm))&&!cart.some(isSP)&&!cart.some(isW)&&(payable()||codable())?`<p class="inote">${PAY.modes?`الدفع أونلاين: تختار عند الدفع بين التوصيل (+${PAY.ship} ريال) والاستلام المباشر (بدون رسوم).${codFee()?"":" الدفع عند الاستلام استلام مباشر أيضًا."}`:`الدفع أونلاين يشمل رسوم التوصيل ${PAY.ship} ريال، فيكون المطلوب ${cart.reduce((a,o)=>a+LT(o),0)+PAY.ship} ريال.${codFee()?"":" الدفع عند الاستلام استلام مباشر بدون رسوم توصيل."}`}</p>`:""}`:""}
  ${RMD()?`<p class="inote">🏪 طلبك يُستلم من رف المحل (بدون توصيل). الدفع أونلاين فقط.</p>`:RMIX()?`<p class="inote">🏪 قطع الرف تُستلم من رف المحل بلا توصيل. وبقية القطع تختار لها التوصيل أو الاستلام. الدفع أونلاين فقط.</p>`:""}
  ${cart.length?`<p class="inote">⏱ ${cart.some(isW)?"مدة تجهيز طلب الجملة: حسب الطلب والعدد، ونتواصل معك بالخاص لتحديدها":"مدة التجهيز: من 3 إلى 7 أيام"}</p>`:""}
  ${cart.length&&!withinLimits()?`<p class="inote">الطلبات الكبيرة (أكثر من 500 حبة في السطر الواحد أو أكثر من 40 سطرًا) نرتبها معك بالخاص، استخدم «أرسل الطلب بالخاص» تحت.</p>`:""}
  ${cart.some(isW)?`<p class="inote">🤝 فيه سعر جملة: طلبات الجملة تتم بالخاص، عربون 25% من قيمة الطلب ومدة التجهيز حسب الطلب والعدد. أرسل الطلب بالخاص ونتواصل معك.</p>`:""}
  ${cart.some(isSP)?`<p class="inote">🎨 فيه طلب خاص (ألوان مختلفة): سعره يختلف عن السعر المعروض. أرسل الطلب بالخاص ونتواصل معك لتأكيد السعر والتفاصيل.</p>`:""}
  ${cart.length&&!cart.some(isW)&&!cart.some(isSP)&&withinLimits()&&!payable()&&!codable()&&cart.some(o=>o.note||o.size)?`<p class="inote">✍️ طلبك فيه ملاحظة أو تخصيص على القطعة، فيتأكد بالخاص قبل الدفع (السعر والتوصيل أو الاستلام نتفق عليهم معك). اضغط «أرسل الطلب بالخاص». لو تبي تدفع مباشرة احذف الملاحظة من القطعة.</p>`:""}
  ${RMDANY()?RCODE():""}
  ${accCard()}
  ${agrBox()}
  ${payable()?`<button type="button" class="btn gold" id="payBtn">ادفع الحين · مدى · Apple Pay</button>`:""}${codable()?`<button type="button" class="btn ${payable()?"alt":"gold"}" id="codBtn">اطلب والدفع عند الاستلام (استلام مباشر)</button><p class="note">بعد طلبك بالدفع عند الاستلام نتواصل معك للتنسيق على مكان الاستلام وموعده.</p>`:""}<div class="dmsec"><button type="button" class="btn ${payable()||codable()?"alt":"gold"}" id="sendBtn">أرسل الطلب بالخاص</button><p class="note sendnote">📋 لما تضغط «أرسل الطلب بالخاص» ننسخ رسالة طلبك جاهزة، ونفتح لك محادثتنا في واتساب والرسالة جاهزة. <b>اضغط إرسال</b>، ونأكد لك طلبك وموعد التجهيز.</p></div>
  <div class="toast" id="toast" aria-live="polite"></div>`
  :accCard()+`<p class="note">ما أضفت قطع بعد.</p><button type="button" class="btn alt" data-home>تصفح القطع</button>`}`;
}
const AX=[["X","العرض"],["Y","العمق / الطول"],["Z","الارتفاع"]];
const fmt=v=>v==null?"—":(Math.round(v*10)/10).toString();
const cm=v=>(Math.round(v)/10).toFixed(1).replace(/\.0$/,"");
function setDim(i,v){
 if(cur.it.d&&$("#keepRatio")&&$("#keepRatio").checked){
  let k=v/cur.it.d[i];const mx=Math.max(...cur.it.d.map(x=>x*k));if(mx>MAXD)k*=MAXD/mx;
  cur.dim=cur.it.d.map(x=>Math.round(x*k*10)/10)
 }else cur.dim[i]=Math.round(v*10)/10}
function dimsValid(){return cur.dim&&cur.dim.every(v=>v!=null&&v>0&&v<=MAXD)}
function syncDims(skip){setTimeout(sumUI,0);
 if(!cur||!cur.dim)return;
 cur.dim.forEach((v,i)=>{const el=$("#dim"+i);if(!el)return;if(i!==skip)el.value=v==null?"":fmt(v);
  const bad=v!=null&&(v<=0||v>MAXD);el.setAttribute("aria-invalid",bad);$("#cm"+i).textContent=v?cm(v)+" سم":""});
 const over=cur.dim.some(v=>v!=null&&v>MAXD),m=$("#dmsg");
 if(over){m.className="dmsg err";m.textContent="أقصى مقاس "+MAXD+" مم لكل محور، عدّل الرقم."}
 else{m.className="dmsg";m.textContent=cur.it.d&&dimsValid()?"المقاس الجديد: "+cur.dim.map(fmt).join(" × ")+" مم":"أقصى مقاس لكل محور "+MAXD+" مم."}}
/* ---------- 3D viewer: the print file itself, so every colour is exact ---------- */
const V={};
/* lazy-load: three.js and its loaders are fetched only when a 3D view is first needed, in order */
let L3D=null;
function load3D(){if(window.THREE&&THREE.OrbitControls)return Promise.resolve();if(L3D)return L3D;
 const one=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.async=false;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.appendChild(s)});
 L3D=["lib/three.min.js","lib/fflate.min.js","lib/STLLoader.js","lib/3MFLoader.js","lib/OrbitControls.js","lib/RoomEnvironment.js"].reduce((p,src)=>p.then(()=>one(src)),Promise.resolve()).catch(e=>{L3D=null;throw e});return L3D}
function open3D(){
 if(!cur||!MODELS[cur.it.id])return;
 if(!(window.THREE&&THREE.OrbitControls)){const id=cur.it.id,b=$("#v3dOpen");if(b)b.setAttribute("aria-busy","true");
  load3D().then(()=>{if(b)b.removeAttribute("aria-busy");if(cur&&cur.it.id===id)open3D_()}).catch(()=>{if(b)b.removeAttribute("aria-busy");const m=$("#v3dMsg");if(m){m.hidden=false;m.textContent="ما قدرنا نحمّل عارض 3D، جرّب مرة ثانية."}});return}
 open3D_()}
function open3D_(){
 if(!window.THREE||!cur)return;const m=MODELS[cur.it.id];if(!m)return;
 const st0=$("#v3dStage");if(!st0)return;if(V.on&&V.id===cur.it.id&&!st0.hidden){close3D();return}
 st0.hidden=false;$("#pv").style.visibility="hidden";V.on=true;
 const ci=cur.color&&!OUT.has(cur.color)?cur.color:(m.def||1);
 const st=$("#v3dStage");
 if(!V.renderer){
  try{V.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch(_){V.renderer=null;close3D();const nb=$("#v3dOpen");if(nb){nb.disabled=true;nb.title="جهازك أو متصفحك ما يدعم عرض 3D، شوف صور القطعة بالألوان"}return}
  V.renderer.domElement.addEventListener("webglcontextlost",ev=>ev.preventDefault());V.renderer.domElement.addEventListener("webglcontextrestored",()=>{V.act=performance.now()});V.renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  V.renderer.outputEncoding=THREE.sRGBEncoding;V.renderer.toneMapping=THREE.NoToneMapping;
  V.scene=new THREE.Scene();V.cam=new THREE.PerspectiveCamera(35,1,0.1,5000);
  try{const pm=new THREE.PMREMGenerator(V.renderer);V.scene.environment=pm.fromScene(new THREE.RoomEnvironment(),0.04).texture;pm.dispose();V.env=true}catch(_){V.env=false}   /* soft studio reflections: plastic looks like plastic, not flat paint (falls back to the old lights if the device cannot build it) */
  const LI={h:0.1,k:0.46,r:0.24,f:0.14,e:0.38};V.LI=LI;   /* tuned by measuring piece colours against the old lights: within about 8/255 of the original colours, white keeps its relief */
  V.scene.add(new THREE.HemisphereLight(0xffffff,0x8a7f72,V.env?LI.h:0.42));
  const k=new THREE.DirectionalLight(0xffffff,V.env?LI.k:0.82);k.position.set(1.2,1.6,1.4);V.scene.add(k);const rim=new THREE.DirectionalLight(0xffffff,V.env?LI.r:0.45);rim.position.set(-1.4,0.4,-1.2);V.scene.add(rim);
  const f=new THREE.DirectionalLight(0xfff4e6,V.env?LI.f:0.35);f.position.set(-1.2,0.6,-0.6);V.scene.add(f);
  V.controls=new THREE.OrbitControls(V.cam,V.renderer.domElement);V.controls.enableDamping=true;V.controls.autoRotate=true;V.controls.autoRotateSpeed=1.6;V.controls.enablePan=false;V.controls.minPolarAngle=Math.PI*0.12;V.controls.maxPolarAngle=Math.PI*0.62;
  V.controls.addEventListener("start",()=>{V.controls.autoRotate=false;V.act=performance.now()});
  ["pointerdown","pointermove","wheel","touchstart"].forEach(ev=>V.renderer.domElement.addEventListener(ev,()=>{V.act=performance.now()},{passive:true}));
  addEventListener("resize",()=>{V.act=performance.now()});envBind();
  const loop=()=>{V.raf=requestAnimationFrame(loop);if(!(V.on&&document.getElementById("v3dStage")))return;
   const t=performance.now(),moved=V.controls.update();
   if(V.controls.autoRotate&&V.t0&&t-V.t0>15000)V.controls.autoRotate=false;   /* a spinning model for minutes only drains the battery */
   if(moved||t-(V.act||0)<1500||t-(V.idleT||0)>500){V.idleT=t;V.renderer.render(V.scene,V.cam)}};loop();
 }
 st.prepend(V.renderer.domElement);
 const r=st.getBoundingClientRect();V.renderer.setSize(r.width,r.height,false);V.cam.aspect=r.width/r.height;V.cam.updateProjectionMatrix();
 if(V.id===cur.it.id&&V.obj){tintMain(ci);set3DShade(cur.color2);partsUI();if(LT_IDS[V.id])ltPlane();if(RN_IDS[V.id])rnPlane();$("#v3dMsg")&&($("#v3dMsg").hidden=true);paintAR();envApply(V.mode||"none");return}
 if(V.obj){V.scene.remove(V.obj);V.obj=null}if(V.surf){V.scene.remove(V.surf);V.surf.material.map.dispose();V.surf.material.dispose();V.surf.geometry.dispose();V.surf=null}if(V.shadow){V.scene.remove(V.shadow);V.shadow.material.map.dispose();V.shadow.material.dispose();V.shadow.geometry.dispose();V.shadow=null}
 V.id=cur.it.id;
 const done=obj=>{
  V.obj=obj;V.tint=[];V.tint2=[];V.parts=[];V.mainHex=null;
  obj.traverse(o=>{if(!o.isMesh)return;o.geometry.computeVertexNormals();
   const name=(o.name||o.parent&&o.parent.name||"").toLowerCase();
   const keep=(m.keep||[]).some(k=>name.includes(k.toLowerCase()));
   const old=o.material&&o.material.color?o.material.color.clone():new THREE.Color(0xffffff);
   o.material=new THREE.MeshStandardMaterial({color:old,roughness:0.5,metalness:0.0,envMapIntensity:(V.LI&&V.env?V.LI.e:0.45),side:THREE.DoubleSide,vertexColors:!!(o.geometry.attributes.color&&keep)});
   if(m.two&&name==="shade")V.tint2.push(o.material);else if(!keep)V.tint.push(o.material);if(keep&&!(m.two&&name==="shade"))V.parts.push({mat:o.material,orig:old.clone(),vc:o.material.vertexColors,nm:name})});
  if(!V.tint.length)obj.traverse(o=>{if(o.isMesh)V.tint.push(o.material)});
  obj.rotation.x=m.up?0:-Math.PI/2;if(m.rotZ)obj.rotation.z=m.rotZ;/* print files are Z-up */
  const box=new THREE.Box3().setFromObject(obj),c=box.getCenter(new THREE.Vector3()),s=box.getSize(new THREE.Vector3());
  obj.position.sub(c);obj.position.y+=s.y*0.0;const d=Math.max(s.x,s.y,s.z);V.D=d;V.floorY=-s.y/2;V.q0=obj.quaternion.clone();V.p0=obj.position.clone();V.dm="orbit";V.controls.enabled=true;V.cam.zoom=1;
  V.nmMesh=null;V.ltMesh=null;V.rnMesh=null;V.rnG0=null;V.rnL=null;V.nmG0=null;V.nmL=null;V.nmCs=null;V.nmCsL=null;V.nmDec=null;V.nmInk=null;V.scene.add(obj);obj.updateMatrixWorld(true);if(V.id==="ltr")setTimeout(nmDraw,0);if(LT_IDS[V.id])setTimeout(ltPlane,0);if(RN_IDS[V.id])setTimeout(rnPlane,0);V.t0=performance.now();V.controls.autoRotate=V.id!=="ltr";V.act=V.t0;
  {const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d"),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,"rgba(0,0,0,.34)");gr.addColorStop(.55,"rgba(0,0,0,.14)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,128,128);
   const tx=new THREE.CanvasTexture(cv),sh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));
   const r=Math.max(s.x,s.z)*1.5;sh.scale.set(r,r,1);sh.rotation.x=-Math.PI/2;sh.position.y=-s.y/2-d*0.002;sh.renderOrder=-1;V.scene.add(sh);V.shadow=sh}
  {/* frame the piece so it fills ~86% of the stage whatever its shape: move the camera back along a fixed view until every corner of its box fits */
   const dir=new THREE.Vector3(1.45,0.95,1.85).normalize().applyAxisAngle(new THREE.Vector3(0,1,0),m.az||0),hb=new THREE.Box3().setFromObject(obj),cs=[];
   obj.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const ps=o.geometry.attributes.position,st=Math.max(1,Math.floor(ps.count/2500));for(let i=0;i<ps.count;i+=st)cs.push(new THREE.Vector3().fromBufferAttribute(ps,i).applyMatrix4(o.matrixWorld))});
   if(!cs.length)for(let i=0;i<8;i++)cs.push(new THREE.Vector3(i&1?hb.max.x:hb.min.x,i&2?hb.max.y:hb.min.y,i&4?hb.max.z:hb.min.z));
   V.cam.near=d/100;V.cam.far=d*30;let best=0;
   for(let a=0;a<12;a++){/* it auto-rotates, so fit the worst angle */
    const ca=Math.cos(a*Math.PI/6),sa=Math.sin(a*Math.PI/6),rc=cs.map(p=>new THREE.Vector3(p.x*ca+p.z*sa,p.y,-p.x*sa+p.z*ca));let dist=d*2.6;
    for(let k=0;k<6;k++){V.cam.position.copy(dir).multiplyScalar(dist);V.cam.lookAt(0,0,0);V.cam.updateProjectionMatrix();V.cam.updateMatrixWorld(true);
     let m=0;rc.forEach(p=>{const q=p.clone().project(V.cam);m=Math.max(m,Math.abs(q.x),Math.abs(q.y))});
     if(!m)break;dist*=Math.max(0.5,Math.min(2,m/0.86))}
    best=Math.max(best,dist)}
   const dist=best||d*2.6;V.cam.position.copy(dir).multiplyScalar(dist);V.cam.lookAt(0,0,0);V.cam.updateProjectionMatrix();
   V.controls.minDistance=dist*0.4;V.controls.maxDistance=dist*2.2}
  V.controls.target.set(0,0,0);V.controls.autoRotate=V.id!=="ltr";
  tintMain(ci);set3DShade(cur.color2);partsUI();$("#v3dMsg").hidden=true;paintAR();envApply(V.mode||"none")};
 const fail=()=>{$("#v3dMsg").textContent="ما قدرنا نحمّل المجسم، جرّب مرة ثانية."};
 if(m.grid)fetch(m.file).then(r=>{if(!r.ok)throw 0;return r.json()}).then(unpackModel).then(d=>{const g=ringGrid(d);done(g.isObject3D?g:new THREE.Mesh(g,new THREE.MeshStandardMaterial()))}).catch(fail);
 else if(/\.stl$/i.test(m.file))new THREE.STLLoader().load(m.file,g=>{const g2=g;done(new THREE.Mesh(g2,new THREE.MeshStandardMaterial()))},undefined,fail);
 else new THREE.ThreeMFLoader().load(m.file,done,undefined,fail);
}
/* ring-grid model: rings of n points (int16, 0.01 mm), Z-up, bottom capped, top open */
/* packed models (tools/pack-models.py): header json + .bin of zigzag varints (position deltas per axis, then running index deltas). Decodes to the same typed arrays the old base64 json held. */
function decodeDV1(d,u){let p=0;const n=d.nv*3,pos=new Int16Array(n),rd=()=>{let v=0,s=0,b;do{b=u[p++];v|=(b&127)<<s;s+=7}while(b&128);return v&1?-((v+1)>>1):v>>1};
 for(let ax=0;ax<3;ax++){let a=0;for(let i=ax;i<n;i+=3){a+=rd();pos[i]=a}}
 const I=d.i32?Uint32Array:Uint16Array,arr=d.ni.map(c=>{const o=new I(c);let a=0;for(let i=0;i<c;i++){a+=rd();o[i]=a}return o});
 const o=Object.assign({},d,{posA:pos,idxA:arr[0]});if(d.keeps)o.keeps=d.keeps.map((k,i)=>Object.assign({},k,{idxA:arr[1+i]}));if(d.hasKeep)o.keepA=arr[arr.length-1];return o}
function unpackModel(d){return d.fmt==="dv1"?fetch(d.bin).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>decodeDV1(d,new Uint8Array(b))):d}
function meshJson(d){if(d.keeps){   /* several fixed-colour parts (logo, text) + main body in the chosen colour */
  const grp=new THREE.Group();grp.add(new THREE.Mesh(meshJson(Object.assign({},d,{keeps:null})),new THREE.MeshStandardMaterial()));
  d.keeps.forEach(k=>{const m=new THREE.Mesh(meshJson(Object.assign({},d,{keeps:null,idx:k.idx,idxA:k.idxA})),new THREE.MeshStandardMaterial({color:new THREE.Color(k.color)}));m.name=k.name||"keep";grp.add(m)});return grp}
 if(d.keep||d.keepA){   /* two-colour print: main body follows the chosen colour, "keep" faces (e.g. white text) stay as printed */
  const grp=new THREE.Group(),a=meshJson(Object.assign({},d,{keep:null,keepA:null})),b=meshJson(Object.assign({},d,{keep:null,keepA:null,idx:d.keep,idxA:d.keepA}));
  grp.add(new THREE.Mesh(a,new THREE.MeshStandardMaterial()));const km=new THREE.Mesh(b,new THREE.MeshStandardMaterial({color:new THREE.Color(d.keepColor||"#ffffff")}));km.name="keep";grp.add(km);return grp}const dec=s=>{const r=atob(s),b=new Uint8Array(r.length);for(let i=0;i<r.length;i++)b[i]=r.charCodeAt(i);return b.buffer};
 const q=d.posA||new Int16Array(dec(d.pos)),ix=d.idxA||(d.i32?new Uint32Array(dec(d.idx)):new Uint16Array(dec(d.idx))),pos=new Float32Array(q.length);for(let i=0;i<q.length;i++)pos[i]=q[i]*d.scale;
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix),1));return g.toNonIndexed()}
function ringGrid(d){if(d.type==="mesh")return meshJson(d);const raw=atob(d.pos),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);
 const q=new Int16Array(b.buffer),R=d.rings,n=d.n,pos=new Float32Array(q.length+3);for(let i=0;i<q.length;i++)pos[i]=q[i]*d.scale;
 const cen=q.length/3,idx=new Uint32Array((R-1)*n*6+n*3);let o=0;
 for(let l=0;l<R-1;l++)for(let k=0;k<n;k++){const a=l*n+k,bb=l*n+(k+1)%n,c=a+n,e=bb+n;idx[o++]=a;idx[o++]=c;idx[o++]=bb;idx[o++]=bb;idx[o++]=c;idx[o++]=e}
 for(let k=0;k<n;k++){idx[o++]=cen;idx[o++]=k;idx[o++]=(k+1)%n}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(idx,1));return g}
const PN={lampman:[["الغطاء العلوي","Top cover"]],pringles:[["الوجه والكتابة","Face & lettering"],["الشارب والعيون","Moustache & eyes"]],chips:[["الكتابة","Text"]],ttt:[["العلامات (4 قطع)","Marks (4 pieces)"],["العلامات (5 قطع)","Marks (5 pieces)"],["العلامات الملوّنة","Coloured marks"]],ltr:[["الاسم والقلوب والزهرة","Name, hearts & flower"]],w1:[["الكأس","Cup"]],clips:[["الصحن الثاني","Second bowl"]],nutbowl:[["الصينية الداخلية","Inner tray"],["الغطاء","Lid"]],knobs:[["المقبض 2","Knob 2"],["المقبض 3","Knob 3"]],lamp:[["القرص السفلي","Bottom disc"],["حلقة القاعدة","Base ring"]],batbox:[["الغطاء","Lid"]]};
const pname=(i,id)=>{const a=PN[id||cur.it.id];return a&&a[i]?a[i][0]:"الجزء "+(i+2)};
const MN={lampman:"الجسم",pringles:"الجسم",chips:"الحامل",ttt:"اللوحة",ltr:"الحرف",w1:"المقبض",clips:"الصحن الأول",nutbowl:"الوعاء",knobs:"المقبض 1",lamp:"اللولب",batbox:"العلبة",xkit:"الجزء 1",ks1:"الجزء 1",ks2:"الجزء 1",ks3:"الجزء 1"};
const PNAMES=[...new Set(Object.values(PN).flat().map(x=>x[0]))];
const partsTxt=()=>{const o=cur.pc||{},ks=Object.keys(o).filter(k=>o[k]);return ks.length?" · "+ks.map(k=>pname(+k)+": "+COLORS[o[k]][0]).join(" · "):""};
const ctxt=()=>COLORS[cur.color][0]+""+partsTxt();
/* part colours: models with extra parts (eyes, text, logo...) get a tab per part. Default = same colour as the main one; the customer may pick any of the colours. */
function ltrHex(nm){if(!cur||cur.it.id!=="ltr"||!nm)return null;const i=nm.includes("hearts")?NMH:nm.includes("flower")?NMFL:0;return i?COLORS[i][1]:null}
function applyParts(){V.act=performance.now();if(!cur||!V.parts||V.id!==cur.it.id)return;const pc=cur.pc||{};
 V.parts.forEach((p,k)=>{const hex=pc[k]?COLORS[pc[k]][1]:ltrHex(p.nm)||(/^keep-p/.test(p.nm)?V.mainHex:null);
  if(hex){p.mat.color.copy(new THREE.Color(hex).convertSRGBToLinear());if(p.mat.vertexColors){p.mat.vertexColors=false;p.mat.needsUpdate=true}}
  else{p.mat.color.copy(p.orig);if(p.mat.vertexColors!==p.vc){p.mat.vertexColors=p.vc;p.mat.needsUpdate=true}}})}
/* order picture: a small computer-made snapshot of the 3D preview in the customer's part colours, shown in his cart (the invoice only carries the colours as text) */
function partSnap(){try{if(!window.THREE||!V.renderer||!V.obj||!V.on||V.id!==cur.it.id)return"";V.renderer.render(V.scene,V.cam);const c=document.createElement("canvas");c.width=c.height=220;const g=c.getContext("2d");g.fillStyle="#eadbc0";g.fillRect(0,0,220,220);const s=V.renderer.domElement,k=Math.min(220/s.width,220/s.height),w=s.width*k,h=s.height*k;g.drawImage(s,(220-w)/2,(220-h)/2,w,h);const u=c.toDataURL("image/jpeg",.78);return u.length<40000?u:""}catch(_){return""}}
/* make the chosen part blink in the preview so the customer sees which one he is colouring */
function flashPart(k){if(!V.obj||!V.on||V.id!==(cur&&cur.it.id))return;const ms=k===-1?(V.tint||[]):k>=0&&V.parts&&V.parts[k]?[V.parts[k].mat]:[];if(!ms.length)return;if(V.fl)clearInterval(V.fl);let n=0;V.fl=setInterval(()=>{const on=n%2===0&&n<6;ms.forEach(m=>{if(m.emissive){m.emissive.setHex(on?0xffc766:0x000000);m.emissiveIntensity=on?0.75:0}});V.act=performance.now();if(++n>=7){clearInterval(V.fl);V.fl=null}},170)}
const FIXED_PARTS=new Set(["snoopy"]); /* parts that keep their colour; only the main mesh changes */
const PARTCOL=new Set(["nutbowl","clips","knobs","xkit","lamp","ks1","ks2","ks3","batbox","ttt"]); /* PARTCOL: every piece made of several physical parts: the customer colours each part (owner 12-06); parts named keep-p* follow the main colour until coloured */
/* old note: */ /* part tabs switched off by the owner (11-07) */
function partsUI(){const b=$("#partsBox"),y=window.scrollY,h=b?b.offsetHeight:0;if(b&&h)b.style.minHeight=h+"px";try{partsUI0()}finally{const fix=()=>{if(Math.abs(window.scrollY-y)>2){if(window.LENIS)LENIS.scrollTo(y,{immediate:true,force:true});else window.scrollTo(0,y)}};fix();requestAnimationFrame(()=>{fix();requestAnimationFrame(()=>{fix();if(b)b.style.minHeight=""})})}}
/* the part tabs are re-rendered on every tap; keep the page where it was (iOS Safari jumped to the top) */
function partsUI0(){const b=$("#partsBox"),mo=$("#mainOpt"),ph=$("#partHint");if(ph)ph.hidden=!(cur&&V.id===cur.it.id&&((V.parts&&V.parts.length)||(MODELS[cur.it.id]&&MODELS[cur.it.id].two)));if(!b)return;
 if(!cur||!V.parts||V.id!==cur.it.id||!PARTCOL.has(cur.it.id)){b.hidden=true;if(mo)mo.hidden=false;const st0=$("#v3dStage"),pv0=$("#pv");if(V.on&&cur&&V.id===cur.it.id){if(st0)st0.hidden=false;if(pv0)pv0.style.visibility="hidden"}return}

 if(!V.parts.length||FIXED_PARTS.has(cur.it.id)){/* single-part model: base colour (photo look) or another colour (3D preview) */
  const base=!cur.color,st=$("#v3dStage"),pv=$("#pv");if(mo)mo.hidden=base;b.hidden=false;
  const show3=true;if(V.on){if(st)st.hidden=!show3;if(pv)pv.style.visibility=show3?"hidden":""}
  b.innerHTML=`<div class="ptabs" role="tablist"><button type="button" class="ptab" role="tab" data-sp="base" aria-pressed="${base}"><i style="background:conic-gradient(#e5484d,#f5c542,#46a758,#3e63dd,#e5484d)"></i>اللون الأساسي</button><button type="button" class="ptab" role="tab" data-sp="other" aria-pressed="${!base}"><i style="background:${COLORS[cur.color||MODELS[cur.it.id].def||1][1]}"></i>لون آخر</button></div>${base?`<small class="pnote">${show3?"حرّك القطعة بإصبعك لتراها من كل الجهات.":"اللون الأساسي كما في الصورة الأصلية."}</small>`:""}`;return}
 cur.pc=cur.pc||{};const n=V.parts.length;if(cur.pt===undefined||cur.pt>=n)cur.pt=-2;const k=cur.pt,sel=k>=0?(cur.pc[k]||0):0;
 const dot=c=>"#"+c.clone().convertLinearToSRGB().getHexString(),mn=MN[cur.it.id]||"الجسم",mh=COLORS[cur.color][1]||"#ddd";
 if(mo)mo.hidden=k!==-1;b.hidden=false;
 const show3=true,st=$("#v3dStage"),pv=$("#pv");if(V.on){if(st)st.hidden=!show3;if(pv)pv.style.visibility=show3?"hidden":""}
 b.innerHTML=`<span class="lbl">اختر الجزء ثم لونه</span>
  <div class="ptabs" role="tablist"><button type="button" class="ptab" role="tab" data-pt="-2" aria-pressed="${k===-2}"><i style="background:conic-gradient(#e5484d,#f5c542,#46a758,#3e63dd,#e5484d)"></i>اللون الأساسي</button><button type="button" class="ptab" role="tab" data-pt="-1" aria-pressed="${k===-1}"><i style="background:${mh}"></i>${mn}</button>${V.parts.map((p,i)=>`<button type="button" class="ptab" role="tab" data-pt="${i}" aria-pressed="${i===k}"><i style="background:${cur.pc[i]?COLORS[cur.pc[i]][1]:/^keep-p/.test(p.nm)?mh:dot(p.orig)}"></i>${pname(i)}</button>`).join("")}</div>
  ${k===-2?`<small class="pnote">${show3?"حرّك القطعة بإصبعك لتراها من كل الجهات.":"الألوان كما في الصورة الأصلية. اختر جزءًا لتغيير لونه."}</small>`:""}
  ${k>=0?`<span class="lbl">${pname(k)}: <span id="pcname">${sel?COLORS[sel][0]:"اللون الأصلي"}</span></span><div class="sws">${COLORS.map((c,i)=>c[1]&&!OUT.has(i)&&!HID.has(i)?`<button type="button" class="sw3" style="background:${c[1]}" aria-label="${c[0]}" aria-pressed="${i===sel}" data-pc="${i}"></button>`:"").join("")}</div>`:""}`;applyParts()}
function set3DShade(i){V.act=performance.now();if(!cur||!COLORS[i]||!COLORS[i][1])return;cur.color2=i;const c=new THREE.Color(COLORS[i][1]).convertSRGBToLinear();(V.tint2||[]).forEach(mt=>mt.color.copy(c));document.querySelectorAll("#main .sw2").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.s===i));if($("#cname2"))$("#cname2").textContent=COLORS[i][0];setTimeout(sumUI,0)}
function tintMain(i){V.act=performance.now();if(!window.THREE||!COLORS[i]||!COLORS[i][1])return;const c=new THREE.Color(COLORS[i][1]).convertSRGBToLinear();(V.tint||[]).forEach(mt=>mt.color.copy(c));V.mainHex=COLORS[i][1];applyParts()} /* tint the 3D main mesh without touching cur.color (used by "اللون الأساسي") */
/* «اللون الأساسي»: the preview goes back to the piece's own base colour (parts, shade and name colour too), for every piece */
function base3D(){if(!window.THREE||!cur||!V.obj||V.id!==cur.it.id)return;const m=MODELS[cur.it.id]||{};cur.pc={};cur.pt=-2;if(cur.it.id==="rubyr"){RNC=0;document.querySelectorAll("[data-rnc]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.rnc==="0"?"true":"false"))}tintMain(m.def||1);if(m.two||cur.it.id==="lampman")set3DShade(2);partsUI();if(RN_IDS[cur.it.id])setTimeout(rnPlane,0);setTimeout(sumUI,0);V.act=performance.now()}
function set3DColor(i){setTimeout(sumUI,0);if(!COLORS[i][1])return;
 const c=new THREE.Color(COLORS[i][1]).convertSRGBToLinear();(V.tint||[]).forEach(mt=>mt.color.copy(c));if(!(cur&&PARTCOL.has(cur.it.id)&&cur.pt===-1))V.mainHex=COLORS[i][1];applyParts();
 document.querySelectorAll("#v3dSws .sw").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c3===i));$("#v3dCname")&&($("#v3dCname").textContent=COLORS[i][0]);
 if(cur){cur.color=i;document.querySelectorAll("#main .sw").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c===i));if($("#cname"))$("#cname").textContent=COLORS[i][0];paint();partsUI();}}
/* ===== 3D stage scene: no surface / table surface / the customer's own photo; move, spin, lay flat (the customer's choices are kept while he browses pieces) ===== */
const ENVS=[["none","بدون سطح","No surface"],["wood","خشب","Wood"],["marble","رخام","Marble"],["cloth","قماش","Fabric"],["white","أبيض","White"],["photo","📷 صورتي","📷 My photo"]];
function envHtml(){const g=(a,e)=>LANG==="en"?e:a;
 return `<input type="file" id="envF" accept="image/*" hidden>`}
function envPanel(id){const g=(a,e)=>LANG==="en"?e:a;return `<div class="envP" id="envP"><div class="r">${ENVS.map(e=>`<button type="button" data-env="s:${e[0]}">${g(e[1],e[2])}</button>`).join("")}</div><div class="r"><button type="button" data-env="d:orbit">👁 ${g("زاوية العرض","View")}</button><button type="button" data-env="d:move">✥ ${g("تحريك","Move")}</button><button type="button" data-env="d:spin">⟳ ${g("تدوير القطعة","Spin")}</button><button type="button" data-env="z:1" aria-label="${g("تكبير","Zoom in")}">＋</button><button type="button" data-env="z:-1" aria-label="${g("تصغير","Zoom out")}">－</button></div>${DIM[id]?`<div class="r" id="envRoom" hidden><button type="button" data-env="room">📏 ${g("حجمها الحقيقي في صورتي","Real size in my photo")}</button></div>`:""}<div class="r"><button type="button" data-env="p:flat">${g("مسطّحة","Lay flat")}</button><button type="button" data-env="p:up">${g("قائمة","Upright")}</button><button type="button" data-env="p:y">${g("لفّ 90°","Turn 90°")}</button><button type="button" data-env="p:x">${g("اقلبها 90°","Tilt 90°")}</button><button type="button" data-env="p:reset">↺ ${g("إعادة","Reset")}</button></div></div>`}
function envBox(){V.obj.updateMatrixWorld(true);return new THREE.Box3().setFromObject(V.obj)}
function envShadow(){if(!V.shadow||!V.obj)return;const b=envBox(),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),r=Math.max(s.x,s.z)*1.5;V.shadow.scale.set(r,r,1);V.shadow.position.set(c.x,b.min.y-V.D*0.002,c.z);if(V.surf)V.surf.position.y=V.floorY-V.D*0.004}
function envSettle(){if(V.surf){const b=envBox();V.obj.position.y+=V.floorY-b.min.y;V.obj.updateMatrixWorld(true)}envShadow();V.act=performance.now()}
function envKeep(c){const c2=envBox().getCenter(new THREE.Vector3());V.obj.position.x+=c.x-c2.x;V.obj.position.z+=c.z-c2.z;if(!V.surf)V.obj.position.y+=c.y-c2.y;V.obj.updateMatrixWorld(true);envSettle()}
function envRot(axis,ang){const c=envBox().getCenter(new THREE.Vector3()),q=new THREE.Quaternion().setFromAxisAngle(axis,ang);V.obj.quaternion.premultiply(q);V.obj.position.sub(c).applyQuaternion(q).add(c);envKeep(c)}
function envRight(){return new THREE.Vector3().setFromMatrixColumn(V.cam.matrixWorld,0)}
function envMove(dx,dy){const cam=V.cam,h=V.renderer.domElement.clientHeight||400,c=envBox().getCenter(new THREE.Vector3()),k=2*(cam.position.distanceTo(c)/cam.zoom)*Math.tan(cam.fov*Math.PI/360)/h,r=envRight();
 if(V.surf){const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;f.normalize();V.obj.position.addScaledVector(r,dx*k).addScaledVector(f,-dy*k*1.25)}
 else V.obj.position.addScaledVector(r,dx*k).addScaledVector(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),-dy*k);
 const lim=V.D*3;if(V.obj.position.length()>lim)V.obj.position.setLength(lim);V.obj.updateMatrixWorld(true);envSettle()}
function envTex(kind){const N=1024,cv=document.createElement("canvas");cv.width=cv.height=N;const g=cv.getContext("2d");let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return(sd-1)/2147483646};
 if(kind==="wood"){g.fillStyle="#b98b5c";g.fillRect(0,0,N,N);const pl=4,ph=N/pl;for(let p=0;p<pl;p++){const y0=p*ph,tone=(rnd()-.5)*26;g.fillStyle="rgb("+(185+tone|0)+","+(139+tone|0)+","+(92+tone|0)+")";g.fillRect(0,y0,N,ph);
   for(let i=0;i<46;i++){const y=y0+rnd()*ph,a=.05+rnd()*.14,w=.6+rnd()*2.4,ph2=rnd()*6,am=1+rnd()*5;g.strokeStyle="rgba(70,40,18,"+a+")";g.lineWidth=w;g.beginPath();for(let x=0;x<=N;x+=16){const yy=y+Math.sin(x/90+ph2)*am;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
   g.fillStyle="rgba(50,28,12,.55)";g.fillRect(0,y0,N,2)}}
 else if(kind==="marble"){g.fillStyle="#d8d7d3";g.fillRect(0,0,N,N);try{g.filter="blur(.8px)"}catch(_){}
  for(let i=0;i<16;i++){let x=rnd()*N,y=rnd()*N,a=rnd()*6.28;g.strokeStyle="rgba(70,74,84,"+(.16+rnd()*.34)+")";g.lineWidth=.8+rnd()*2.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<44;k++){a+=(rnd()-.5)*.9;x+=Math.cos(a)*22;y+=Math.sin(a)*22;g.lineTo(x,y)}g.stroke()}
  try{g.filter="none"}catch(_){}}
 else if(kind==="cloth"){g.fillStyle="#8e9096";g.fillRect(0,0,N,N);for(let i=0;i<N;i+=3){g.fillStyle="rgba(255,255,255,"+(.04+rnd()*.05)+")";g.fillRect(i,0,1,N);g.fillStyle="rgba(0,0,0,"+(.04+rnd()*.05)+")";g.fillRect(0,i,N,1)}for(let i=0;i<9000;i++){g.fillStyle="rgba(0,0,0,"+rnd()*.07+")";g.fillRect(rnd()*N,rnd()*N,2,2)}}
 else{g.fillStyle="#f3f1ec";g.fillRect(0,0,N,N);for(let i=0;i<5000;i++){g.fillStyle="rgba(0,0,0,"+rnd()*.03+")";g.fillRect(rnd()*N,rnd()*N,2,2)}}
 g.globalCompositeOperation="destination-in";const gr=g.createRadialGradient(N/2,N/2,0,N/2,N/2,N/2);gr.addColorStop(0,"#000");gr.addColorStop(.5,"#000");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,N,N);
 const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,V.renderer.capabilities.getMaxAnisotropy());return t}
function envApply(mode){if(!V.obj||!V.renderer)return;const was=!!V.surf;V.mode=mode;const st=$("#v3dStage");
 if(V.surf){V.scene.remove(V.surf);V.surf.material.map.dispose();V.surf.material.dispose();V.surf.geometry.dispose();V.surf=null}
 if(st){if(mode==="photo"&&V.photoUrl)st.style.setProperty("background","center/cover no-repeat url("+V.photoUrl+")","important");else st.style.removeProperty("background")}
 if(V.shadow)V.shadow.visible=mode!=="photo";
 const surf=mode!=="none"&&mode!=="photo";V.controls.maxPolarAngle=Math.PI*(surf?0.49:0.62);
 if(surf){const R=V.D*5,m=new THREE.Mesh(new THREE.PlaneGeometry(2*R,2*R),new THREE.MeshStandardMaterial({map:envTex(mode),transparent:true,roughness:.78,metalness:0,envMapIntensity:.55,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=-2;V.surf=m;V.scene.add(m);envSettle()}
 else{if(was){const c=envBox().getCenter(new THREE.Vector3());V.obj.position.y-=c.y;V.obj.updateMatrixWorld(true)}envShadow()}
 V.act=performance.now();envUI()}
function envUI(){const rr=$("#envRoom");if(rr)rr.hidden=V.mode!=="photo";document.querySelectorAll("[data-env]").forEach(b=>{const[a,v]=b.dataset.env.split(":");if(a!=="s"&&a!=="d")return;const on=a==="s"?v===(V.mode||"none"):v===(V.dm||"orbit");b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))})}
function envDrag(v){V.dm=v;V.controls.enabled=v==="orbit";if(v!=="orbit")V.controls.autoRotate=false;envUI()}
function envBind(){const el=V.renderer.domElement;let lx=0,ly=0,on=false;
 el.addEventListener("pointerdown",e=>{if(V.dm==="move"||V.dm==="spin"){on=true;lx=e.clientX;ly=e.clientY;try{el.setPointerCapture(e.pointerId)}catch(_){}}});
 el.addEventListener("pointermove",e=>{if(!on||!V.obj)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(V.dm==="move")envMove(dx,dy);else{envRot(new THREE.Vector3(0,1,0),dx*0.012);envRot(envRight(),dy*0.012)}});
 const up=()=>{on=false};el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-env]");if(!b)return;const[a,v]=b.dataset.env.split(":"),P=$("#envP");
 if(a==="tog"){if(P){P.hidden=!P.hidden;b.setAttribute("aria-expanded",String(!P.hidden));if(!P.hidden)envUI()}return}
 if(!V.obj||!V.renderer)return;
 if(a==="s"){if(v==="photo"&&(!V.photoUrl||V.mode==="photo")){const f=$("#envF");if(f)f.click()}else envApply(v)}
 else if(a==="room"){ROOMID=cur.it.id;openPol("room")}
 else if(a==="d")envDrag(v);
 else if(a==="z"){V.cam.zoom=Math.max(.5,Math.min(3,V.cam.zoom*(v==="1"?1.2:1/1.2)));V.cam.updateProjectionMatrix();V.act=performance.now()}
 else if(a==="p"){V.controls.autoRotate=false;
  if(v==="y")envRot(new THREE.Vector3(0,1,0),Math.PI/2);
  else if(v==="x")envRot(envRight(),Math.PI/2);
  else if(v==="flat"){const s=envBox().getSize(new THREE.Vector3());if(s.x<s.y&&s.x<=s.z)envRot(new THREE.Vector3(0,0,1),Math.PI/2);else if(s.z<s.y&&s.z<s.x)envRot(new THREE.Vector3(1,0,0),Math.PI/2)}
  else if(v==="up"){const c=envBox().getCenter(new THREE.Vector3());V.obj.quaternion.copy(V.q0);envKeep(c)}
  else if(v==="reset"){V.obj.quaternion.copy(V.q0);V.obj.position.copy(V.p0);V.cam.zoom=1;V.cam.updateProjectionMatrix();envDrag("orbit");envSettle()}}});
document.addEventListener("change",e=>{const f=e.target;if(!f||f.id!=="envF"||!f.files||!f.files[0])return;const file=f.files[0];if(!/^image\//.test(file.type)){f.value="";return}if(V.photoUrl)URL.revokeObjectURL(V.photoUrl);V.photoFile=file;V.photoUrl=URL.createObjectURL(file);f.value="";envApply("photo")});
function close3D(){V.on=false;const s=$("#v3dStage");if(s)s.hidden=true;const p=$("#pv");if(p)p.style.visibility="";const b=$("#v3dOpen");if(b){b.setAttribute("aria-pressed","false");b.innerHTML="<span>3D</span>"}}
/* wholesale threshold by piece weight: <100 g → 12 pcs, ≥100 g → 6 pcs (unknown weight → 12) */
/* a piece whose wholesale price equals its single price has no wholesale tier (WQ = Infinity: nothing is shown or applied) */
const WQ=(id,rm)=>{if(rm)return Infinity;if(PRICE[id]&&PRICE[id][1]>=PRICE[id][0])return Infinity;const it=ITEMS.find(i=>i.id===id);return it&&it.g>=100?6:12};
const isW=o=>o.qty>=WQ(o.id,o.rm);
const UP=(id,q,rm)=>PRICE[id]?(q>=WQ(id,rm)?PRICE[id][1]:PRICE[id][0]):0;
const LT=o=>UP(o.id,o.qty,o.rm)*o.qty;
const SAR=n=>`${n} ريال`;
const DEP=()=>Math.ceil(TOT()*0.25);   /* wholesale deposit: 25% of the order value, rounded up */
const AR=n=>String(n);
function qtyUI(){setTimeout(sumUI,0);const w=WQ(cur.it.id,RC());$("#qv").textContent=cur.qty;const b=$("#qb");if(!isFinite(w)){b.className="badge";b.textContent="";return}b.className="badge"+(cur.qty>=w?" on":"");b.textContent=cur.qty>=w?"سعر الجملة مفعّل لهذه القطعة ✓":`سعر الجملة من ${AR(w)} حبة من نفس القطعة (باقي ${w-cur.qty})`}
const isSP=o=>/^🎨 طلب خاص/.test((o&&o.note)||"");   /* special order (mixed colours): no fixed price, confirmed by message */
const PU=o=>isSP(o)?0:UP(o.id,o.qty,o.rm);
const TOT=()=>cart.reduce((a,o)=>a+(isSP(o)?0:LT(o)),0);
function addLine(o){const ex=cart.find(x=>x.id===o.id&&x.ci===o.ci&&(x.color||"")===(o.color||"")&&(x.size||"")===(o.size||"")&&(x.note||"")===(o.note||"")&&!!x.rm===!!o.rm);if(ex){ex.qty=Math.min(999,ex.qty+o.qty);return ex}cart.push(o);return o}   /* identical lines are merged so the wholesale quantity counts the total */
function cartUI(){if(!cart.length)OREF="";$("#cartN").textContent=cart.reduce((a,o)=>a+o.qty,0);try{localStorage.setItem("rax3d_cart",JSON.stringify(cart))}catch(_){}}
try{const s=JSON.parse(localStorage.getItem("rax3d_cart")||"[]");if(Array.isArray(s))s.forEach(o=>{if(o&&IMG[o.id]&&COLORS[o.ci]&&!HID.has(o.ci)&&Number.isInteger(o.qty)&&o.qty>0&&o.qty<=9999&&cart.length<30)addLine({id:o.id,name:String(o.name).slice(0,80),color:/^🎨 طلب خاص/.test(String(o.note||""))?"ألوان متعددة":(typeof o.color==="string"&&o.color.startsWith(COLORS[o.ci][0])?o.color.slice(0,200):COLORS[o.ci][0]),snap:/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(String(o.snap||""))&&o.snap.length<40000?o.snap:undefined,ci:o.ci,qty:o.qty,size:o.size||undefined,note:String(o.note||"").slice(0,200),rm:o.rm?1:undefined})});if(cart.length)cartUI()}catch(_){}
/* ---------- order code: short and easy to keep (e.g. RX-7KM3Q). The order details travel in the message text itself,
   which the invoicing app reads when the whole message is pasted. Same code for the whole cart. ---------- */
let OREF="";
function orderCode(){if(!OREF){const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",r=new Uint32Array(5);crypto.getRandomValues(r);OREF="RX-"+[...r].map(x=>A[x%A.length]).join("")}return OREF}
/* شريك المبيعات (Remedy): الرابط ?src=REMEDY (رمز QR على الرف) يحفظ المصدر 24 ساعة ويُرسل مع الطلب لتسجيله؛ لا خصم للعميل ولا شيء على الإيصال */
/* Remedy (المالك 12-02): القطعة التي تُفتح من رمز QR على رف Remedy (?p=<id>&src=REMEDY) تُحفظ بلا مدة (localStorage rax3d_src = {ids}) مع قطع تصميمها (vg).
   طلب كل قطعه من هذه القطع: استلام من فرع Remedy فقط، بلا توصيل ولا دفع عند الاستلام (الكاش لغير قطع Remedy فقط)، ويُسجَّل src=REMEDY. السلة المختلطة: قطع Remedy تُستلم من فرعه، وبقية القطع تختار لها التوصيل أو الاستلام. */
/* Remedy: صفحة خاصة (رمز QR على الرف: ?src=REMEDY أو ?src=REMEDY&p=<id>). كل سطر يُضاف للسلة من داخل صفحة Remedy (أو صفحات قطعها المفتوحة منها) يحمل rm:1 ويُحسب عليه العمولة؛ ما يُضاف من خارجها يبقى لراكس فقط. */
const REMIDS=["drip","dripl","knobs","xkit"];
const RC=()=>!!(hist[hi]&&hist[hi].r);
const RMDANY=()=>cart.some(o=>o.rm);
const RMD=()=>cart.length>0&&cart.every(o=>o.rm);
const RMIX=()=>RMDANY()&&!RMD();
const SRC=()=>RMDANY()?"REMEDY":"";
const RMIDX=()=>cart.map((o,i)=>o.rm?i:-1).filter(i=>i>=0).join(",");
const RCODE=()=>`<div class="rcode" style="margin:10px 0"><label style="display:block;font-size:13px;margin-bottom:4px">${LANG==="en"?"Order code":"كود الطلب"}</label><input type="text" readonly value="REMEDY" dir="ltr" aria-label="${LANG==="en"?"Order code":"كود الطلب"}" style="width:100%;font-weight:700;letter-spacing:.12em;text-align:center"><small style="display:block;margin-top:4px;opacity:.8">${LANG==="en"?"Added automatically":"أُضيف الكود تلقائيًا"}</small></div>`;
function remView(){
  const L=LANG==="en",list=REMIDS.map(id=>ITEMS.find(i=>i.id===id)).filter(i=>i&&!i.hid);
  $("#ttl").textContent=L?"RAX3D coffee pieces":"قطع RAX3D للقهوة";
  $("#main").innerHTML=`<div class="sechd"><h2>${L?"RAX3D coffee pieces":"قطع RAX3D للقهوة"}</h2><small>${list.length} ${L?"pieces":"قطع"}</small></div>${RCODE()}<p class="inote">${L?"Pick your piece and colour, pay online, and collect it from the shelf (no delivery).":"اختر قطعتك ولونك، وادفع أونلاين، واستلمها من الرف (بدون توصيل)."}</p><div class="grid">${list.map(card).join("")}</div>`;
}
/* الصفحة لا تُفتح إلا برابط الباركود: المفتاح k في الرابط يُقارَن ببصمته SHA-256 هنا (المفتاح نفسه ليس في الكود). رابط بلا مفتاح أو بمفتاح خاطئ يفتح الموقع العادي. */
let RMS=false;try{RMS=sessionStorage.getItem("rax3d_rmds")==="1"}catch(_){} /* true only in a tab that opened the barcode link: shows the way back to the Remedy page */
const RKH="3fb85e84ed7bcc3fad9d157c9a8e3ede50ca470fddf44cb801e8cc26c06ffe8e";
(()=>{try{const q=new URLSearchParams(location.search);if((q.get("src")||"").toUpperCase()!=="REMEDY"||!q.get("k")||!(window.crypto&&crypto.subtle))return;crypto.subtle.digest("SHA-256",new TextEncoder().encode("rmd:"+q.get("k"))).then(b=>{if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")!==RKH)return;const p=q.get("p")||document.documentElement.dataset.p,h=[{v:"home"},{v:"rem",r:1}];if(p&&REMIDS.includes(p)&&ITEMS.some(x=>x.id===p))h.push({v:"item",id:p,r:1});RMS=true;try{sessionStorage.setItem("rax3d_rmds","1")}catch(_){}hist=h;hi=h.length-1;render(true)}).catch(()=>{})}catch(_){}})();
function sizeText(o,en){if(o.size)return o.size+(en?" mm":" مم");const it=ITEMS.find(i=>i.id===o.id);return it&&it.d?(en?"Original — ":"الأصلي — ")+it.d.join(" × ")+(en?" mm":" مم"):(en?"Original":"الأصلي")}
function msgEN(){return "Hello RAX3D 👋\n\nI'd like to order the following:\n\n"+(CUST?`\n* Name: ${CUST.n}\n* Mobile: ${CUST.p}\n`:"\n* Name: \n* Mobile: \n")+cart.map(o=>`\n* Piece: ${tr(o.name)}\n* Colour: ${tr(o.color)}\n* Size: ${sizeText(o,true)}\n* Quantity: ${o.qty}${isW(o)?" (wholesale)":""}${isSP(o)?"\n* Price: to be confirmed by message (mixed colours)":UP(o.id,o.qty,o.rm)?`\n* Price: ${LT(o)} SAR`:""}\n* Extra options: ${o.note||"None"}`).join("\n")+(cart.some(PU)?`\n\nTotal: ${TOT()} SAR`+(cart.some(isSP)?" (excluding the special order, priced by message)":""):"")+(cart.some(isW)?`\n\n* Wholesale order: deposit (25% of the order value) = ${DEP()} SAR; we agree the preparation time by message`:"")+"\n\nThank you."}
let REDEEM=null,DELIV=false;const DELIV_FEE=25;
function msg(){let b=msgBase();if(RMIX())b+=LANG==="en"?"\n\n🏪 Shelf items (REMEDY): pick-up from the shop shelf, no delivery":"\n\n🏪 قطع الرف (REMEDY): الاستلام من الرف بدون توصيل";if(RMD())b+=LANG==="en"?"\n\n🏪 Pick-up from the shop shelf (REMEDY), no delivery":"\n\n🏪 الاستلام من رف المحل (REMEDY)، بدون توصيل";if(DELIV){const free=!!(REDEEM&&REDEEM.ship),fee=free?0:DELIV_FEE,pt=cart.every(o=>UP(o.id,o.qty,o.rm))?cart.reduce((x,o)=>x+LT(o),0)+fee:0;const d=LANG==="en"?"\n\n* Delivery: I would like delivery. Delivery fee: "+(free?"free (3000 points)":DELIV_FEE+" SAR")+(pt?" (total with delivery: "+pt+" SAR)":"")+". Location to be agreed privately.":"\n\n* التوصيل: أبغى توصيل. رسوم التوصيل: "+(free?"مجانًا (استبدال 3000 نقطة)":DELIV_FEE+" ريال")+(pt?" (الإجمالي مع التوصيل: "+pt+" ريال)":"")+". نتفق على الموقع بالخاص.";const k=LANG==="en"?"\n\nThank you.":"\n\nشكرًا لكم.";b=b.endsWith(k)?b.slice(0,-k.length)+d+k:b+d}return b+(REDEEM?(LANG==="en"?"\n\n* Loyalty redemption: "+REDEEM.en:"\n\n* استبدال نقاط الولاء: "+REDEEM.ar):"")}
function msgBase(){if(LANG==="en")return msgEN();return "مرحبًا RAX3D 👋\n\nأرغب في تقديم الطلب التالي:\n\n"+(CUST?`\n* الاسم: ${CUST.n}\n* الجوال: ${CUST.p}\n`:"\n* الاسم: \n* الجوال: \n")+cart.map(o=>`\n* القطعة: ${o.name}\n* اللون: ${o.color}\n* المقاس: ${sizeText(o)}\n* الكمية: ${o.qty}${isW(o)?" (جملة)":""}${isSP(o)?"\n* السعر: يتحدد بالخاص (ألوان متعددة)":UP(o.id,o.qty,o.rm)?`\n* السعر: ${LT(o)} ريال`:""}\n* خيارات إضافية: ${o.note||"لا يوجد"}`).join("\n")+(cart.some(PU)?`\n\nالإجمالي: ${TOT()} ريال`+(cart.some(isSP)?" (بدون الطلب الخاص، سعره يتحدد بالخاص)":""):"")+(cart.some(isW)?`\n\n* طلب جملة: العربون (25% من قيمة الطلب) = ${DEP()} ريال، ونتفق على مدة التجهيز بالخاص`:"")+"\n\nشكرًا لكم."}

/* ---------- recolor: keeps the photo's light and shade, swaps only the printed part's colour ---------- */
/* every piece is pre-rendered in every colour at high resolution and checked by eye */
function prep(id){for(let i=1;i<BASEN;i++){if(HID.has(i))continue;const im=new Image();im.decoding="async";im.src=`hq/${id}-${i}.webp`}}
function paint(){setTimeout(sumUI,0);const p=$("#pv");if(!p||!cur)return;const src=`hq/${cur.it.id}-${cur.color<BASEN?cur.color:0}.webp`;if(p.getAttribute("src")!==src){p.src=src;if(XIMG[cur.it.id]&&!DISTP[cur.it.id]){p.dataset.gi=0;const bb=$("#dbadge b");if(bb)bb.textContent=1}document.querySelectorAll(".xth button").forEach((b,i)=>b.setAttribute("aria-pressed",i===0))}}

/* ---------- events ---------- */
document.addEventListener("click",e=>{   /* mixed-colour (special order) option on the item page */
 const t=e.target.closest("#mcBtn,.mcsw");if(!t||!cur)return;
 if(t.id==="mcBtn"){cur.mcOpen=!cur.mcOpen;$("#mcBox").hidden=!cur.mcOpen;t.setAttribute("aria-expanded",cur.mcOpen);t.querySelector("span").textContent=cur.mcOpen?"−":"+";sumUI();return}
 if(t.classList.contains("out"))return;   /* the general handler below shows the "not available" toast */
 const i=+t.dataset.mc,k=cur.mc.indexOf(i);if(k>=0)cur.mc.splice(k,1);else if(cur.mc.length<6)cur.mc.push(i);else{toastMsg("الحد الأقصى 6 ألوان");return}
 t.setAttribute("aria-pressed",cur.mc.includes(i));const nm=cur.mc.map(x=>LANG==="en"?tr(COLORS[x][0]):COLORS[x][0]);$("#mcSelRow").hidden=!nm.length;$("#mcNames").textContent=nm.join(LANG==="en"?", ":"، ");sumUI()});
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 {const dv=t.closest&&t.closest("[data-dnav]");if(dv){const d=+dv.dataset.dnav,id=dv.dataset.id,it=ITEMS.find(x=>x.id===id);if(it&&it.vg){const l=ITEMS.filter(x=>x.vg===it.vg),i=l.findIndex(x=>x.id===id);hist[hi]={v:"item",id:l[(i+d+l.length)%l.length].id};render(false)}else if(DISTP[id]){const l=distNs(id),pn=$("#dpanel"),cn=+(pn&&pn.dataset.n)||DISTP[id].def,i=Math.max(0,l.indexOf(cn));distSel(id,l[(i+d+l.length)%l.length])}else if(XIMG[id]){const p=$("#pv"),l=[null,...XIMG[id]],ni=((+p.dataset.gi||0)+d+l.length)%l.length;p.dataset.gi=ni;p.src=ni?l[ni]:(typeof cur!=="undefined"&&cur&&cur.it?`hq/${cur.it.id}-${cur.color}.webp`:`hq/${id}-0.webp`);const bb=$("#dbadge b");if(bb)bb.textContent=ni+1}return}}
 if(t.dataset.dn){distSel(t.dataset.di,+t.dataset.dn);return}
 if(t.dataset.dadd){DAD=t.dataset.dadd;t.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-checked",b===t));const pn=$("#dpanel");if(pn)pn.innerHTML=distPanel(t.dataset.di,+pn.dataset.q,+pn.dataset.n||0);return}
  if(t.dataset.dq){const q=+t.dataset.dq,pn=$("#dpanel");if(pn){pn.dataset.q=q;pn.innerHTML=distPanel(t.dataset.di,q,+pn.dataset.n||0);t.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b===t))}return}
 if(t.dataset.x){const p=$("#pv");if(p){let s=t.dataset.x;if(t.dataset.main&&typeof cur!=="undefined"&&cur&&cur.it)s=`hq/${cur.it.id}-${cur.color}.webp`;p.src=s;document.querySelectorAll(".xth button").forEach(b=>b.setAttribute("aria-pressed",b===t));const m=/^hq\/(\w+)-x(\d+)\.webp$/.exec(t.dataset.x);if(m&&DISTP[m[1]]&&DISTP[m[1]].v&&$("#dpanel")){distSel(m[1],+m[2])}}return}
 if(t.id==="cartBtn"){if(hist[hi].v!=="cart")go({v:"cart"})}
 else if(t.hasAttribute("data-rem")){closeDrawer();if(!(hist[hi].v==="rem"))go({v:"rem",r:1})}
 else if(t.hasAttribute("data-home")){closeDrawer();if(hist[hi].v!=="home")go({v:"home"})}
 else if(t.dataset.cat){closeDrawer();const v=hist[hi];if(!(v.v==="cat"&&v.cat===t.dataset.cat))go({v:"cat",cat:t.dataset.cat})}
 else if(t.dataset.var){hist[hi]={v:"item",id:t.dataset.var,...(RC()?{r:1}:{})};render(false)}
 else if(t.dataset.open)go({v:"item",id:t.dataset.open,...(RC()?{r:1}:{})})
 else if(t.dataset.ledit!==undefined){const o=cart[+t.dataset.ledit];if(!o)return;EDITLN=o;go({v:"edit",id:o.id,...(o.rm?{r:1}:{})});
  setTimeout(()=>{if(!cur||cur.it.id!==o.id)return;cur.qty=o.qty;qtyUI();const sw=document.querySelector('#mainOpt .sw[data-c="'+o.ci+'"]');if(sw&&!sw.classList.contains("out"))sw.click();
   if(o.note&&!/^(🎨|✍️)/.test(o.note)){const ob=$("#otherBtn");if(ob)ob.click();const nt=$("#note");if(nt){nt.value=o.note;nt.dispatchEvent(new Event("input",{bubbles:true}))}}
   const hd=document.querySelector(".sechd h2");if(hd)hd.textContent="تعديل: "+o.name;document.querySelectorAll("[data-add]").forEach(ab=>ab.textContent="احفظ التعديل")},120)}
 else if(t.dataset.del!==undefined){cart.splice(+t.dataset.del,1);cartUI();cartView()}
 else if(t.id==="copy"){navigator.clipboard.writeText(msg()).then(()=>{$("#toast").textContent="تم النسخ، الصقه في الخاص"}).catch(()=>{$("#toast").textContent=msg()})}
 else if(t.classList&&t.classList.contains("out")){toastMsg(COLORS[+(t.dataset.c||t.dataset.c3||t.dataset.mc)][0]+" غير متوفر حالياً")}
 else if(cur&&t.dataset.sp==="3d"){cur.v3=!cur.v3;partsUI()}
 else if(cur&&t.dataset.sp!==undefined){cur.v3=false;const m=MODELS[cur.it.id],c=t.dataset.sp==="base"?0:(cur.color||m.def||1),bt=document.querySelector(`#main .sw[data-c="${c}"]`);if(bt)bt.click();if(c)set3DColor(c);else tintMain(m.def||1);partsUI()}
 else if(cur&&t.dataset.pt!==undefined){cur.pt=+t.dataset.pt;if(cur.pt>=-1)setTimeout(()=>flashPart(cur.pt),60);if(cur.pt===-2){cur.v3=false;cur.pc={};cur.pm={};const b0=document.querySelector("#main .sw[data-c=\"0\"]");if(b0)b0.click();tintMain(MODELS[cur.it.id].def||1);if(cur.it.id==="lampman")set3DShade(2)}partsUI()}
 else if(cur&&t.dataset.pc!==undefined){cur.pc=cur.pc||{};const k=cur.pt;if(k<0)return;cur.pc[k]=+t.dataset.pc;if(cur.it.id==="lampman")set3DShade(cur.pc[k]||2);partsUI();setTimeout(sumUI,0)}
 else if(cur&&t.dataset.s!==undefined){set3DShade(+t.dataset.s);if(!V.on)toastMsg("لون الغطاء يظهر في المعاينة ثلاثية الأبعاد 🧊")}
 else if(cur&&t.dataset.c!==undefined&&V.on&&COLORS[+t.dataset.c][1]){set3DColor(+t.dataset.c)}
 else if(cur&&t.dataset.c!==undefined&&+t.dataset.c>=BASEN&&MODELS[cur.it.id]){cur.color=+t.dataset.c;document.querySelectorAll(".sw").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c===cur.color));$("#cname").textContent=COLORS[cur.color][0];open3D();setTimeout(sumUI,0)}   /* colours added from stock have no photos: show them on the 3D model */
 else if(cur&&t.dataset.c!==undefined){cur.color=+t.dataset.c;document.querySelectorAll(".sw").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c===cur.color));$("#cname").textContent=COLORS[cur.color][0];paint();partsUI();if(cur.color===0&&V.on)base3D()}
 else if(cur&&t.dataset.q){cur.qty=Math.max(1,Math.min(999,cur.qty+ +t.dataset.q));qtyUI()}
 else if(t.id==="menuBtn"){$("#rail").classList.contains("open")?closeDrawer():openDrawer()}
 else if(t.id==="railClose"){closeDrawer()}
 else if(t.id==="v3dOpen"){open3D()}
 else if(t.id==="v3dClose"){close3D()}
 else if(t.dataset.c3!==undefined&&!t.classList.contains("out")){set3DColor(+t.dataset.c3)}
 else if(t.id==="helpBtn"){$("#mbg").hidden=false;$("#mclose").focus()}
 else if(t.id==="mclose"||t.id==="mok"){$("#mbg").hidden=true}
 else if(cur&&t.id==="resetDim"){cur.dim=cur.it.d.slice();syncDims(-1)}
 else if(cur&&t.id==="otherBtn"){cur.other=!cur.other;$("#otherBox").hidden=!cur.other;t.setAttribute("aria-expanded",cur.other);t.querySelector("span").textContent=cur.other?"−":"+";if(cur.other)$("#note").focus()}
 else if(cur&&t.hasAttribute("data-add")){
  if(cur.sizeOn&&!dimsValid()){$("#dmsg").className="dmsg err";$("#dmsg").textContent="عدّل المقاس: كل محور من 1 إلى "+MAXD+" مم.";$("#sizeBox").scrollIntoView({behavior:"smooth",block:"center"});return}
  const sz=cur.sizeOn?cur.dim.map(v=>fmt(v)).join(" × "):"";
  const mcN=cur.mcOpen?cur.mc.map(i=>COLORS[i][0]):[];
  if(cur.mcOpen&&mcN.length<1){toastMsg("اختر لونًا واحدًا على الأقل للألوان المختلفة، أو أغلق الخيار");const mb=$("#mcBox");if(mb)mb.scrollIntoView({behavior:"smooth",block:"center"});return}
  let nt=cur.other?cur.note.trim():"";
  if(mcN.length){const mn=(($("#mcNote")||{}).value||"").trim().slice(0,110);nt=("🎨 طلب خاص — ألوان مختلفة: "+mcN.join("، ")+(mn?" | "+mn:"")+(nt?" | "+nt:"")).slice(0,200)}
  const lt=LT_IDS[cur.it.id]&&PRICE.dletters?(cur.lt||"").replace(/[^A-Z]/g,"").slice(0,3):"",lci=cur.lc||LTC;
  const rn=RN_IDS[cur.it.id]&&(rnName()!=="RUBY"||RNF||RNC)?rnName():"";if(rn)nt=("✍️ الاسم: "+rn+" — الحرف: "+rn[0].toUpperCase()+" — الخط: "+RNFONTS[RNF][2]+(RNC?" — لون الاسم: "+COLORS[RNC][0]:"")+(nt?" | "+nt:"")).slice(0,200);
  if(lt)nt=("✍️ الحروف: "+lt+" — لون الحروف: "+COLORS[lci][0]+(nt?" | "+nt:"")).slice(0,200);
  const line={id:cur.it.id,name:cur.it.name+(cur.it.vl?` (${cur.it.vl})`:""),color:mcN.length?"ألوان متعددة":ctxt(),ci:cur.color,qty:cur.qty,size:sz,note:nt,rm:RC()?1:undefined};const sn=!mcN.length&&PARTCOL.has(cur.it.id)?partSnap():"";if(sn)line.snap=sn;
  const same=cart.some(x=>x.id===line.id&&x.ci===line.ci&&(x.color||"")===(line.color||"")&&(x.size||"")===(line.size||"")&&(x.note||"")===(line.note||"")&&!!x.rm===!!line.rm);
  if(!same&&cart.length>=40){toastMsg("السلة وصلت الحد الأقصى 40 سطرًا، أرسل الطلب بالخاص");return}
  if(EDITLN){const k=cart.indexOf(EDITLN);if(k>=0){const nx=cart[k+1];cart.splice(k,1);let j=k;while(cart[j]&&(cart[j].id==="dletters"&&LT_IDS[EDITLN.id]||(cart[j].id==="dflowers"||cart[j].id==="dflowersa")&&FL_IDS[EDITLN.id])&&EDITLN.id!==cart[j].id)cart.splice(j,1)}EDITLN=null}
  const L=addLine(line);
  if(lt)addLine({id:"dletters",name:"إضافة كتابة حروف: "+lt,color:COLORS[lci][0],ci:lci,qty:line.qty,size:"",note:("✍️ "+lt+" على "+line.name).slice(0,200)});
  if(FL_IDS[cur.it.id]&&cur.fl==="n"&&PRICE.dflowers)addLine({id:"dflowers",name:"إضافة زهور طبيعية",color:"—",ci:0,qty:line.qty,size:"",note:""});
  if(FL_IDS[cur.it.id]&&cur.fl==="a"&&PRICE.dflowersa)addLine({id:"dflowersa",name:"إضافة زهور اصطناعية",color:"—",ci:0,qty:line.qty,size:"",note:""});
  cartUI();
  const a=document.createElement("div");a.className="added";a.textContent=L.qty>line.qty?"أُضيفت لنفس القطعة في طلبك: الكمية الآن "+L.qty+(L.qty>=WQ(L.id,L.rm)?" ✓ سعر الجملة":""):"أُضيفت للطلب ✓";document.body.appendChild(a);setTimeout(()=>a.remove(),L.qty>line.qty?2600:1400)}
});
document.addEventListener("click",e=>{const a=e.target.closest("a.dm,#chat");if(!a||!cart.length)return;
 try{navigator.clipboard.writeText(msg()).catch(()=>{})}catch(_){} });
document.addEventListener("change",e=>{
 if(cur&&e.target.id==="sizeOn"){cur.sizeOn=e.target.checked;$("#sizeBox").hidden=!cur.sizeOn;if(cur.sizeOn&&!cur.dim)cur.dim=cur.it.d?cur.it.d.slice():[null,null,null];syncDims(-1)}
 if(cur&&e.target.dataset&&e.target.dataset.dim!==undefined){const i=+e.target.dataset.dim;let v=parseFloat(e.target.value);if(v>MAXD){v=MAXD}if(isFinite(v)&&v>0){setDim(i,v)}syncDims(-1)}
});
document.getElementById("mbg").addEventListener("click",e=>{if(e.target.id==="mbg")e.target.hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#mbg").hidden=true;["#codbg","#paybg","#sbg","#pbg","#rbg","#cbg","#abg","#ibg"].forEach(s=>{const x=$(s);if(x)x.hidden=true});closeDrawer();close3D()}});
document.addEventListener("input",e=>{
 if(cur&&e.target.dataset&&e.target.dataset.dim!==undefined){const i=+e.target.dataset.dim,v=parseFloat(e.target.value);
  if(isFinite(v)&&v>0&&v<=MAXD){setDim(i,v);syncDims(i)}else{cur.dim[i]=isFinite(v)?v:null;syncDims(i)}}
});
document.addEventListener("input",e=>{if(cur&&e.target.id==="note"){cur.note=e.target.value.slice(0,200);$("#cnt").textContent=cur.note.length}});

/* ---------- weekly vote on the next piece (owner's idea 8, 11-16): the options are the shop's EXISTING categories only (no new category). Signed-in customers only, one vote each (worker POST /vote). ---------- */
let POLL=null,POLLC={},POLLT=0,VOTEPEND=null;
async function loadPoll(force){if(!PAY.api)return;if(!force&&POLLT&&Date.now()-POLLT<60000){paintVote();return}POLLT=Date.now();
 try{const r=await fetch(PAY.api+"/poll",{cache:"no-store"}),j=await r.json();if(j&&j.ok&&j.poll&&Array.isArray(j.poll.opts)){POLL=j.poll;POLLC=j.c||{}}else POLL=null}catch(_){POLL=null}paintVote()}
const votedOpt=()=>{try{return POLL?localStorage.getItem("rax3d_vote_"+POLL.id):null}catch(_){return null}};
function voteHtml(){if(!POLL)return"";const L=LANG==="en",v=votedOpt(),tot=Object.values(POLLC).reduce((a,x)=>a+x,0);
 return `<h2>🗳️ ${esc(POLL.title)}</h2><div class="vote">${POLL.opts.map(o=>{const c=POLLC[o]||0,pct=tot?Math.round(c/tot*100):0;return v?`<div class="vrow${o===v?" me":""}"><span>${esc(tr(o))}${o===v?" ✓":""}</span><i style="--p:${pct}%"></i><b>${pct}%</b></div>`:`<button type="button" class="btn alt" data-vote="${esc(o)}">${esc(tr(o))}</button>`}).join("")}<p class="note">${v?(L?"Thank you for voting. ":"شكرًا لتصويتك. "):(L?"Pick a category and vote. ":"اختر قسمًا وصوّت. ")}${L?"Closes ":"يغلق "}${esc(POLL.end)}</p></div>`}
function paintVote(){const b=$("#voteBox");if(b)b.innerHTML=voteHtml();
 const c=$("#voteChip");if(c){const cat=c.dataset.cat;c.innerHTML=POLL&&POLL.opts.includes(cat)&&!votedOpt()?`<button type="button" class="btn alt" data-vote="${esc(cat)}">${LANG==="en"?"🗳️ Vote for this category":"🗳️ صوّت لهذا القسم"}</button>`:""}}
async function castVote(o){const L=LANG==="en";if(!POLL)return;
 if(!CUST){VOTEPEND=o;toastMsg(L?"Sign in first to vote":"سجّل دخولك أولًا عشان تصوّت");openAcc();return}
 let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){toastMsg(L?"Security check failed, try again":"تعذّر التحقق الأمني، جرّب مرة ثانية");return}}
 try{const r=await fetch(PAY.api+"/vote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:POLL.id,opt:o,phone:normPhone(CUST.p),ts})}),j=await r.json().catch(()=>({}));
  if(j.ok){POLLC=j.c||POLLC;try{localStorage.setItem("rax3d_vote_"+POLL.id,o)}catch(_){}toastMsg(L?"Thanks, your vote is counted 🗳️":"شكرًا، تم احتساب صوتك 🗳️")}
  else if(j.reason==="dup"){try{localStorage.setItem("rax3d_vote_"+POLL.id,"?")}catch(_){}toastMsg(L?"You already voted":"سبق أن صوّتّ في هذا التصويت");loadPoll(true)}
  else toastMsg(L?"Could not vote now, try again":"تعذّر التصويت الآن، جرّب مرة ثانية")}catch(_){toastMsg(L?"Could not vote now, try again":"تعذّر التصويت الآن، جرّب مرة ثانية")}
 paintVote()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vote]");if(b)castVote(b.dataset.vote)});
/* ---------- «احسب سعر ملفك» (owner's idea 1, 11-16): the STL/3MF is read ON THE PHONE (it is never uploaded); volume -> estimated grams and hours -> the owner's own formula (same as tools/price-calc.py). The result is an estimate: final price after slicing. ---------- */
const QT={dens:1.24,fill:.30,bed:250};   /* PLA 1.24 g/cm3; walls + sparse infill are about 30% of the solid volume: an approximation, said on screen */
const qtCalc=(g)=>{const h=.25+.042*g,base=g*.115*1.2+h*1.15+3,single=Math.ceil(base*4.5);return{g,h,shop:Math.ceil((single+1.2)/.968)}};   /* hours: the owner's estimate 0.25 + 0.042 x grams */
function qtMeasure(obj){const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),box=new THREE.Box3();let v=0,tris=0;obj.updateMatrixWorld(true);
 obj.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:p.count;
  for(let i=0;i+2<n;i+=3){A.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(o.matrixWorld);B.fromBufferAttribute(p,ix?ix.getX(i+1):i+1).applyMatrix4(o.matrixWorld);C.fromBufferAttribute(p,ix?ix.getX(i+2):i+2).applyMatrix4(o.matrixWorld);
   v+=(A.x*(B.y*C.z-B.z*C.y)-A.y*(B.x*C.z-B.z*C.x)+A.z*(B.x*C.y-B.y*C.x))/6;box.expandByPoint(A);box.expandByPoint(B);box.expandByPoint(C);tris++}});
 const s=box.getSize(new THREE.Vector3());return{vol:Math.abs(v)/1000,s:[s.x,s.y,s.z],tris}}   /* cm3, mm */
/* 3MF reader for the price tool: slicer 3MFs (Bambu and others) keep their meshes in 3D/Objects/*.model and reference them with components + transforms, which three's loader cannot follow. Walks the build items, applies every transform, returns volume (cm3), size (mm) and triangle count. */
function qt3mf(buf){const files=fflate.unzipSync(new Uint8Array(buf)),dp=new DOMParser(),objs={};let build=[],unit=1;
 const U={micron:.001,millimeter:1,centimeter:10,inch:25.4,foot:304.8,meter:1000};
 const num=s=>(s||"").trim().split(/\s+/).map(Number);
 for(const name of Object.keys(files)){if(!/\.model$/i.test(name))continue;const d=dp.parseFromString(new TextDecoder().decode(files[name]),"application/xml"),root=d.documentElement,main=/3dmodel\.model$/i.test(name);
  if(main){unit=U[root.getAttribute("unit")||"millimeter"]||1;build=[...d.getElementsByTagName("item")].map(i=>({id:i.getAttribute("objectid"),t:num(i.getAttribute("transform"))}))}
  for(const o of d.getElementsByTagName("object")){const id=o.getAttribute("id"),key=(main?"":"/"+name)+"#"+id,mesh=o.getElementsByTagName("mesh")[0],ob={comps:[]};
   if(mesh){const vs=mesh.getElementsByTagName("vertex"),ts=mesh.getElementsByTagName("triangle"),V=new Float64Array(vs.length*3),T=new Uint32Array(ts.length*3);
    for(let i=0;i<vs.length;i++){V[i*3]=+vs[i].getAttribute("x");V[i*3+1]=+vs[i].getAttribute("y");V[i*3+2]=+vs[i].getAttribute("z")}
    for(let i=0;i<ts.length;i++){T[i*3]=+ts[i].getAttribute("v1");T[i*3+1]=+ts[i].getAttribute("v2");T[i*3+2]=+ts[i].getAttribute("v3")}ob.V=V;ob.T=T}
   for(const c of o.getElementsByTagName("component"))ob.comps.push({id:c.getAttribute("objectid"),path:c.getAttribute("p:path")||c.getAttributeNS("http://schemas.microsoft.com/3dmanufacturing/production/2015/06","path")||"",t:num(c.getAttribute("transform"))});
   objs[key]=ob}}
 const mul=(a,b)=>{   /* 3MF affine (row-vector): apply a first, then b; 12 numbers m00 m01 m02 m10 m11 m12 m20 m21 m22 tx ty tz */
  const A=a.length===12?a:[1,0,0,0,1,0,0,0,1,0,0],B=b.length===12?b:[1,0,0,0,1,0,0,0,1,0,0],r=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);
  for(let j=0;j<3;j++)r.push(A[9]*B[j]+A[10]*B[3+j]+A[11]*B[6+j]+B[9+j]);return r};
 let vol=0,tris=0;const mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];
 const walk=(key,t,depth)=>{const ob=objs[key];if(!ob||depth>8)return;
  if(ob.V){const V=ob.V,T=ob.T,P=new Float64Array(V.length);
   for(let i=0;i<V.length;i+=3){const x=V[i],y=V[i+1],z=V[i+2];P[i]=x*t[0]+y*t[3]+z*t[6]+t[9];P[i+1]=x*t[1]+y*t[4]+z*t[7]+t[10];P[i+2]=x*t[2]+y*t[5]+z*t[8]+t[11];
    for(let k=0;k<3;k++){if(P[i+k]<mn[k])mn[k]=P[i+k];if(P[i+k]>mx[k])mx[k]=P[i+k]}}
   for(let i=0;i<T.length;i+=3){const a=T[i]*3,b=T[i+1]*3,c=T[i+2]*3;
    vol+=(P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])-P[a+1]*(P[b]*P[c+2]-P[b+2]*P[c])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c]))/6}tris+=T.length/3}
  for(const c of ob.comps){const k=(c.path?c.path.startsWith("/")?c.path:"/"+c.path:"")+"#"+c.id;walk(objs[k]?k:"#"+c.id,mul(c.t,t),depth+1)}};
 for(const it of build)walk("#"+it.id,it.t.length===12?it.t:[1,0,0,0,1,0,0,0,1,0,0,0],0);
 if(!(tris>0))throw 0;return{vol:Math.abs(vol)*Math.pow(unit,3)/1000,s:[0,1,2].map(k=>(mx[k]-mn[k])*unit),tris}}
function quoteHtml(){const L=LANG==="en";return `<p>${L?"Upload your STL or 3MF and get an instant estimate. Your file is read on your phone only and is never uploaded.":"ارفع ملف STL أو 3MF واعرف السعر التقديري فورًا. الملف يُقرأ داخل جوالك فقط ولا يُرفع لأي مكان."}</p><label class="btn gold qfile" for="qtF">${L?"Choose a file":"اختر الملف"}</label><input type="file" id="qtF" accept=".stl,.3mf" hidden><div id="qt" aria-live="polite"></div>`}
function quoteUI(){const L=LANG==="en",f=$("#qtF"),out=$("#qt");if(!f||!out)return;
 f.onchange=async()=>{const file=f.files[0];if(!file)return;
  if(file.size>60*1048576){out.innerHTML=`<p class="note err">${L?"The file is larger than 60 MB. Send it to us in the chat instead.":"الملف أكبر من 60 ميجا. أرسله لنا في المحادثة بدل ذلك."}</p>`;return}
  out.innerHTML=pldH(L?"Reading your file…":"جاري قراءة ملفك…",1);
  try{await load3D();const buf=await file.arrayBuffer(),is3mf=/\.3mf$/i.test(file.name);let obj;
   let m;if(is3mf)m=qt3mf(buf);else{const g=new THREE.STLLoader().parse(buf);m=qtMeasure(new THREE.Mesh(g,new THREE.MeshBasicMaterial()))}if(!(m.tris>0)||!(m.vol>0))throw 0;
   const q=qtCalc(m.vol*QT.dens*(QT.fill+(1-QT.fill)*Math.exp(-m.vol/10))),bb=m.s[0]*m.s[1]*m.s[2]/1000,warn=[];
   if(Math.max(...m.s)>QT.bed)warn.push(L?"One side is longer than our printer bed (about 250 mm). We can scale or split it: message us.":"أحد الأضلاع أكبر من سرير الطابعة (حوالي 250 مم). نقدر نصغّره أو نقسّمه: راسلنا.");
   if(Math.max(...m.s)<8)warn.push(L?"The model is tiny. Is the file in millimetres?":"المجسم صغير جدًا. تأكد أن وحدة الملف مليمتر.");
   if(m.vol*1000/bb<.02)warn.push(L?"The shape looks hollow or open, so the estimate may be off.":"الشكل يبدو مفتوحًا أو مفرغًا، فقد يختلف التقدير.");
   const h=Math.max(.5,Math.round(q.h*2)/2),g=Math.max(1,Math.round(q.g)),dm=m.s.map(x=>Math.round(x)).join(" × ");
   out.innerHTML=`<div class="qres"><b class="qprice">${q.shop} ${L?"SAR":"ريال"}</b><span>${L?"estimated price for one piece":"السعر التقديري للقطعة"}</span>
    <ul><li>${L?"Size":"المقاس"}: <span dir="ltr">${dm}</span> ${L?"mm":"مم"}</li><li>${L?"Estimated weight":"الوزن التقديري"}: ${g} ${L?"g":"غرام"}</li><li>${L?"Estimated print time":"وقت الطباعة التقديري"}: ${h} ${L?"h":"ساعة"}</li></ul>
    ${warn.map(w=>`<p class="note err">${w}</p>`).join("")}<p class="note">${L?"Early estimate (about plus or minus 25%): the final price is confirmed after we check and slice your file.":"تقدير أولي (تقريبًا ±25%): السعر النهائي يتأكد بعد ما نفحص ملفك ونقطّعه."}</p>
    <p class="note">${L?"This price is approximate. Send your request by message on WhatsApp and attach your file in the chat.":"هذا السعر تقريبي. أرسل طلبك بالخاص على واتساب وأرفق ملفك في المحادثة."}</p>
    <button type="button" class="btn gold" id="qtSend">${L?"Send my request by message":"أرسل طلبي بالخاص"}</button></div>`;
   $("#qtSend").onclick=()=>{const t=L?`Hello RAX3D 👋\n\nI'd like a price for printing my own file:\n\n* File: ${file.name}\n* Size: ${dm} mm\n* Estimated weight: ${g} g\n* Estimated print time: ${h} h\n* Estimated price: ${q.shop} SAR${CUST?`\n* Name: ${CUST.n}\n* Mobile: ${CUST.p}`:""}\n\nI will send the file in the chat.`:`مرحبًا RAX3D 👋\n\nأبي تسعير وطباعة ملفي الخاص:\n\n* الملف: ${file.name}\n* المقاس: ${dm} مم\n* الوزن التقديري: ${g} غرام\n* وقت الطباعة التقديري: ${h} ساعة\n* السعر التقديري: ${q.shop} ريال${CUST?`\n* الاسم: ${CUST.n}\n* الجوال: ${CUST.p}`:""}\n\nبرسل الملف لكم في المحادثة.`;
    LASTCP={t:t,at:Date.now()};try{navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})}catch(_){}$("#pbg").hidden=true;pickChannel(false);$("#cnote").textContent=L?"Your request opens ready in WhatsApp (also copied): attach your file in the chat.":"طلبك ينفتح جاهزًا في واتساب (ونسخناه لك): أرفق ملفك في المحادثة."}}
  catch(e){out.innerHTML=`<p class="note err">${L?"We could not read this file. Make sure it is a valid STL or 3MF.":"ما قدرنا نقرأ الملف. تأكد أنه STL أو 3MF سليم."}</p>`}}}
/* ---------- «حرف باسمك»: live preview of the typed name (letter + script name) and an automatic order note. 2D approximation: the real piece is printed in 3D with the customer's letter and name. ---------- */
const nmShade=(h,k)=>{const n=parseInt(h.slice(1),16),f=c=>Math.max(0,Math.min(255,Math.round(c*(1+k))));return "rgb("+f(n>>16&255)+","+f(n>>8&255)+","+f(n&255)+")"};
const NMFONTS=[["Lily Script One","خط 1"],["Grand Hotel","خط 2"],["Pacifico","خط 3"],["Lobster Two","خط 4"]];let NMF=0,NMH=1,NMFL=1;
function nmFam(){return "'"+NMFONTS[NMF][0]+"',cursive"}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nmf]");if(!b)return;NMF=+b.dataset.nmf;document.querySelectorAll("[data-nmf]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));document.fonts.load("96px '"+NMFONTS[NMF][0]+"'").then(nmDraw)});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nmc]");if(!b)return;const k=b.dataset.nmc,i=+b.dataset.i;if(k==="h")NMH=i;else NMFL=i;if(window.THREE&&V.obj&&V.id==="ltr")applyParts();document.querySelectorAll('[data-nmc="'+k+'"]').forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));nmDraw()});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-nmt]");if(!b)return;const k=+b.dataset.nmt;document.querySelectorAll("[data-nmt]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));["nmPL","nmPH","nmPF"].forEach((id,j)=>{const n=document.getElementById(id);if(n)n.hidden=j!==k})});
function nmSw(k,cur){return `<div class="nmf nmc" role="group">${COLORS.slice(1).map((c,j)=>`<button type="button" class="nsw" data-nmc="${k}" data-i="${j+1}" aria-pressed="${j+1===cur}" aria-label="${c[0]}" title="${c[0]}" style="background:${c[1]}"></button>`).join("")}</div>`}
function nmCard(){const L=LANG==="en",st=(n,t)=>`<div class="nst"><b>${n}</b><span>${t}</span></div>`;return `<div class="nmcard" id="nmBox">${st(1,L?"Type your name (English letters)":"اكتب اسمك بالحروف الإنجليزية")}<input class="fin" id="nmIn" maxlength="6" autocomplete="off" placeholder="${L?"Your name":"مثال: Sarah"}">${st(2,L?"Choose the font":"اختر الخط")}<div class="nfonts" role="group">${NMFONTS.map((f,i)=>`<button type="button" data-nmf="${i}" aria-pressed="${i===NMF}" style="font-family:'${f[0]}',cursive">${L?"Name":"Abeer"}</button>`).join("")}</div>${st(3,L?"Choose the colours":"اختر الألوان")}<div class="nseg" role="group"><button type="button" data-nmt="0" aria-pressed="true"><i id="nmD0"></i>${L?"Letter":"الحرف"}</button><button type="button" data-nmt="1" aria-pressed="false"><i id="nmD1"></i>${L?"Hearts":"القلب"}</button><button type="button" data-nmt="2" aria-pressed="false"><i id="nmD2"></i>${L?"Flower":"الوردة"}</button></div><div id="nmPL"></div><div id="nmPH" hidden>${nmSw("h",NMH)}</div><div id="nmPF" hidden>${nmSw("f",NMFL)}</div><p class="note">${L?"Your name, font and colours show on the 3D piece above (turn it with your finger). The real print uses a similar brush script and details may differ slightly.":"الاسم والخط والألوان تظهر على المجسم أعلاه (لف القطعة بإصبعك). الطباعة الفعلية بحرفك واسمك بخط مشابه وقد تختلف التفاصيل قليلًا."}</p></div>`}
function nmDots(){const c=[(cur&&COLORS[cur.color]&&COLORS[cur.color][1])||"#e8719f",COLORS[NMH][1],COLORS[NMFL][1]];c.forEach((h,i)=>{const d=document.getElementById("nmD"+i);if(d)d.style.background=h});const nm=(($("#nmIn")||{}).value||"").trim()||"Abeer";document.querySelectorAll("[data-nmf]").forEach(b=>b.textContent=nm)}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#nmBox,#mainOpt"))setTimeout(nmDots,30)});
/*LTRLAY-START*/
/* Layout for «حرف باسمك»: puts the name, the hearts and the flower ON the ink of the chosen letter (mm: x 0..W, z 0..H).
   cs = outline contours of the glyph, nm = {w,h} ink box of the name at full size, hs/fl = [w,h] of the hearts and flower at full size.
   It picks the largest name that fits fully inside the letter, then the largest hearts and flower that fit in what is left, and returns {k,n,h,f} (scale + centre). */
function ltrLayout(cs,W,H,nm,hs,fl){
 const CELL=2,nx=Math.ceil(W/CELL),nz=Math.ceil(H/CELL),ink=new Uint8Array(nx*nz);
 for(let j=0;j<nz;j++){const z=(j+.5)*CELL,xs=[];
  cs.forEach(c=>{for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];if((a.y<=z)!==(b.y<=z))xs.push(a.x+(z-a.y)*(b.x-a.x)/(b.y-a.y))}});
  xs.sort((p,q)=>p-q);for(let t=0;t+1<xs.length;t+=2){const i0=Math.max(0,Math.ceil(xs[t]/CELL-.5)),i1=Math.min(nx-1,Math.floor(xs[t+1]/CELL-.5));for(let i=i0;i<=i1;i++)ink[j*nx+i]=1}}
 const sat=m=>{const s=new Int32Array((nx+1)*(nz+1));for(let j=0;j<nz;j++){let r=0;for(let i=0;i<nx;i++){r+=m[j*nx+i];s[(j+1)*(nx+1)+i+1]=s[j*(nx+1)+i+1]+r}}return s};
 const sum=(s,i,j,w,h)=>s[(j+h)*(nx+1)+i+w]-s[j*(nx+1)+i+w]-s[(j+h)*(nx+1)+i]+s[j*(nx+1)+i],SI=sat(ink);
 const find=(w,h,cov,SK)=>{const cw=Math.max(1,Math.round(w/CELL)),ch=Math.max(1,Math.round(h/CELL)),out=[];
  for(let j=0;j+ch<=nz;j++)for(let i=0;i+cw<=nx;i++){if(SK&&sum(SK,i,j,cw,ch))continue;if(sum(SI,i,j,cw,ch)/(cw*ch)>=cov)out.push({x:(i+cw/2)*CELL,z:(j+ch/2)*CELL})}return out};
 const A={n:[W*.5,H*.26],h:[W*.64,H*.88],f:[W*.34,H*.6]},dist=(p,a)=>Math.hypot((p.x-a[0])/W,(p.z-a[1])/H)*100;
 const mark=(T,x,z,w,h,g)=>{const i0=Math.max(0,Math.floor((x-w/2-g)/CELL)),i1=Math.min(nx-1,Math.ceil((x+w/2+g)/CELL)-1),j0=Math.max(0,Math.floor((z-h/2-g)/CELL)),j1=Math.min(nz-1,Math.ceil((z+h/2+g)/CELL)-1);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)T[j*nx+i]=1};
 const deco=(d,anc,T,smin)=>{const SK=sat(T);for(let s=1;s>=smin-1e-9;s-=.05){const g=1.2,c0=find(d[0]*s+2*g,d[1]*s+2*g,.985,SK);if(c0.length){let b=null,bd=1e9;c0.forEach(p=>{const q=dist(p,anc);if(q<bd){bd=q;b=p}});return{s,x:b.x,z:b.z,d:bd}}}return null};
 let best=null;
 for(let k=1;k>=.3;k-=.04){const nw=nm.w*k+4,nh=nm.h*k+4,c0=find(nw,nh,k>=.6?.985:.93,null);if(!c0.length)continue;
  c0.sort((a,b)=>dist(a,A.n)-dist(b,A.n));const picks=[];for(const p of c0){if(picks.every(q=>Math.hypot(q.x-p.x,q.z-p.z)>10))picks.push(p);if(picks.length>=5)break}
  for(const p of picks)for(const ord of [0,1]){const T=new Uint8Array(nx*nz);mark(T,p.x,p.z,nw,nh,2);const pl={};let ok=true,q=0;
   for(const key of(ord?["f","h"]:["h","f"])){const d=key==="h"?hs:fl,r=deco(d,A[key],T,.45);if(!r){ok=false;break}pl[key]=r;mark(T,r.x,r.z,d[0]*r.s,d[1]*r.s,2.5);q+=.5*r.s-.002*r.d}
   if(!ok)continue;const Q=k+q-.002*dist(p,A.n)-(pl.h.z<p.z?.12:0)-(pl.f.z<p.z?.05:0);if(!best||Q>best.Q)best={Q,k,n:{x:p.x,z:p.z},h:pl.h,f:pl.f}}}
 return best}
/*LTRLAY-END*/
function nmCont(D,L){const d=D[L];if(!d)return null;
 const H=177,W=Math.min(Math.max(d.w/1000*H,130),162.6),sx=W/(d.w/1000*H),area=c=>{let s=0;for(let i=0;i<c.length;i++){const p=c[i],q=c[(i+1)%c.length];s+=p.x*q.y-q.x*p.y}return Math.abs(s)/2};
 let cs=d.c.map(c=>c.split(" ").map(p=>{const [x,y]=p.split(",");return new THREE.Vector2(x/1000*H*sx+(162.6-W)/2,y/1000*H)})).sort((a,b)=>area(b)-area(a));
 if(L==="I")cs=[[[21.3,0],[141.3,0],[141.3,20],[121.3,20],[121.3,157],[141.3,157],[141.3,177],[21.3,177],[21.3,157],[41.3,157],[41.3,20],[21.3,20]].map(p=>new THREE.Vector2(p[0],p[1]))];/* slab I with top and bottom bars so the name and decorations sit on a wide stem */
 return cs}
function nmLetter(){ /* the big letter follows the first letter of the name: the model's A slab is swapped for an extruded glyph (models/rubyr_letters.json) */
 if(!window.THREE||!V.obj||V.id!=="ltr"||!$("#nmIn"))return;let mesh=null;V.obj.traverse(o=>{if(!mesh&&o.isMesh&&!(o.name||"").includes("keep"))mesh=o});if(!mesh)return;
 if(!V.nmG0)V.nmG0=mesh.geometry;const L=(($("#nmIn").value||"").match(/[A-Za-z]/)||["A"])[0].toUpperCase();if(L===V.nmL)return;V.nmL=L;
 (RNLET||(RNLET=fetch("models/rubyr_letters.json").then(r=>r.json()))).then(D=>{
  if(V.nmL!==L||!V.obj||V.id!=="ltr")return;const d=D[L];if(!d)return;
  const cs=nmCont(D,L);V.nmCs=cs;V.nmCsL=L;
    const sh=new THREE.Shape(cs[0]);sh.holes=cs.slice(1).map(c=>new THREE.Path(c));
  const eg=new THREE.ExtrudeGeometry(sh,{depth:15,bevelEnabled:false});eg.rotateX(Math.PI/2);eg.translate(0,20.8,0);
  const ep=eg.attributes.position,ei=eg.index,out=[];for(let k=0;k<(ei?ei.count:ep.count);k++){const j=ei?ei.getX(k):k;out.push(ep.getX(j),ep.getY(j),ep.getZ(j))}
  eg.dispose();const ng=new THREE.BufferGeometry();ng.setAttribute("position",new THREE.BufferAttribute(new Float32Array(out),3));ng.computeVertexNormals();
  if(mesh.geometry!==V.nmG0)mesh.geometry.dispose();mesh.geometry=ng;nmPlace();V.act=performance.now()})}
function nmPlace(){ /* move the name plate, the hearts and the flower to where they sit on the current letter */
 if(!window.THREE||!V.obj||V.id!=="ltr"||!V.nmMesh||!V.nmInk||!V.nmCs||V.nmCsL!==V.nmL)return;
 const nk=V.nmInk,key=V.nmL+"|"+nk.w.toFixed(1)+"|"+nk.h.toFixed(1),C=V.nmLayC||(V.nmLayC={});
 const lay=C[key]||(C[key]=ltrLayout(V.nmCs,162.6,177,{w:nk.w,h:nk.h},[43.7,49.8],[38.4,38.7]));if(!lay)return;
 V.nmMesh.scale.set(lay.k,1,lay.k);V.nmMesh.position.set(lay.n.x-lay.k*nk.ox,3.9,lay.n.z+lay.k*nk.oy);
 if(!V.nmDec){V.nmDec={};V.obj.traverse(o=>{if(o.isMesh&&o.name==="keep-hearts")V.nmDec.h=o;if(o.isMesh&&o.name==="keep-flower")V.nmDec.f=o})}
 const put=(m,c,p)=>{if(m){m.scale.set(p.s,1,p.s);m.position.set(p.x-p.s*c[0],0,p.z-p.s*c[1])}};/* c = centre of the part in the model (x,z) */
 put(V.nmDec.h,[79.65,146.2],lay.h);put(V.nmDec.f,[43.9,102.65],lay.f);V.act=performance.now()}
function nmPlane(){   /* the typed name as a flat plate on the 3D piece (replaces the model's fixed name) */
 if(!window.THREE||!V.obj||V.id!=="ltr"||!$("#nmIn"))return;nmLetter();
 const nm=($("#nmIn").value||"").trim().slice(0,6)||"Abeer",c=V.nmCv||(V.nmCv=Object.assign(document.createElement("canvas"),{width:1024,height:456})),g=c.getContext("2d");
 g.clearRect(0,0,c.width,c.height);let fs=330;g.font=fs+"px "+nmFam();let w=g.measureText(nm).width;if(w>c.width*.94){fs=Math.floor(fs*c.width*.94/w);g.font=fs+"px "+nmFam()}
 g.textAlign="center";g.textBaseline="middle";g.fillStyle="#f6f4f0";g.fillText(nm,c.width/2,c.height/2);
 {const m=g.measureText(nm),u=129/c.width,w=(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)*u,h=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)*u;
  V.nmInk=w>1&&h>1?{w,h,ox:(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2*u,oy:(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2*u}:{w:60,h:30,ox:0,oy:0}}
 if(!V.nmMesh){const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;V.nmTex=tx;const geo=new THREE.PlaneGeometry(129,57.4);geo.rotateX(Math.PI/2);
  V.nmMesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx,transparent:true,side:THREE.DoubleSide,depthWrite:false}));V.nmMesh.position.set(80.8,3.9,53.1);V.nmMesh.renderOrder=5;V.obj.add(V.nmMesh);
  V.obj.traverse(o=>{if(o.isMesh&&(o.name||"").includes("keep-name"))o.visible=false})}
 V.nmTex.needsUpdate=true;nmPlace();V.act=performance.now()}
function nmHeart(g,x,y,s){g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.6,y-s*.1,x-s*.7,y-s*1.2,x,y-s*.45);g.bezierCurveTo(x+s*.7,y-s*1.2,x+s*1.6,y-s*.1,x,y+s*.9);g.fill()}
function nmFlower(g,x,y,r){for(let k=0;k<5;k++){const t=k*Math.PI*2/5-Math.PI/2;g.beginPath();g.arc(x+Math.cos(t)*r*.62,y+Math.sin(t)*r*.62,r*.5,0,7);g.fill()}g.save();g.shadowColor="transparent";g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.arc(x,y,r*.22,0,7);g.fill();g.restore()}
let NMOFF=null;
function nmDraw(){if(!$("#nmIn"))return;const cv=$("#nmCv")||NMOFF||(NMOFF=Object.assign(document.createElement("canvas"),{width:640,height:480}));const g=cv.getContext("2d"),W=cv.width,H=cv.height,nm=($("#nmIn").value||"").trim().slice(0,6);
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#ead9bf");bg.addColorStop(1,"#d7c4ab");g.fillStyle=bg;g.fillRect(0,0,W,H);
 const col=(cur&&COLORS[cur.color]&&COLORS[cur.color][1])||"#e8719f",ch=nm?[...nm][0].toUpperCase():"A";
 g.textAlign="center";g.textBaseline="alphabetic";g.font="800 290px 'Readex Pro','IBM Plex Sans Arabic',sans-serif";
 for(let k=22;k>0;k--){g.fillStyle=nmShade(col,-0.38);g.fillText(ch,W/2-70+k*1.1,255+k*1.1)}   /* depth */
 g.fillStyle=col;g.fillText(ch,W/2-70,255);
 g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=8;g.shadowOffsetY=3;g.fillStyle=COLORS[NMH][1];nmHeart(g,W-150,112,34);nmHeart(g,W-90,170,24);g.fillStyle=COLORS[NMFL][1];nmFlower(g,W-205,198,26);
 let fs=96;g.font=fs+"px "+nmFam();
 const txt=nm||(LANG==="en"?"Your name":"اسمك");let w=g.measureText(txt).width;if(w>W*.86){fs=Math.floor(fs*W*.86/w);g.font=fs+"px "+nmFam()}
 g.fillStyle="#fff";g.shadowColor="rgba(0,0,0,.32)";g.shadowBlur=10;g.shadowOffsetY=4;g.fillText(txt,W/2,448);g.shadowColor="transparent";
 nmPlane();nmDots();
 if(cur){const t=nm?(LANG==="en"?"Letter: ":"الحرف: ")+ch+(LANG==="en"?" · Name: ":" — الاسم: ")+nm+(LANG==="en"?" · Font: ":" — الخط: ")+NMFONTS[NMF][0]+(LANG==="en"?" · Heart: ":" — القلب: ")+COLORS[NMH][0]+(LANG==="en"?" · Flower: ":" — الوردة: ")+COLORS[NMFL][0]:"";
  if(!cur.note||cur.note===cur.nmAuto){cur.nmAuto=t;cur.note=t;const n=$("#note");if(n){n.value=t;$("#cnt")&&($("#cnt").textContent=t.length)}if(t&&!cur.other){cur.other=true;const ob=$("#otherBox");if(ob)ob.hidden=false;const bt=$("#otherBtn");if(bt){bt.setAttribute("aria-expanded","true");const s=bt.querySelector("span");if(s)s.textContent="−"}}}}}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="nmIn")nmDraw()});
/* ---------- «اكتب حروفك» on the top disc of the Omni Dripper (drip = design 1, dripl = design 2): 1 to 3 capital letters in a colour the customer picks.
   The surcharge is its OWN cart line (id dletters, PRICE.dletters in index.html) so the payment worker prices it from PRICE like any piece; the letters also go in the piece's note.
   Preview = a flat plate with the letters on the 3D model's top disc (z = the disc top in model coordinates, the disc axis and the 22.8 degree turn of the print file). */
const LT_IDS={drip:{z:27,cap:7.4,lim:16.4},dripl:{z:52,cap:8.3,lim:19}},LTAX=[-0.0795,0],LTROT=0.3977,LTC=8;
function ltSw(){return COLORS.map((c,i)=>i&&!HID.has(i)&&!OUT.has(i)?`<button type="button" class="nsw" data-ltc="${i}" aria-pressed="${i===LTC}" aria-label="${c[0]}" title="${c[0]}" style="background:${c[1]}"></button>`:"").join("")}
function ltCard(){const L=LANG==="en",lp=PRICE.dletters?PRICE.dletters[0]:0;return `<div class="nmcard ltcard" id="ltBox"><div class="nst"><b>✍️</b><span>${L?"Add your letters on top (optional, up to 3)":"اكتب حروفك على القرص العلوي (اختياري، حتى 3 حروف)"}</span>${lp?`<em class="adp">+${lp} ${L?"SAR / piece":"ريال للحبة"}</em>`:""}</div><input class="fin" id="ltIn" maxlength="3" autocomplete="off" autocapitalize="characters" spellcheck="false" dir="ltr" placeholder="${L?"e.g. KOJ":"مثال: KOJ"}"><div class="nst"><b>🎨</b><span>${L?"Letters colour":"لون الحروف"}</span></div><div class="nmf nmc" role="group">${ltSw()}</div><p class="note" id="ltNote">${L?"English capital letters only. Printed engraved and filled in a colour different from the piece.":"الحروف الإنجليزية الكبيرة فقط. تُطبع غائرة ومعبّأة بلون مختلف عن القطعة."}</p></div>`}
function ltPlane(){
 if(!window.THREE||!V.obj||!cur||V.id!==cur.it.id||!LT_IDS[V.id])return;const cfg=LT_IDS[V.id],s=cur.lt||"";
 if(!s){if(V.ltMesh)V.ltMesh.visible=false;V.act=performance.now();return}
 const c=V.ltCv||(V.ltCv=Object.assign(document.createElement("canvas"),{width:1024,height:512})),g=c.getContext("2d"),ppm=c.width/28,n=s.length;
 const cap=cfg.cap*(n===1?1.25:n===2?1.12:1),lim=cfg.lim*(n===1?.55:n===2?.8:1)*ppm;
 g.clearRect(0,0,c.width,c.height);let fs=cap*ppm/0.63;const fam="'Carlito','IBM Plex Sans Arabic',sans-serif";g.font="700 "+fs+"px "+fam;let w=g.measureText(s).width;if(w>lim){fs=fs*lim/w;g.font="700 "+fs+"px "+fam}
 g.textAlign="center";g.textBaseline="alphabetic";const col=COLORS[cur.lc||LTC][1],cy=c.height/2+(0.63*fs)/2;
 g.lineWidth=Math.max(2,ppm*0.12);g.strokeStyle="rgba(0,0,0,.35)";g.strokeText(s,c.width/2,cy);g.fillStyle=col;g.fillText(s,c.width/2,cy);
 if(!V.ltMesh){const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=4;V.ltTex=tx;const geo=new THREE.PlaneGeometry(28,14);
  V.ltMesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx,transparent:true,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));V.ltMesh.renderOrder=6;V.ltMesh.rotation.z=LTROT;V.obj.add(V.ltMesh)}
 V.ltMesh.position.set(LTAX[0],LTAX[1],cfg.z+0.06);V.ltMesh.visible=true;V.ltTex.needsUpdate=true;V.act=performance.now()}
function ltUI(){if(!cur||!LT_IDS[cur.it.id])return;const n=$("#ltCn");if(n)n.textContent=COLORS[cur.lc||LTC][0];
 document.querySelectorAll("[data-ltc]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.ltc===(cur.lc||LTC)?"true":"false"));
 const nt=$("#ltNote");if(nt){const same=cur.lt&&COLORS[cur.color]&&COLORS[cur.color][1]&&COLORS[cur.color][1]===COLORS[cur.lc||LTC][1];nt.classList.toggle("err",!!same);if(same)nt.textContent=LANG==="en"?"Pick a colour different from the piece so the letters show.":"اختر لونًا مختلفًا عن لون القطعة ليظهر الحرف."}
 ltPlane();sumUI()}
document.addEventListener("input",e=>{if(!cur||e.target.id!=="ltIn")return;const v=e.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,3);if(v!==e.target.value)e.target.value=v;cur.lt=v;ltUI()});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ltc]");if(!b||!cur)return;cur.lc=+b.dataset.ltc;ltUI()});
document.addEventListener("click",e=>{if(cur&&LT_IDS[cur.it.id]&&e.target.closest&&e.target.closest("#mainOpt"))setTimeout(ltUI,30)});
/* ---------- «أضف زهورًا» (optional, every vase): natural (dflowers, PRICE.dflowers) or artificial (dflowersa, PRICE.dflowersa) as its OWN cart line so the worker prices it from PRICE; qty follows the piece. cur.fl = "" | "a" | "n". ---------- */
/* name + font on the R vase base (rubyr): the model's fixed RUBY was removed, the typed name is a plate on the front of the base */
const RN_IDS={rubyr:1},RNFONTS=[["Carlito","كلاسيك","Carlito Bold",1],["Lily Script One","خط 1","Lily Script One"],["Pacifico","خط 2","Pacifico"],["Lobster Two","خط 3","Lobster Two"]];let RNF=0,RNV="",RNC=0;   /* RNV empty = the field shows the example and the name is RUBY; RNC = colour index of the name (0 = same as the letter) */
function rnName(){return (RNV||"").replace(/[^A-Za-z ]/g,"").trim().slice(0,5)||"RUBY"}
function rnFont(px,i){const f=RNFONTS[i==null?RNF:i];return f[3]?"italic 700 "+px+"px 'Carlito',sans-serif":px+"px '"+f[0]+"',cursive"}
function rnCard(){const L=LANG==="en",st=(n,t)=>`<div class="nst"><b>${n}</b><span>${t}</span></div>`;return `<div class="nmcard" id="rnBox">${st(1,L?"Type the name on the base (English letters)":"اكتب الاسم على القاعدة (بالحروف الإنجليزية)")}<input class="fin" id="rnIn" maxlength="5" autocomplete="off" spellcheck="false" dir="ltr" value="${RNV}" placeholder="${L?"e.g. RUBY":"مثال RUBY"}">${st(2,L?"Choose the font":"اختر الخط")}<div class="nfonts" role="group">${RNFONTS.map((f,i)=>`<button type="button" data-rnf="${i}" aria-pressed="${i===RNF}" style="font:${rnFont(24,i)};text-transform:${f[3]?"uppercase":"none"}">${RNV.trim()||"Ruby"}</button>`).join("")}</div>${st(3,L?"Name colour (the big letter keeps the colour chosen above)":"لون الاسم (الحرف الكبير بلونه المختار بالأعلى)")}<div class="nmf nmc" role="group"><button type="button" class="nsame" data-rnc="0" aria-pressed="${RNC===0}">${L?"Same as the letter":"مثل لون الحرف"}</button>${COLORS.slice(1).map((c,j)=>c[1]&&!OUT.has(j+1)&&!HID.has(j+1)?`<button type="button" class="nsw" data-rnc="${j+1}" aria-pressed="${j+1===RNC}" aria-label="${c[0]}" title="${c[0]}" style="background:${c[1]}"></button>`:"").join("")}</div><p class="note">${L?"The name is printed raised on the front of the base, up to 5 letters, and the big letter follows the first letter of the name. The preview above is approximate; the real print may differ slightly.":"يُطبع الاسم بارزًا على واجهة القاعدة، حتى 5 حروف، والحرف الكبير يتغير مع أول حرف من الاسم. المعاينة أعلاه تقريبية وقد تختلف الطباعة الفعلية قليلًا."}</p></div>`}
let RNLET=null;
function rnLetter(){ /* the big letter follows the first letter of the name: base from the model, letter extruded from outlines (models/rubyr_letters.json) */
 if(!window.THREE||!V.obj||V.id!=="rubyr")return;let mesh=null;V.obj.traverse(o=>{if(!mesh&&o.isMesh)mesh=o});if(!mesh)return;
 if(!V.rnG0)V.rnG0=mesh.geometry;const L=(rnName().match(/[A-Za-z]/)||["R"])[0].toUpperCase();if(L===V.rnL)return;V.rnL=L;
 if(L==="R"){if(mesh.geometry!==V.rnG0){mesh.geometry.dispose();mesh.geometry=V.rnG0}V.act=performance.now();return}
 (RNLET||(RNLET=fetch("models/rubyr_letters.json").then(r=>r.json()))).then(D=>{
  if(V.rnL!==L||!V.obj||V.id!=="rubyr")return;const d=D[L];if(!d)return;
  const g0=V.rnG0,P=g0.attributes.position,ix=g0.index,out=[],v=new THREE.Vector3(),n=ix?ix.count/3:P.count/3,gi=k=>ix?ix.getX(k):k;
  for(let t=0;t<n;t++){const a=gi(t*3),b=gi(t*3+1),c=gi(t*3+2);if((P.getZ(a)+P.getZ(b)+P.getZ(c))/3>-30)continue;[a,b,c].forEach(k=>out.push(P.getX(k),P.getY(k),P.getZ(k)))}
  const H=120,W=Math.min(d.w/1000*H,117.4),sx=W/(d.w/1000*H),area=c=>{let s=0;for(let i=0;i<c.length;i++){const p=c[i],q=c[(i+1)%c.length];s+=p.x*q.y-q.x*p.y}return Math.abs(s)/2};
  const cs=d.c.map(c=>c.split(" ").map(p=>{const [x,y]=p.split(",");return new THREE.Vector2(x/1000*H*sx-W/2,y/1000*H-37.28)})).sort((a,b)=>area(b)-area(a));
  const sh=new THREE.Shape(cs[0]);sh.holes=cs.slice(1).map(c=>new THREE.Path(c));
  const eg=new THREE.ExtrudeGeometry(sh,{depth:24,bevelEnabled:false});eg.rotateX(Math.PI/2);eg.translate(0,-10.6,0);
  const ep=eg.attributes.position,ei=eg.index;for(let k=0;k<(ei?ei.count:ep.count);k++){const j=ei?ei.getX(k):k;out.push(ep.getX(j),ep.getY(j),ep.getZ(j))}
  eg.dispose();const ng=new THREE.BufferGeometry();ng.setAttribute("position",new THREE.BufferAttribute(new Float32Array(out),3));ng.computeVertexNormals();
  if(mesh.geometry!==V.rnG0)mesh.geometry.dispose();mesh.geometry=ng;V.act=performance.now()})}
function rnPlane(){
 if(!window.THREE||!V.obj||V.id!=="rubyr"||!cur||cur.it.id!=="rubyr")return;rnLetter();
 const nm=rnName(),f=RNFONTS[RNF],t=f[3]?nm.toUpperCase():nm,c=V.rnCv||(V.rnCv=Object.assign(document.createElement("canvas"),{width:1024,height:240})),g=c.getContext("2d");
 g.clearRect(0,0,c.width,c.height);let fs=f[3]?210:190;g.font=rnFont(fs);let w=g.measureText(t).width;const lim=c.width*.95;if(w>lim){fs=Math.floor(fs*lim/w);g.font=rnFont(fs)}
 g.textAlign="center";g.textBaseline="middle";const hex=(RNC&&COLORS[RNC]&&COLORS[RNC][1])||(COLORS[cur.color]&&COLORS[cur.color][1])||"#e86fa0",col=new THREE.Color(hex),lt=col.clone().lerp(new THREE.Color("#ffffff"),.18),dk=col.clone().multiplyScalar(.55);
 g.lineJoin="round";g.lineWidth=10;g.strokeStyle="#"+dk.getHexString();g.strokeText(t,c.width/2+5,c.height/2+9);g.fillStyle="#"+dk.getHexString();g.fillText(t,c.width/2+5,c.height/2+9);g.fillStyle="#"+lt.getHexString();g.fillText(t,c.width/2,c.height/2);
 if(!V.rnMesh){const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=4;V.rnTex=tx;const geo=new THREE.PlaneGeometry(123.6,29);geo.rotateX(Math.PI/2);
  V.rnMesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx,transparent:true,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));V.rnMesh.position.set(0,-34.75,-59.7);V.rnMesh.renderOrder=6;V.obj.add(V.rnMesh)}
 V.rnTex.needsUpdate=true;V.act=performance.now()}
document.addEventListener("input",e=>{if(!e.target||e.target.id!=="rnIn")return;const v=e.target.value.replace(/[^A-Za-z ]/g,"").slice(0,5);if(v!==e.target.value)e.target.value=v;RNV=v;document.querySelectorAll("[data-rnf]").forEach(b=>b.textContent=v.trim()||"Ruby");rnPlane();sumUI()});
document.addEventListener("click",e=>{const nb=e.target.closest&&e.target.closest("[data-rnc]");if(nb){RNC=+nb.dataset.rnc;document.querySelectorAll("[data-rnc]").forEach(x=>x.setAttribute("aria-pressed",x===nb?"true":"false"));rnPlane();sumUI();return}const b=e.target.closest&&e.target.closest("[data-rnf]");if(!b)return;RNF=+b.dataset.rnf;document.querySelectorAll("[data-rnf]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));document.fonts.load(rnFont(48)).then(rnPlane);rnPlane();sumUI()});
const FL_IDS={vase:1,vase2:1,vase3:1,rubyr:1};
function flCard(){const L=LANG==="en",pn=PRICE.dflowers?PRICE.dflowers[0]:0,pa=PRICE.dflowersa?PRICE.dflowersa[0]:0;if(!pn&&!pa)return"";const v=(cur&&cur.fl)||"";
 const o=(k,t,p)=>`<button type="button" role="radio" data-fl="${k}" aria-checked="${v===k}">${t}<small>${p?`+${p} ${L?"SAR":"ريال"}`:(L?"Free":"بدون إضافة")}</small></button>`;
 return `<div class="dbox flcard" id="flBox"><div class="lbl">${L?"Add flowers (optional, choose one)":"أضف زهورًا مع المزهرية (اختياري، اختر واحدة)"}</div><div class="dadd" role="radiogroup">${o("",L?"No flowers":"بدون زهور",0)}${pa?o("a",L?"Artificial flowers":"زهور اصطناعية",pa):""}${pn?o("n",L?"Natural flowers":"زهور طبيعية",pn):""}</div>${cur&&cur.it.id==="rubyr"?`<p class="note">${L?"The photo shows the vase with flowers. Flowers are an optional extra; the vase alone is the listed price.":"الصورة تُظهر المزهرية مع الزهور. الزهور إضافة اختيارية، والمزهرية وحدها بالسعر المعروض."}</p>`:""}</div>`}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-fl]");if(!t||!cur)return;cur.fl=t.dataset.fl;t.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-checked",x===t?"true":"false"));sumUI()});
/* ---------- AR «شوفها في غرفتك»: iPhone = Quick Look (USDZ built on the phone, lib/USDZExporter.js loaded only on tap), Android Chrome = WebXR hit-test.
   The piece is shown in the colour on screen at its REAL size (DIM, mm). The button stays hidden where AR is not supported. ---------- */
const ARIOS=(()=>{try{return/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}catch(_){return false}})();   /* iOS = any iPhone/iPad: relList.supports("ar") is false in Safari proper on some versions, which hid the button */
let ARX=false;try{if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported("immersive-ar").then(v=>{ARX=!!v;paintAR()}).catch(()=>{})}catch(_){}
const arTris=o=>{let n=0;o.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position)n+=x.geometry.attributes.position.count/3});return n};   /* USDZ is plain text per triangle (about 260 bytes each): keep iPhone files under about 30 MB */
function arLink(){const st=$("#v3dStage"),id=cur&&cur.it.id;let a=$("#arLink");   /* iPhone: a REAL link to the prebuilt ar/<id>.usdz (tools/build-usdz.py): Quick Look opens it from a real tap */
 if(!st||!id||!MODELS[id]||!DIM[id]){if(a)a.remove();return}
 if(!a){a=document.createElement("a");a.id="arLink";a.rel="ar";a.className="arbtn go";const im=document.createElement("img");im.alt="";im.src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";a.appendChild(im);a.appendChild(document.createTextNode(LANG==="en"?"📱 See it in your room":"📱 شوفها في غرفتك"));st.appendChild(a);
  }   /* installed home-screen page: the native rel=ar link is left to try (no blocking message) */
 a.href="ar/"+id+".usdz"}
const AR_ON=false;   /* owner 11-20: «الغي هذا الخيار»: the «شوفها في غرفتك» button is switched off (set true to bring it back; code and ar/*.usdz files are kept) */
function paintAR(){const b=$("#arBtn");if(!b)return;if(!AR_ON){b.hidden=true;const l=$("#arLink");if(l)l.remove();return}
 if(ARIOS&&!ARX){b.hidden=true;arLink();return}
 b.hidden=!(cur&&MODELS[cur.it.id]&&DIM[cur.it.id]&&V.obj&&V.id===cur.it.id&&ARX)}
function arScene(){const d=DIM[cur.it.id],real=Math.max(d[0],d[1],d[2])/1000,m=V.obj.clone(true),g=new THREE.Group();g.add(m);g.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(g),z=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());m.position.x-=c.x;m.position.z-=c.z;m.position.y-=b.min.y;g.scale.setScalar(real/Math.max(z.x,z.y,z.z));g.updateMatrixWorld(true);return g}
const loadLib=src=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+src+'"]'))return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.appendChild(s)});
function arWeld(g){const p=g.attributes.position,n=p.count,map=new Map(),pos=[],idx=new Uint32Array(n);   /* merge equal corners: the USDZ text gets about 4x smaller (smooth shading) */
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.round(x*1000)+"|"+Math.round(y*1000)+"|"+Math.round(z*1000);let j=map.get(k);if(j===undefined){j=pos.length/3;map.set(k,j);pos.push(x,y,z)}idx[i]=j}
 const o=new THREE.BufferGeometry();o.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));o.setIndex(new THREE.BufferAttribute(idx,1));o.computeVertexNormals();return o}
async function arIOS(g){await loadLib("lib/USDZExporter.js");const L=LANG==="en";
 /* Quick Look only works in Safari itself: in-app browsers (Instagram, TikTok, Snapchat...) and a page opened from a home-screen icon silently ignore the AR link */
 {const ua=navigator.userAgent,inApp=/Instagram|FBAN|FBAV|TikTok|musical_ly|Snapchat|Line\/|MicroMessenger|Twitter/i.test(ua),sa=!!navigator.standalone;
  if(inApp)toastMsg(L?"AR opens only in Safari: open this page from the Safari app (not from Instagram or a home-screen icon)":"الواقع المعزز يفتح من Safari فقط: افتح الصفحة من تطبيق Safari (ليس من داخل انستقرام أو من أيقونة على الشاشة الرئيسية)")}
 if(arTris(g)>110000)g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.position&&!o.geometry.index)o.geometry=arWeld(o.geometry)});
 const sc=new THREE.Scene();sc.add(g);sc.updateMatrixWorld(true);const buf=await new THREE.USDZExporter().parse(sc);
 /* iPhone only opens Quick Look from a REAL tap on the link (a click fired after seconds of work is ignored), so show the ready link as a button */
 const old=$("#arGo");if(old){URL.revokeObjectURL(old.href);old.remove()}
 const a=document.createElement("a");a.id="arGo";a.rel="ar";a.className="arbtn go";a.href=URL.createObjectURL(new Blob([buf],{type:"model/vnd.usdz+zip"}));a.download="asset.usdz";const im=document.createElement("img");im.alt="";im.src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";a.appendChild(im);a.appendChild(document.createTextNode(L?"✅ Ready: tap to open AR":"✅ جاهز: اضغط لفتح الواقع المعزز"));
 $("#arBtn").insertAdjacentElement("afterend",a);$("#arBtn").hidden=true}
async function arXR(g){const L=LANG==="en",r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.xr.enabled=true;r.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera();sc.add(new THREE.HemisphereLight(0xffffff,0x9a8f80,1.15));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(.5,2,1);sc.add(dl);
 const rt=new THREE.Mesh(new THREE.RingGeometry(.09,.12,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xe2b560}));rt.matrixAutoUpdate=false;rt.visible=false;sc.add(rt);g.visible=false;sc.add(g);
 const ov=document.createElement("div");ov.style.cssText="position:fixed;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:16px;box-sizing:border-box";
 ov.innerHTML=`<p id="arH" style="margin:0;background:rgba(35,28,20,.82);color:#fbf5e6;padding:10px 14px;border-radius:14px;font:14px/1.5 sans-serif;text-align:center;max-width:90%">${L?"Move your phone until the ring sits on the floor, then tap to place the piece":"حرّك الجوال لين تظهر الحلقة على الأرض، ثم اضغط عشان تحط القطعة"}</p><button type="button" id="arX" style="pointer-events:auto;background:#8a611f;color:#fff;border:0;border-radius:14px;padding:12px 22px;font:600 15px sans-serif">${L?"Close":"إغلاق"}</button>`;document.body.appendChild(ov);
 let ss;try{ss=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["dom-overlay"],domOverlay:{root:ov}})}catch(e){ov.remove();r.dispose();throw e}
 r.xr.setReferenceSpaceType("local");await r.xr.setSession(ss);
 const vs=await ss.requestReferenceSpace("viewer"),hs=await ss.requestHitTestSource({space:vs});
 r.setAnimationLoop((t,f)=>{if(f){const h=f.getHitTestResults(hs);if(h.length){rt.matrix.fromArray(h[0].getPose(r.xr.getReferenceSpace()).transform.matrix);rt.visible=true}else rt.visible=false}r.render(sc,cam)});
 ss.addEventListener("select",()=>{if(!rt.visible)return;g.position.setFromMatrixPosition(rt.matrix);g.visible=true;const h=ov.querySelector("#arH");if(h)h.textContent=L?"Walk around it. Tap another spot to move it":"لفّ حولها. اضغط في مكان ثاني عشان تنقلها"});
 const x=ov.querySelector("#arX");x.addEventListener("beforexrselect",e=>e.preventDefault());x.onclick=()=>ss.end();
 ss.addEventListener("end",()=>{r.setAnimationLoop(null);try{hs.cancel()}catch(_){}r.dispose();ov.remove()})}
async function startAR(){const b=$("#arBtn");if(!b||!V.obj||!window.THREE)return;
 /* iPhone: a page installed on the home screen cannot open Quick Look: copy the piece link (with ar=1) so it can be pasted in Safari, where the AR starts by itself */
 if(ARIOS&&navigator.standalone){const u=location.origin+"/?p="+cur.it.id+"&ar=1";try{navigator.clipboard&&navigator.clipboard.writeText(u)}catch(_){}
  toastMsg(LANG==="en"?"AR does not run inside the installed app. Link copied: paste it in the Safari app and AR starts there":"الواقع المعزز لا يعمل داخل البرنامج المحمّل. نسخنا رابط القطعة: الصقه في تطبيق Safari ويبدأ الواقع المعزز هناك");return}const og=$("#arGo");if(og){URL.revokeObjectURL(og.href);og.remove()}b.setAttribute("aria-busy","true");
 try{const g=arScene();if(ARX)await arXR(g);else await arIOS(g)}catch(e){toastMsg(LANG==="en"?"Could not open AR on this phone":"ما قدرنا نفتح الواقع المعزز على جوالك")}finally{b.removeAttribute("aria-busy")}}
/* ---------- customer reviews: the customer rates, the owner approves each one by email (worker: POST /review, GET /reviews) ---------- */
let RVD=null,RVP=null;
function loadRv(){return RVP||(RVP=fetch(PAY.api+"/reviews",{cache:"no-store"}).then(r=>r.json()).then(j=>(RVD=j&&j.ok&&j.d&&typeof j.d==="object"?j.d:{})).catch(()=>(RVD={})))}
const starsH=a=>`<span class="stars" style="--r:${Math.max(0,Math.min(5,+a||0))}" role="img" aria-label="${a} / 5">★★★★★</span>`;
function renderRev(id){
  const box=$("#rev");if(!box||!PAY.api)return;
  box.innerHTML=`<h2>تقييمات العملاء</h2><div id="revSum" class="revsum"></div><div id="revList"></div><button type="button" class="btn alt" id="revOpen">✍️ قيّم هذه القطعة</button>
  <form id="revForm" hidden novalidate><p class="note">${tr("التقييم باسم:")} <b>${CUST?esc(CUST.n):""}</b></p><div class="rstars" role="radiogroup" aria-label="${LANG==="en"?"Rating":"التقييم"}">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="false" data-rs="${n}" aria-label="${LANG==="en"?n+" out of 5":n+" من 5"}">★</button>`).join("")}</div>
  <label class="chk"><input type="checkbox" id="rvH"> إخفاء اسمي <small>(يظهر أول حرف من اسمك فقط)</small></label>
  <label>تعليقك <small>(اختياري)</small><textarea id="rvT" maxlength="300" rows="3"></textarea></label>
  <button type="submit" class="btn gold" id="rvGo">أرسل التقييم</button><p class="note" id="rvMsg" role="status"></p></form>`;
  let rs=0;const f=$("#revForm");
  $("#revOpen").onclick=()=>{if(!CUST){toastMsg(tr("سجّل دخولك أولًا لتضيف تقييمك"));openAcc();return}f.hidden=!f.hidden};
  f.querySelectorAll("[data-rs]").forEach(b=>b.onclick=()=>{rs=+b.dataset.rs;f.querySelectorAll("[data-rs]").forEach(x=>{const on=+x.dataset.rs<=rs;x.classList.toggle("on",on);x.setAttribute("aria-checked",+x.dataset.rs===rs)})});
  f.onsubmit=async e=>{e.preventDefault();const m=$("#rvMsg"),g=$("#rvGo");
    const bad=t=>{m.textContent=t;m.className="note err"};
    if(!CUST)return bad(tr("سجّل دخولك أولًا."));if(!rs)return bad(tr("اختر عدد النجوم."));
    g.disabled=true;m.className="note";m.innerHTML=pldH(tr("جارٍ الإرسال…"),1,id);
    let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){g.disabled=false;return bad(tr("تعذّر التحقق الأمني، جرّب مرة ثانية."))}}
    try{const r=await fetch(PAY.api+"/review",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,s:rs,n:CUST.n,phone:CUST.p,h:$("#rvH").checked,t:$("#rvT").value.trim(),ts})}),j=await r.json().catch(()=>({}));
      if(j.ok){f.innerHTML='<p class="note ok">'+tr("وصلنا تقييمك، شكرًا لك 🤍 يظهر في الصفحة بعد مراجعته.")+'</p>';return}
      g.disabled=false;bad(j.reason==="dup"?tr("سبق أن قيّمت هذه القطعة."):j.reason==="link"?tr("التقييم لا يقبل روابط أو حسابات."):j.reason==="limit"?tr("محاولات كثيرة، جرّب لاحقًا."):tr("تعذّر الإرسال، جرّب مرة ثانية."))}
    catch(_){g.disabled=false;bad(tr("تعذّر الإرسال، تأكد من الاتصال وجرّب مرة ثانية."))}};
  loadRv().then(d=>{const o=d[id],sum=$("#revSum"),top=$("#revTop");if(!sum||!$("#rev"))return;
    if(!o||!o.c){sum.innerHTML='<span class="note">كن أول من يقيّم هذه القطعة.</span>';if(top)top.innerHTML=`<a href="#rev" class="revtop">${starsH(0)} <span>${LANG==="en"?"No reviews yet, be the first":"لا تقييمات بعد، كن أول من يقيّم"}</span></a>`;return}
    sum.innerHTML=LANG==="en"?`${starsH(o.a)} <b>${o.a}</b> out of 5 · ${o.c} reviews`:`${starsH(o.a)} <b>${o.a}</b> من 5 · ${o.c} تقييم`;
    if(top)top.innerHTML=`<a href="#rev" class="revtop">${starsH(o.a)} <span>${o.a} (${o.c})</span></a>`;
    $("#revList").innerHTML=o.l.map(r=>`<article class="rv">${starsH(r.s)}<b>${esc(r.n)}</b>${r.vb?'<span class="vb">✔ عميل موثّق</span>':""}<time>${esc(r.at)}</time>${r.t?`<p>${esc(r.t)}</p>`:""}</article>`).join("");
    try{const e=document.getElementById("ldPage"),j=JSON.parse(e.textContent);if(j&&j["@type"]==="Product"){j.aggregateRating={"@type":"AggregateRating","ratingValue":String(o.a),"reviewCount":String(o.c),"bestRating":"5","worstRating":"1"};e.textContent=JSON.stringify(j)}}catch(_){}
  })}
/* ---------- optional customer sign-in: name + mobile only (no password), kept on the customer's own device and sent with the order.
   Loyalty: 1 point per riyal, tracked by mobile number in the invoicing app and printed on the invoice. ---------- */
let CUST=null;try{CUST=JSON.parse(localStorage.getItem("rax3d_cust")||"null")}catch(_){}
const normPhone=v=>{let d=String(v||"").replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/\D/g,"");if(d.startsWith("00966"))d=d.slice(5);else if(d.startsWith("966"))d=d.slice(3);if(d.length===9&&d[0]==="5")d="0"+d;return d};
function openAcc(){loadPts();$("#cn").value=CUST?CUST.n:"";$("#cp").value=CUST?CUST.p:"";$("#amsg").textContent="";$("#amsg").className="dmsg";$("#aout").hidden=!CUST;{const m=$("#amine");if(m)m.hidden=!CUST}$("#rts").hidden=!CUST;$("#abg").hidden=false;setTimeout(()=>$("#cn").focus(),50)}
function saveAcc(){const n=$("#cn").value.trim().replace(/\s+/g," "),p=normPhone($("#cp").value),m=$("#amsg");
 $("#cn").setAttribute("aria-invalid",!n);$("#cp").setAttribute("aria-invalid",!/^05\d{8}$/.test(p));
 if(!n){m.className="dmsg err";m.textContent="اكتب اسمك.";return}
 if(!/^05\d{8}$/.test(p)){m.className="dmsg err";m.textContent="اكتب رقم جوال سعودي صحيح يبدأ بـ 05 (10 أرقام).";return}
 CUST={n:n.slice(0,40),p};try{localStorage.setItem("rax3d_cust",JSON.stringify(CUST))}catch(_){}
 $("#abg").hidden=true;render(false);loadPts();toastMsg("أهلاً "+CUST.n+"، تم التسجيل ✓");if(TRKPEND){TRKPEND=0;setTimeout(()=>openPol("track"),300)}if(OREVPEND){OREVPEND=0;setTimeout(()=>openPol("orev"),300)}if(VOTEPEND){const o=VOTEPEND;VOTEPEND=null;setTimeout(()=>castVote(o),400)}}
/* ---------- loyalty balance: read-only, published by the invoicing app as hashed mobiles in points.json ---------- */
let PTS=null;
/* loyalty tiers (owner's idea 6): by the customer's total purchases; SAME limits as TIERS in the invoicing app (change both). The worker returns tier and spend from the private data repo. */
const TIERS=[["برونزي","Bronze","🥉",0],["ذهبي","Gold","🥇",1000],["أسطوري","Legendary","👑",3000]];let TIER=null,SPEND=0;
const tierTxt=()=>{if(TIER==null)return"";const L=LANG==="en",t=TIERS[TIER],nx=TIERS[TIER+1];return t[2]+" "+(L?t[1]:t[0])+(nx?" · "+(L?nx[1]+" in "+Math.max(0,nx[3]-SPEND)+" SAR more":"باقي "+Math.max(0,nx[3]-SPEND)+" ريال للمستوى "+nx[0]):" · "+(L?"top tier":"أعلى مستوى"))};
const ptsTxt=()=>PTS==null?"":(LANG==="en"?"⭐ Your balance: "+PTS+" points":"⭐ رصيدك: "+PTS+" نقطة")+(TIER!=null?" · "+tierTxt():"");
/* loyalty card in the account window: tier colours, big balance, progress to the next reward (1000 / 3000 / 5000, same limits as openPtsOffer) and to the next tier */
const LOYR=[[1000,"خصم 10 ريال","SAR 10 off"],[3000,"توصيل مجاني","Free delivery"],[5000,"قطعة مجانية حتى 250 ريال","A free piece up to 250 SAR"]];
function ptsCard(){if(PTS==null)return"";const L=LANG==="en",t=TIER==null?0:TIER,T=TIERS[t],nx=TIERS[t+1],max=LOYR[LOYR.length-1][0],pct=Math.min(100,PTS/max*100);
 const nr=LOYR.find(r=>PTS<r[0]);let msg;
 if(nr)msg=L?`<b>${nr[0]-PTS}</b> points left for: ${nr[2]}`:`باقي <b>${nr[0]-PTS}</b> نقطة على: ${nr[1]}`;
 else msg=L?"🎁 You can redeem a free piece with this order":"🎁 تقدر تستبدل قطعة مجانية مع طلبك";
 const ticks=LOYR.map(r=>`<i class="${PTS>=r[0]?"on":""}" style="inset-inline-start:${r[0]/max*100}%"></i>`).join("");
 const lab=LOYR.map(r=>`<span style="inset-inline-start:${r[0]/max*100}%">${r[0]}</span>`).join("");
 let tier="";if(TIER!=null){const tp=nx?Math.min(100,Math.max(0,(SPEND-T[3])/(nx[3]-T[3])*100)):100;
  tier=`<div class="lt"><span>${nx?(L?`${Math.max(0,nx[3]-SPEND)} SAR to ${nx[1]} ${nx[2]}`:`باقي ${Math.max(0,nx[3]-SPEND)} ريال للمستوى ${nx[0]} ${nx[2]}`):(L?"Top tier reached ✨":"وصلت لأعلى مستوى ✨")}</span><span class="lb"><u style="width:${tp}%"></u></span></div>`}
 return`<div class="lc-h"><span class="lc-t">${TIER!=null?T[2]+" "+(L?T[1]:T[0]):"⭐"}</span><span class="lc-l">${L?"Loyalty balance":"رصيد الولاء"}</span></div><div class="lc-n"><b>${PTS}</b><span>${L?"points":"نقطة"}</span></div><div class="lc-bar"><span class="lb"><u style="width:${pct}%"></u>${ticks}</span><span class="lc-k">${lab}</span></div><div class="lc-m">${msg}</div>${tier}`}
function paintPts(){const cd=ptsCard();document.querySelectorAll("[data-ptscard]").forEach(e=>{e.innerHTML=cd;e.dataset.t=TIER==null?0:TIER;e.hidden=!cd});const t=ptsTxt();document.querySelectorAll("[data-pts]").forEach(e=>{e.textContent=t;e.hidden=!t});document.querySelectorAll("[data-ptsn]").forEach(e=>{e.textContent=PTS==null?"":" · ⭐ "+PTS})}
/* key = PBKDF2-SHA256(normalised mobile, fixed app-wide salt, 300k iterations, 32-byte hex). MUST match ptsKey() in the invoicing app (/index.html). */
const PTS_SALT="RAX3D|loyalty-points|v2|7f3c9a1e",PTS_ITER=300000;
async function ptsKey(ph){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(normPhone(ph)),"PBKDF2",false,["deriveBits"]);
 const b=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(PTS_SALT),iterations:PTS_ITER},k,256);
 return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,"0")).join("")}
async function loadPts(){PTS=null;TIER=null;SPEND=0;if(!CUST){paintPts();return}
 /* 1) the balance comes from the payment worker, which reads it from the private data repo (nothing public lists balances) */
 try{await CFGP}catch(_){}
 let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){return}}   /* no proof, no look-up */
 try{const r=await fetch(PAY.api+"/points",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone:normPhone(CUST.p),ts})});
  const j=await r.json();if(j&&j.ok&&j.src==="private"){PTS=Math.max(0,+j.pts||0);if(Number.isInteger(j.tier)){TIER=Math.min(TIERS.length-1,Math.max(0,j.tier));SPEND=Math.max(0,+j.sp||0)}paintPts();return}}catch(_){}
 /* worker unreachable or no private balance yet: show nothing (the public hashed file was removed) */
 paintPts()}
function logoutAcc(){CUST=null;PTS=null;try{localStorage.removeItem("rax3d_cust")}catch(_){}$("#abg").hidden=true;render(false)}
/* ---------- favourites (registered customers only, kept on the device under the customer's mobile) + share / copy link ---------- */
const favKey=()=>CUST?"rax3d_fav_"+CUST.p:null;
function favs(){try{const k=favKey();return k?(JSON.parse(localStorage.getItem(k)||"[]")||[]).filter(id=>ITEMS.some(i=>i.id===id)):[]}catch(_){return[]}}
const isFav=id=>favs().includes(id);
function toggleFav(id){if(!CUST){toastMsg("سجّل الدخول عشان تحفظ مفضلتك");openAcc();return}
 let f=favs();const had=f.includes(id);f=had?f.filter(x=>x!==id):[...f,id];try{localStorage.setItem(favKey(),JSON.stringify(f))}catch(_){}
 toastMsg(had?"انحذفت من المفضلة":"انضافت للمفضلة ♥");render(false)}
function favView(){const l=favs().map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);cur=null;$("#ttl").textContent="مفضلتي";
 $("#main").innerHTML=`<h2>مفضلتي</h2>`+(l.length?`<div class="grid">${l.map(card).join("")}</div>`:`<p class="note">ما أضفت شي للمفضلة للحين. اضغط ♡ على أي قطعة تعجبك.</p>`)}
const SITE_URL="https://rax3d.com/";const itemUrl=id=>SITE_URL+"?p="+encodeURIComponent(id);const hasStatic=id=>{const i=ITEMS.find(x=>x.id===id);return !!i&&!i.hid};const catUrl=c=>SITE_URL+(FORCEEN?"en-cat-":"c-")+CATP[c].s+".html";const pageUrl=id=>FORCEEN?SITE_URL+(id?"en-"+encodeURIComponent(id)+".html":"en.html"):(id?(hasStatic(id)?SITE_URL+"p-"+encodeURIComponent(id)+".html":itemUrl(id)):SITE_URL);
async function copyText2(s){try{await navigator.clipboard.writeText(s);return true}catch(_){try{const a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(_){return false}}}
async function copyLink(id){toastMsg(await copyText2(itemUrl(id))?"تم نسخ الرابط ✓":"تعذّر النسخ")}
async function shareItem(id){const it=ITEMS.find(i=>i.id===id);if(!it)return;const data={title:it.name+" | RAX3D",text:it.name+"، من RAX3D",url:itemUrl(id)};
 if(navigator.share){try{await navigator.share(data);return}catch(e){if(e&&e.name==="AbortError")return}}
 copyLink(id)}
function toastMsg(s){const a=document.createElement("div");a.className="added";a.textContent=s;document.body.appendChild(a);setTimeout(()=>a.remove(),1800)}
document.addEventListener("click",e=>{const f=e.target.closest("[data-fav]");if(!f)return;e.stopImmediatePropagation();e.preventDefault();toggleFav(f.dataset.fav)},true);
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
 if(t.dataset.share)shareItem(t.dataset.share);else if(t.dataset.copylink)copyLink(t.dataset.copylink);else if(t.hasAttribute("data-favs")){closeDrawer();const v=hist[hi];if(v.v!=="fav")go({v:"fav"})}
 else if(t.hasAttribute("data-acc")){closeDrawer();openAcc()}else if(t.id==="aclose")$("#abg").hidden=true;else if(t.id==="asave")saveAcc();else if(t.id==="aout")logoutAcc()});
document.getElementById("abg").addEventListener("click",e=>{if(e.target.id==="abg")e.target.hidden=true});
document.getElementById("abg").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("fin"))saveAcc()});
/* consent to terms before ANY order (pay, cash on delivery, or DM): unticked by default, remembered only while the page is open */
let AGR=false;
const agrBox=()=>`<label class="chk agr"><input type="checkbox" id="agr"${AGR?" checked":""}> <span>أوافق على <button type="button" class="linkbtn" data-pol="terms">الشروط والأحكام</button> و<button type="button" class="linkbtn" data-pol="priv">سياسة الخصوصية</button> و<button type="button" class="linkbtn" data-pol="ret">الاستبدال والاسترجاع</button></span></label>`;
document.addEventListener("change",e=>{if(e.target&&e.target.id==="agr")AGR=e.target.checked});
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#payBtn,#codBtn,#sendBtn");if(!t||AGR)return;e.stopImmediatePropagation();e.preventDefault();const c=document.getElementById("agr");toastMsg(LANG==="en"?"Please accept the terms first":"وافق على الشروط والأحكام أولاً");if(c){c.scrollIntoView({block:"center",behavior:"smooth"});c.focus()}},true);
/* data rights: the request is sent as a ready message in the DM chooser (copy + open chat) */
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-rights]");if(!t)return;const k=t.dataset.rights,n=CUST?CUST.n:"",p=CUST?CUST.p:"";copyText(k==="del"?`مرحباً RAX3D\nأطلب حذف بياناتي وسجلي من المتجر.\nالاسم: ${n}\nالجوال: ${p}`:`مرحباً RAX3D\nأطلب نسخة من بياناتي المحفوظة لديكم.\nالاسم: ${n}\nالجوال: ${p}`);$("#abg").hidden=true;$("#sbg").hidden=false});
/* ---------- trust pages: returns, privacy, order tracking, contact ---------- */
const POL={
 room:["ضعها في صورة غرفتك",""],
 mine:["قطعتي",""],
 ret:["سياسة الاستبدال والاسترجاع",`<p>كل قطعة نطبعها لك عند الطلب، باللون والمقاس اللي تختاره.</p><ul>
  <li>إذا وصلتك القطعة مكسورة، أو فيها عيب طباعة، أو تختلف عن طلبك في اللون أو المقاس، راسلنا خلال <b>3 أيام</b> من الاستلام مع صورة، ونعيد طباعتها أو نستبدلها مجاناً.</li>
  <li>لأن القطع تنصنع لك خصيصاً، ما نقبل الإرجاع بسبب تغيير الرأي بعد بدء الطباعة.</li>
  <li>تقدر تلغي طلبك مجاناً قبل ما نبدأ الطباعة.</li>
  <li>القطع المخصصة (اسم أو عبارة أو مقاس معدّل) تُستبدل فقط إذا فيها عيب.</li>
  <li>إذا ألغيت قبل الطباعة أو تعذّر علينا تنفيذ الطلب، يُرد مبلغ الدفع الإلكتروني لنفس وسيلة الدفع خلال 14 يوم عمل كحد أقصى (قد تضيف جهة البطاقة مدتها). وفي الاستبدال لعيب نتحمل نحن الشحن.</li>
  <li>الفرق البسيط في درجة اللون أو ظهور خطوط الطبقات طبيعي في الطباعة ثلاثية الأبعاد، وما يُعتبر عيب.</li></ul>`],
 priv:["سياسة الخصوصية",`<p class="muted">آخر تحديث: 19 نوفمبر 2026</p><ul>
  <li><b>من نحن:</b> RAX3D، نشاط بوثيقة العمل الحر <span dir="ltr">FL-255870895</span>، السعودية. للتواصل: <span dir="ltr">rax3d.sa@hotmail.com</span>.</li>
  <li><b>وش نجمع وليش:</b> الاسم ورقم الجوال لتجهيز طلبك وفاتورتك ونقاط الولاء ومتابعة الطلب. المدينة والعنوان فقط إذا اخترت التوصيل. التقييم (النجوم والتعليق) لعرضه بعد اعتمادنا له. تسجيل الدخول اختياري.</li>
  <li><b>بيانات الدفع:</b> رقم بطاقتك ما نشوفه ولا نحفظه، تعالجه بوابة الدفع ميسر مباشرة.</li>
  <li><b>إشعارات الطلب (اختيارية):</b> لو فعّلتها من صفحة متابعة الطلب نحفظ رقم جوالك مع عنوان إشعارات جهازك فقط لنرسل لك مرحلة طلبك. نص الإشعار ثابت ولا فيه بياناتك، وتقدر توقفها من إعدادات جوالك في أي وقت.</li>
  <li><b>إحصاءات الزيارات:</b> نستخدم أداة إحصاء بلا ملفات تعريف ولا تتبّع لك بين المواقع، لنعرف عدد الزيارات والصفحات الأكثر مشاهدة فقط.</li>
  <li><b>أين تنحفظ:</b> على جهازك ولدى مزوّدي خدمات الدفع والتخزين الذين نتعامل معهم، وقد تكون خوادمهم خارج المملكة.</li>
  <li><b>كم نحفظها:</b> الطلبات والفواتير 5 سنوات لأغراض محاسبية ونظامية. الحساب والنقاط والتقييمات إلى أن تطلب حذفها (وكل نقطة تنتهي بعد 12 شهراً). سجلات الحماية من التكرار تُحذف خلال 24 ساعة.</li>
  <li><b>مع من نشاركها:</b> لا نبيعها ولا نشاركها مع أي جهة إعلانية. فقط مزوّدو الخدمة اللازمون لتنفيذ طلبك (مثل بوابة الدفع والبريد)، أو الجهات الرسمية إذا ألزمنا النظام.</li>
  <li><b>التتبع والإعلانات:</b> لا إعلانات ولا بكسلات ولا أدوات تتبع، عدا أداة الإحصاء المذكورة أعلاه (بلا ملفات تعريف). وخطوط الموقع تُحمَّل من الموقع نفسه.</li>
  <li><b>الرسائل التسويقية:</b> ما نرسل رسائل تسويقية. وإن وُجدت يوماً فبموافقتك الصريحة والاختيارية، مع طريقة إيقاف في كل رسالة.</li>
  <li><b>حقوقك:</b> تطلب نسخة من بياناتك أو تصحيحها أو حذفها من «حسابي» (أزرار الطلب)، ونرد خلال 30 يوماً. بعض سجلات الطلبات والفواتير نحتفظ بها المدة النظامية أعلاه.</li>
  <li><b>الأطفال:</b> الموقع موجّه لمن عمره 18 سنة فأكثر. ما نجمع عمداً بيانات من هم دون 18، وإذا كنت ولي أمر ولاحظت ذلك راسلنا ونحذفها.</li>
  <li><b>التسريب:</b> إذا حصل تسريب لبيانات شخصية يضرّ بك، نبلّغ الجهة المختصة خلال 72 ساعة من علمنا ونخبرك مباشرة.</li></ul>`],
 terms:["الشروط والأحكام",`<p class="muted">آخر تحديث: 19 نوفمبر 2026</p><ul>
  <li><b>الخدمة:</b> RAX3D تطبع لك قطعاً ثلاثية الأبعاد عند الطلب، باللون والمقاس اللي تختاره من المتجر.</li>
  <li><b>الطلب:</b> الطلب يتأكد باتفاقنا معك على السعر والتجهيز. الأسعار بالريال السعودي كما هي معروضة. مدة التجهيز العادية 3 إلى 7 أيام، وطلبات الجملة والتوزيعات حسب الطلب والعدد.</li>
  <li><b>الدفع:</b> أونلاين بمدى والبطاقات وApple Pay عبر ميسر، أو عند الاستلام، أو بالاتفاق معنا بالخاص. طلبات الجملة بعربون 25%.</li>
  <li><b>الإلغاء والاسترجاع:</b> حسب صفحة «الاستبدال والاسترجاع»، وهي جزء من هذه الشروط.</li>
  <li><b>الحساب:</b> التسجيل اختياري بالاسم والجوال، وأنت مسؤول عن صحة بياناتك. للنقاط شروطها (تنتهي بعد 12 شهراً ولا تُستبدل بمبالغ مالية).</li>
  <li><b>الصور:</b> صور الألوان والمعاينة ثلاثية الأبعاد وصور التوزيعات مولّدة بالحاسوب لتوضيح الشكل واللون، والقطعة المطبوعة قد تختلف عنها قليلاً في درجة اللون.</li>
  <li><b>القطع المخصصة:</b> أنت مسؤول عن صحة الاسم أو العبارة أو الشعار أو الصورة أو الملف الذي ترسله، وتقرّ أن لك الحق في استخدامه وطباعته. لنا حق رفض أي طلب أو إيقافه دون تعويض، ولا نطبع محتوى مخالفاً للأنظمة. وإن نشأ نزاع بسبب محتوى قدّمته أنت فالمسؤولية عليك.</li>
  <li><b>حدود المسؤولية:</b> لا تتجاوز مسؤوليتنا قيمة الطلب المعني. القطعة للاستخدام العادي، وليست لعب أطفال دون 3 سنوات أو لتلامس الطعام ما لم نذكر ذلك صراحة.</li>
  <li><b>العمر:</b> الخدمة لمن عمره 18 سنة فأكثر، ومن هو دون ذلك يطلب بموافقة وليّ أمره.</li>
  <li><b>الخصوصية:</b> تفاصيل التعامل مع بياناتك في «سياسة الخصوصية».</li>
  <li><b>النظام المطبّق:</b> أنظمة المملكة العربية السعودية، والجهات القضائية المختصة فيها.</li></ul>`],
 quote:["احسب سعر ملفك",""],
 req:["جهّز طلبك",""],
 orev:["قيّم طلبك",""],
 track:["متابعة الطلب",`<p>لما نعتمد طلبك ونصدر الفاتورة، يكون لطلبك <b>رقم طلب</b> مثل <span dir="ltr">ORD-125</span> مكتوب في الفاتورة.</p><ul>
  <li>أرسل رقم الطلب لنا بالخاص في أي وقت، ونرد عليك بحالة طلبك.</li>
  <li>مراحل الطلب: تم اعتماد الطلب ← قيد الطباعة ← التجميع والفحص ← جاهز للتسليم ← تم التسليم.</li><li>إذا سجّلت دخولك فوق، تظهر لك طلباتك ومرحلة كل طلب هنا مباشرة.</li>
  <li>مع التسليم توصلك فاتورة فيها رصيد نقاط الولاء حقك.</li></ul>`],
 contact:["تواصل معنا",`<ul>
  <li>واتساب (الأسرع): <a href="https://wa.me/966555681402" target="_blank" rel="noopener" dir="ltr">+966 55 568 1402</a></li>
  <li>انستقرام: <a href="https://www.instagram.com/rax3d.sa/" target="_blank" rel="noopener" dir="ltr">@rax3d.sa</a></li>
  <li>تيك توك: <a href="https://www.tiktok.com/@rax3d.sa" target="_blank" rel="noopener" dir="ltr">@rax3d.sa</a></li>
  <li>سناب شات: <a href="https://www.snapchat.com/add/rax3d.sa" target="_blank" rel="noopener" dir="ltr">@rax3d.sa</a></li>
  <li>الإيميل: <a href="mailto:rax3d.sa@hotmail.com" dir="ltr">rax3d.sa@hotmail.com</a></li>
  <li>الموقع: المملكة العربية السعودية</li>
  <li>وثيقة العمل الحر: <span dir="ltr">FL-255870895</span></li></ul>
  <p class="muted">التسليم نتفق عليه معك قبل الطباعة.</p>`],
 faq:["الأسئلة الشائعة",`<details open><summary><b>كيف أطلب؟</b></summary><p>اختر القطعة واللون والمقاس والعدد وأضفها لطلبك، ثم ادفع أونلاين، أو اطلب بالدفع عند الاستلام، أو أرسل الطلب بالخاص على واتساب (الرسالة تنتسخ تلقائياً). نتواصل معك بتأكيد الطلب وموعد التجهيز.</p></details>
<details><summary><b>كم مدة التجهيز؟</b></summary><p>الطلب العادي يجهز خلال 3 إلى 7 أيام من تأكيد الطلب. طلبات الجملة مدتها حسب الطلب والعدد، ونتواصل معك بالخاص لتحديدها. بعدها نتفق معك على التسليم.</p></details>
<details><summary><b>هل يوجد توصيل؟</b></summary><p>الدفع أونلاين يشمل التوصيل برسوم 25 ريال. والدفع عند الاستلام استلام مباشر بدون رسوم. وإن أردت التوصيل مع الطلب بالخاص فاختر «أبغى توصيل» قبل «أرسل الطلب بالخاص»، ونتفق معك على الموقع والموعد.</p></details>
<details><summary><b>ما طرق الدفع؟</b></summary><p>مدى والبطاقات وApple Pay أونلاين، أو الدفع عند الاستلام كاش أو شبكة. وتقدر ترسل طلبك بالخاص ونتفق على الدفع معك.</p></details>
<details><summary><b>هل أقدر أختار لون القطعة؟</b></summary><p>أكيد. كل قطعة نطبعها لك عند الطلب باللون اللي تختاره من ألوان المتجر.</p></details>
<details><summary><b>هل أقدر أغيّر المقاس؟</b></summary><p>نعم، تقدر تعدّل مقاس القطعة حتى 255 مم من صفحتها.</p></details>
<details><summary><b>أقدر أشوف القطعة قبل الطلب؟</b></summary><p>للقطع اللي لها معاينة ثلاثية الأبعاد، لفّ القطعة بإصبعك وشوفها من كل جهة وغيّر اللون قبل ما تطلب.</p></details>
<details><summary><b>متى يتفعّل سعر الجملة؟</b></summary><p>يتفعّل تلقائياً إذا وصل طلبك إلى 12 حبة من نفس القطعة إذا وزنها أقل من 100 غرام، أو 6 حبات إذا وزنها 100 غرام أو أكثر. طلبات الجملة تتم بالخاص: عربون 25% من قيمة الطلب، ومدة التجهيز حسب الطلب والعدد.</p></details>
<details><summary><b>أقدر ألغي الطلب؟</b></summary><p>نعم، مجاناً قبل ما نبدأ الطباعة.</p></details>
<details><summary><b>${WAR[0]}</b></summary><p>${WAR[1]}</p></details>
<details><summary><b>وصلتني القطعة مكسورة أو فيها عيب، وش أسوي؟</b></summary><p>راسلنا خلال 3 أيام من الاستلام مع صورة، ونعيد طباعتها أو نستبدلها مجاناً. التفاصيل في «الاستبدال والاسترجاع».</p></details>
<details><summary><b>هل خطوط الطبقات عيب؟</b></summary><p>لا، ظهور خطوط الطبقات أو فرق بسيط في درجة اللون أمر طبيعي في الطباعة ثلاثية الأبعاد.</p></details>
<details><summary><b>كيف أتابع طلبي؟</b></summary><p>بعد اعتماد الطلب وإصدار الفاتورة يكون لطلبك رقم مثل <span dir="ltr">ORD-125</span>. أرسله لنا بالخاص ونرد عليك بحالة الطلب.</p></details>
<details><summary><b>كيف تشتغل نقاط الولاء؟</b></summary><p>تكسب نقطة على كل ريال. كل 1000 نقطة = خصم 10 ريال، و3000 نقطة = توصيل مجاني، و5000 نقطة = قطعة مجانية بقيمة حتى 250 ريال. تنتهي كل نقطة بعد 12 شهراً من تاريخ كسبها، ولا تُستبدل بمبالغ مالية.</p></details>
<details><summary><b>وش بياناتي اللي تحتاجونها؟</b></summary><p>اسمك ورقم جوالك فقط، والتسجيل اختياري.</p></details>
<p class="muted">التسليم نتفق عليه معك قبل الطباعة. عندك سؤال ثاني؟ راسلنا من «تواصل معنا».</p>`],
};
const POL_EN={
 room:["Place it in your room",""],
 mine:["My pieces",""],
 ret:["Returns & exchanges",`<p>Every piece is printed to order, in the colour and size you choose.</p><ul><li>If your piece arrives broken, with a print defect, or different from your order (colour or size), message us within <b>3 days</b> of delivery with a photo and we'll reprint or replace it free.</li><li>Because pieces are made for you, we can't accept returns for a change of mind once printing has started.</li><li>You can cancel free of charge before printing starts.</li><li>Custom pieces (names, text or a changed size) are replaced only if defective.</li><li>If you cancel before printing or we cannot fulfil the order, an online payment is refunded to the same payment method within 14 working days at most (your card issuer may add time). For a defect replacement we cover shipping.</li><li>Slight colour variation or visible layer lines are normal in 3D printing and aren't defects.</li></ul>`],
 priv:["Privacy policy",`<p class="muted">Last updated: 19 November 2026</p><ul>
  <li><b>Who we are:</b> RAX3D, a freelance-licensed business (<span dir="ltr">FL-255870895</span>), Saudi Arabia. Contact: <span dir="ltr">rax3d.sa@hotmail.com</span>.</li>
  <li><b>What we collect and why:</b> your name and mobile number to prepare your order, invoice, loyalty points and order tracking. City and address only if you choose delivery. Your review (stars and comment) to show it once we approve it. Signing in is optional.</li>
  <li><b>Payment data:</b> we never see or store your card number; the payment gateway Moyasar processes it directly.</li>
  <li><b>Order notifications (optional):</b> if you turn them on from the order tracking page we keep your mobile number with your device's notification address, only to send you your order stage. The text is fixed and holds none of your details, and you can stop them any time from your phone settings.</li>
  <li><b>Visit statistics:</b> we use a cookie-free analytics tool that does not track you across sites, only to count visits and the most viewed pages.</li>
  <li><b>Where it is kept:</b> on your device and with the payment and storage providers we use, whose servers may be outside the Kingdom.</li>
  <li><b>How long:</b> orders and invoices 5 years (accounting and legal needs). Account, points and reviews until you ask us to delete them (each point expires after 12 months). Anti-abuse logs are deleted within 24 hours.</li>
  <li><b>Who we share with:</b> we never sell it and never share it with advertisers. Only the service providers needed to fulfil your order (such as the payment gateway and email), or official bodies if the law requires.</li>
  <li><b>Tracking and ads:</b> no ads, no pixels and no tracking tools, apart from the cookie-free statistics tool mentioned above. The site fonts load from the site itself.</li>
  <li><b>Marketing messages:</b> we send none. If we ever do, it will be with your explicit, optional consent and a way to stop in every message.</li>
  <li><b>Your rights:</b> request a copy of your data, a correction or deletion from “My account” (request buttons); we reply within 30 days. Some order and invoice records are kept for the legal period above.</li>
  <li><b>Children:</b> the site is for people aged 18 or over. We do not knowingly collect data from under 18s; if you are a guardian and notice it, message us and we delete it.</li>
  <li><b>Breaches:</b> if a breach of personal data could harm you, we notify the competent authority within 72 hours of learning of it and tell you directly.</li></ul>`],
 terms:["Terms & conditions",`<p class="muted">Last updated: 19 November 2026</p><ul>
  <li><b>Service:</b> RAX3D prints 3D pieces to order, in the colour and size you pick in the store.</li>
  <li><b>Orders:</b> an order is confirmed once we agree the price and preparation with you. Prices are in Saudi riyals as shown. Regular preparation takes 3 to 7 days; wholesale and giveaway orders depend on the order and quantity.</li>
  <li><b>Payment:</b> online by mada, cards and Apple Pay through Moyasar, on delivery, or as agreed with us by message. Wholesale orders carry a 25% deposit.</li>
  <li><b>Cancellation and returns:</b> as set out in “Returns &amp; exchanges”, which is part of these terms.</li>
  <li><b>Account:</b> signing in is optional with name and mobile, and you are responsible for the accuracy of your details. Points have their own rules (they expire after 12 months and cannot be exchanged for cash).</li>
  <li><b>Images:</b> colour images, the 3D preview and giveaway images are computer-generated to show shape and colour; the printed piece may differ slightly in shade.</li>
  <li><b>Custom pieces:</b> you are responsible for any name, text, logo, image or file you send, and you confirm you have the right to use and print it. We may refuse or stop any order without compensation, and we do not print content that breaks the law. If a dispute arises from content you provided, the responsibility is yours.</li>
  <li><b>Liability:</b> our liability does not exceed the value of the order concerned. Pieces are for ordinary use, not toys for children under 3 and not for food contact unless we say so explicitly.</li>
  <li><b>Age:</b> the service is for people aged 18 or over; anyone younger orders with a guardian's consent.</li>
  <li><b>Privacy:</b> see the “Privacy policy” for how your data is handled.</li>
  <li><b>Governing law:</b> the laws of the Kingdom of Saudi Arabia and its competent courts.</li></ul>`],
 quote:["Price your file",""],
 req:["Prepare your request",""],
 orev:["Rate your order",""],
 track:["Track your order",`<p>Once we confirm your order and issue the invoice, your order gets an <b>order number</b> like ORD-125, printed on the invoice.</p><ul><li>Send us your order number by DM any time and we'll reply with your order status.</li><li>Stages: order confirmed → printing → assembly &amp; check → ready for delivery → delivered.</li><li>If you are signed in, your orders and the stage of each one show above.</li><li>On delivery you get an invoice showing your loyalty points balance.</li></ul>`],
 contact:["Contact us",`<ul><li>WhatsApp (fastest): <a href="https://wa.me/966555681402" target="_blank" rel="noopener">+966 55 568 1402</a></li><li>Instagram: <a href="https://www.instagram.com/rax3d.sa/" target="_blank" rel="noopener">@rax3d.sa</a></li><li>TikTok: <a href="https://www.tiktok.com/@rax3d.sa" target="_blank" rel="noopener">@rax3d.sa</a></li><li>Snapchat: <a href="https://www.snapchat.com/add/rax3d.sa" target="_blank" rel="noopener">@rax3d.sa</a></li><li>Email: <a href="mailto:rax3d.sa@hotmail.com">rax3d.sa@hotmail.com</a></li><li>Location: Saudi Arabia</li><li>Freelance licence: FL-255870895</li></ul><p class="muted">Price, payment and delivery are agreed with you by DM before printing.</p>`],
 faq:["FAQ",`<details open><summary><b>How do I order?</b></summary><p>Pick the piece, colour, size and quantity and add it to your order, then send the order by DM on WhatsApp (the message opens ready for you). We reply to confirm your order and the preparation date, and payment is after we agree.</p></details>
<details><summary><b>Can I choose the colour?</b></summary><p>Yes. Every piece is printed to order in the colour you pick from the store colours.</p></details>
<details><summary><b>Can I change the size?</b></summary><p>Yes, you can adjust a piece's size up to 255 mm on its page.</p></details>
<details><summary><b>Can I see the piece before ordering?</b></summary><p>For pieces with a 3D preview, spin the piece with your finger, view it from every side and change the colour before you order.</p></details>
<details><summary><b>When does the wholesale price apply?</b></summary><p>It applies automatically when your order reaches 12 pcs of the same piece if it weighs under 100 g, or 6 pcs if it weighs 100 g or more. Wholesale orders go by message: a 25% deposit of the order value, and the preparation time depends on the order and quantity.</p></details>
<details><summary><b>How long does preparation take?</b></summary><p>A regular order is ready within 3 to 7 days of confirmation. For wholesale orders the time depends on the order and quantity, and we contact you by message to agree it. Then we arrange the handover with you.</p></details>
<details><summary><b>Can I cancel my order?</b></summary><p>Yes, free of charge before printing starts.</p></details>
<details><summary><b>${WAR[2]}</b></summary><p>${WAR[3]}</p></details>
<details><summary><b>My piece arrived broken or defective. What do I do?</b></summary><p>Message us within 3 days of delivery with a photo and we'll reprint or replace it free. See “Returns &amp; exchanges” for details.</p></details>
<details><summary><b>Are layer lines a defect?</b></summary><p>No. Visible layer lines or a slight colour variation are normal in 3D printing.</p></details>
<details><summary><b>How do I track my order?</b></summary><p>Once the order is confirmed and the invoice is issued, it gets an order number like <span dir="ltr">ORD-125</span>. Send it to us by DM and we'll reply with its status.</p></details>
<details><summary><b>How do loyalty points work?</b></summary><p>You earn 1 point per riyal. Every 1000 points = 10 SAR off, 3000 points = free delivery, and 5000 points = a free piece worth up to 250 SAR. Each point expires 12 months after it is earned and can't be exchanged for cash.</p></details>
<details><summary><b>What details do you need from me?</b></summary><p>Only your name and mobile number, and signing in is optional.</p></details>
<p class="muted">Price, payment and delivery are agreed with you by DM before printing. Another question? Message us from “Contact us”.</p>`],
};
/* «جهّز طلبك» wizard (owner approved 11-20): start -> details -> review, then the ready message is copied and the chat opens. Idea taken from a competitor's 3-step quote flow; price stays by message */
function reqHtml(){return `<div id="rq" aria-live="polite"></div>`}
function reqUI(){const L=LANG==="en",box=$("#rq");if(!box)return;const S={k:"",d:"",s:"",c:"",q:"1"},T=(a,e)=>L?e:a;
 const stp=n=>`<div class="rqtop">${n>1?`<button type="button" class="rqarrow" id="rqA" aria-label="${T("رجوع","Back")}">${L?"←":"→"}</button>`:""}<div class="rqst">${[T("البداية","Start"),T("التفاصيل","Details"),T("المراجعة","Review")].map((x,i)=>`<span${i+1===n?' class="on"':""}>0${i+1} ${x}</span>`).join("")}</div></div>`;
 const KIND={idea:[T("فكرة أو صورة","Idea or picture")],mod:[T("تعديل على قطعة من المتجر","Change to a shop piece")]};
 const direct=`<button type="button" class="linkbtn" id="rqDirect">${T("أو راسلنا مباشرة","Or message us directly")}</button>`;
 const close=()=>{$("#pbg").hidden=true};
 function s1(){box.innerHTML=stp(1)+`<h3 class="rqh">${T("من وين نبدأ معك؟","Where do we start?")}</h3>`+[["file",T("عندي ملف جاهز","I have a ready file"),T("نقدّر السعر فورًا","Instant estimate")],["idea",T("عندي فكرة أو صورة","I have an idea or a picture"),T("نتفق على الشكل بالخاص","We agree the shape by message")],["mod",T("أبي تعديل على قطعة من المتجر","Change a shop piece"),T("لون أو مقاس أو اسم","Colour, size or a name")],["ask",T("ما زلت أستكشف","Still exploring"),T("اسألنا مباشرة","Ask us directly")]].map(o=>`<button type="button" class="rqopt" data-k="${o[0]}"><b>${o[1]}</b><span>${o[2]}</span></button>`).join("");
  box.querySelectorAll(".rqopt").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==="file"){close();openPol("quote")}else if(k==="ask"){close();pickChannel(false)}else{S.k=k;s2()}})}
 function s2(msg){box.innerHTML=stp(2)+`<h3 class="rqh">${KIND[S.k][0]}</h3><div class="rqf"><label>${T("وصف الفكرة","Describe it")}<textarea id="rqD" rows="4" maxlength="600" placeholder="${T("وش تبغى نطبع؟ وين تستخدمه؟","What should we print? Where will you use it?")}"></textarea></label><label>${T("المقاس التقريبي (اختياري)","Approx. size (optional)")}<input id="rqS" maxlength="60" placeholder="${T("مثال: 10 سم ارتفاع","e.g. 10 cm tall")}"></label><label>${T("اللون","Colour")}<select id="rqC"><option value="">${T("غير محدد","Not decided")}</option>${COLORS.slice(1).map(c=>`<option value="${c[0]}">${tr(c[0])}</option>`).join("")}</select></label><label>${T("الكمية","Quantity")}<input id="rqQ" type="number" inputmode="numeric" min="1" max="999"></label></div><p class="note err" id="rqE" hidden>${T("اكتب وصفًا قصيرًا لفكرتك (5 أحرف على الأقل).","Write a short description (at least 5 characters).")}</p><div class="rqnav"><button type="button" class="btn alt" id="rqB">${T("رجوع","Back")}</button><button type="button" class="btn gold" id="rqN">${T("التالي: المراجعة","Next: review")}</button></div>${direct}`;
  $("#rqD").value=S.d;$("#rqS").value=S.s;$("#rqC").value=S.c;$("#rqQ").value=S.q;
  $("#rqD").oninput=()=>{$("#rqE").hidden=true};$("#rqA").onclick=$("#rqB").onclick=()=>{keep();s1()};$("#rqN").onclick=()=>{keep();if(S.d.trim().length<5){$("#rqE").hidden=false;return}s3()}}
 function keep(){if(!$("#rqD"))return;S.d=$("#rqD").value;S.s=$("#rqS").value;S.c=$("#rqC").value;S.q=String(Math.min(999,Math.max(1,parseInt($("#rqQ").value)||1)))}
 function text(){const c=S.c?tr(S.c):T("غير محدد","not decided");return L?`Hello RAX3D 👋\n\nI'd like a special order:\n\n* Type: ${KIND[S.k][0]}\n* Description: ${S.d.trim()}\n* Approx. size: ${S.s.trim()||"not decided"}\n* Colour: ${c}\n* Quantity: ${S.q}${CUST?`\n* Name: ${CUST.n}\n* Mobile: ${CUST.p}`:"\n* Name: \n* Mobile: "}\n\nI will send the picture or file in the chat.`:`مرحبًا RAX3D 👋\n\nأبي طلب خاص:\n\n* النوع: ${KIND[S.k][0]}\n* الوصف: ${S.d.trim()}\n* المقاس التقريبي: ${S.s.trim()||"غير محدد"}\n* اللون: ${c}\n* الكمية: ${S.q}${CUST?`\n* الاسم: ${CUST.n}\n* الجوال: ${CUST.p}`:"\n* الاسم: \n* الجوال: "}\n\nبرسل الصورة أو الملف في المحادثة.`}
 function s3(){box.innerHTML=stp(3)+`<h3 class="rqh">${T("راجع طلبك قبل الإرسال","Check your request before sending")}</h3><textarea id="rqM" rows="13" readonly></textarea><p class="note">${T("السعر يتحدد بالخاص بعد ما نراجع فكرتك. الصورة أو الملف ترسلهم في المحادثة بعد اللصق.","The price is agreed by message after we review your idea. Send the picture or file in the chat after pasting.")}</p><div class="rqnav"><button type="button" class="btn alt" id="rqB">${T("تعديل","Edit")}</button><button type="button" class="btn gold" id="rqSend">${T("أرسل بالخاص","Send by message")}</button></div>`;
  $("#rqM").value=text();$("#rqA").onclick=$("#rqB").onclick=s2;
  $("#rqSend").onclick=()=>{copyText(text());close();pickChannel(false);$("#cnote").textContent=T("طلبك ينفتح جاهزًا في واتساب (ونسخناه لك): أرفق صورتك أو ملفك في المحادثة.","Your request opens ready in WhatsApp (also copied): attach your picture or file in the chat.")}}
 box.addEventListener("click",e=>{if(e.target.id==="rqDirect"){close();pickChannel(false)}});s1()}
function openPol(k){const p=(LANG==="en"?POL_EN:POL)[k];if(!p)return;$("#pt").textContent=p[0];$("#pbody").innerHTML=k==="quote"?quoteHtml():k==="req"?reqHtml():p[1];$("#pbg").hidden=false;if(k==="track")trackUI();if(k==="mine")mineUI();if(k==="room")roomUI();if(k==="orev")orevUI();if(k==="quote")quoteUI();if(k==="req")reqUI()}
/* ---------- order tracking for the signed-in customer: no re-typing of details, he just picks the order (worker POST /orders) ---------- */
const TSTEPS=[["تم اعتماد الطلب","Order confirmed"],["قيد الطباعة","Printing"],["التجميع والفحص","Assembly & check"],["جاهز للتسليم","Ready for delivery"],["تم التسليم","Delivered"]];
function trkDetail(o){const L=LANG==="en",it=ITEMS.find(x=>o.it[0]&&o.it[0].startsWith(x.name));
 return `<ol class="trkl" aria-label="${L?"Order stages":"مراحل الطلب"}">${TSTEPS.map((s,i)=>`<li class="${i<o.st||(i===4&&o.st===4)?"done":i===o.st?"cur":""}"><span class="dot">${i<o.st||o.st===4?"✓":i+1}</span><div><b>${s[L?1:0]}</b>${i===o.st&&o.st===1?pldH(L?"Your piece is being printed…":"قطعتك تنطبع الحين…",1,it&&it.id):""}</div></li>`).join("")}</ol>${o.it.length?`<p class="note">${o.it.map(s=>{const m=ITEMS.filter(x=>s.startsWith(x.name)).sort((p,q)=>q.name.length-p.name.length)[0];return m?`<a href="?p=${m.id}">${esc(s)}</a>`:esc(s)}).join(" · ")}</p>${o.it.some(s=>ITEMS.some(x=>s.startsWith(x.name)))?`<p class="note">${LANG==="en"?"Tap a piece to order it again.":"اضغط على القطعة عشان تطلبها مرة ثانية."}</p>`:""}`:""}`}

/* ---------- «قطعتي»: a signed-in customer's page: points + tier + past orders with «order again» (names and quantities only: no address, no prices; data from worker POST /orders) ---------- */
function mineReorder(id,q){$("#pbg").hidden=true;go({v:"edit",id});if(q>1&&cur&&cur.it&&cur.it.id===id){cur.qty=Math.min(99,q);qtyUI()}}
async function mineUI(){const L=LANG==="en",box=document.createElement("div");box.id="mine";box.className="trk";$("#pbody").prepend(box);
 if(!CUST||!CUST.p){box.innerHTML=`<p>${L?"Sign in to see your points, your level and your past orders.":"سجّل دخولك عشان تشوف نقاطك ومستواك وطلباتك السابقة."}</p><button type="button" class="btn gold" id="mineLogin">${L?"Sign in":"تسجيل الدخول"}</button>`;$("#mineLogin").onclick=()=>{$("#pbg").hidden=true;openAcc()};return}
 box.innerHTML=pldH(L?"Loading your page…":"جاري تحميل صفحتك…",1);
 await loadPts();
 let l=[],ts=null;
 try{if(PAY.ts)ts=await tsToken();const r=await fetch(PAY.api+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone:normPhone(CUST.p),ts})}),j=await r.json();if(!j.ok)throw 0;l=j.o||[]}catch(_){box.textContent=L?"Could not load your orders now, try again.":"تعذّر جلب طلباتك الآن، جرّب مرة ثانية.";return}
 const pts=ptsTxt();
 const seen=new Set(),pieces=[];
 l.forEach(o=>(o.it||[]).forEach(s=>{const m=s.match(/^(.*?)(?:\s*[×x]\s*(\d+))?$/),nm=(m?m[1]:s).trim(),q=m&&m[2]?+m[2]:1,it=ITEMS.filter(x=>nm.startsWith(x.name)).sort((a,b)=>b.name.length-a.name.length)[0];if(it&&!seen.has(it.id)){seen.add(it.id);pieces.push({it,q})}}));
 box.innerHTML=`<p><b>${esc(CUST.n)}</b></p>${pts?`<p>${pts}</p>`:""}
  <h3>${L?"Order again":"اطلبها مرة ثانية"}</h3>${pieces.length?pieces.slice(0,8).map(p=>`<div class="line"><img src="${IMG[p.it.id]?IMG[p.it.id].thumb:"thumbs/"+p.it.id+".jpg"}" alt="" width="48" height="48"><div><b>${esc(tr(p.it.name))}</b><small>${L?"Last time":"آخر مرة"}: ×${p.q}</small></div><button type="button" class="btn gold" data-mre="${p.it.id}" data-mq="${p.q}">${L?"Order again":"اطلبها مرة ثانية"}</button></div>`).join(""):`<p class="note">${L?"No past orders yet.":"ما عندك طلبات سابقة بعد."}</p>`}
  <button type="button" class="btn alt" data-pol="track">${L?"Track my orders":"متابعة طلباتي"}</button><p class="note">${L?"Colours are chosen again on the order page.":"تختار اللون من جديد في صفحة الطلب."}</p>`;
 box.querySelectorAll("[data-mre]").forEach(b=>b.onclick=()=>mineReorder(b.dataset.mre,+b.dataset.mq||1))}

/* ---------- «ضعها في صورة غرفتك»: the customer picks a photo (stays on the phone, never uploaded), taps two points on something of known width and types it in cm; the piece is drawn at that scale. Approximate: no perspective or lighting. ---------- */
let ROOMID="";
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-rid]");if(t)ROOMID=t.dataset.rid},true);
function roomUI(){const L=LANG==="en",it=ITEMS.find(x=>x.id===ROOMID),d=it&&DIM[it.id];if(!it||!d)return;
 const box=document.createElement("div");box.id="room";box.className="trk";$("#pbody").prepend(box);
 box.innerHTML=`<p>${L?"1) Choose a photo of your desk or shelf. 2) Tap two points across something you know the width of (a shelf, a desk) and type it in cm. 3) The piece appears at its real size, as a 3D model you can turn (standing, lengthwise, flat on the table).":"١) اختر صورة مكتبك أو رفّك. ٢) المس نقطتين على عرض شيء تعرف مقاسه (رف، مكتب) واكتب عرضه بالسنتيمتر. ٣) تظهر القطعة بحجمها الحقيقي وتقدر تدوّرها: واقفة أو بالطول أو بالعرض أو مسطحة على الطاولة."}</p>
  <button type="button" class="btn alt" id="rmH" aria-expanded="false">❓ ${L?"Quick guide":"شرح سريع: كيف أستخدمها؟"}</button>
  <div id="rmHB" class="rmh" hidden><svg viewBox="0 0 220 110" aria-hidden="true"><rect x="4" y="4" width="212" height="102" rx="10" fill="#e9dcc4"/><rect x="14" y="76" width="192" height="8" fill="#7a5417"/><g class="rd1"><circle cx="24" cy="80" r="6" fill="#c9972f" stroke="#fff" stroke-width="2"/></g><g class="rd2"><circle cx="196" cy="80" r="6" fill="#c9972f" stroke="#fff" stroke-width="2"/><line x1="24" y1="80" x2="196" y2="80" stroke="#c9972f" stroke-width="2"/></g><g class="rd3"><rect x="84" y="36" width="52" height="34" rx="5" fill="#8a611f"/></g></svg>
  <ol><li>${L?"Pick a photo of your desk or shelf.":"اختر صورة مكتبك أو رفّك."}</li><li>${L?"Tap the two ends of something you know the width of (a shelf, a desk).":"المس طرفي شيء تعرف عرضه (رف، مكتب)."}</li><li>${L?"Type its real width in cm: the piece appears at its true size.":"اكتب عرضه الحقيقي بالسنتيمتر: تظهر القطعة بحجمها الحقيقي."}</li><li>${L?"Drag to move it. Tap «Drag: rotate» then drag to turn it, or use the buttons: standing, flat on the table, turn, tilt.":"اسحبها لتحريكها. اضغط «السحب: تدوير» ثم اسحب لتلفّها، أو استعمل الأزرار: واقفة، مسطحة على الطاولة، لفّ، إمالة."}</li></ol></div>
  <input type="file" accept="image/*" id="rmF" class="fin"><canvas id="rmC" hidden style="width:100%;border-radius:12px;touch-action:none"></canvas>
  <div id="rmS" hidden><label class="flab" for="rmW">${L?"Real width between the two points (cm)":"العرض الحقيقي بين النقطتين (سم)"}</label><input class="fin" id="rmW" inputmode="decimal" maxlength="6" dir="ltr" placeholder="80"><p class="note" id="rmN"></p><div id="rmB" hidden class="rmb"><button type="button" class="btn alt" data-rm="stand">${L?"Standing":"واقفة"}</button><button type="button" class="btn alt" data-rm="flat">${L?"Flat on table":"مسطحة على الطاولة"}</button><button type="button" class="btn alt" data-rm="y">${L?"Turn ↻":"لفّ ↻"}</button><button type="button" class="btn alt" data-rm="x">${L?"Tilt ⤵":"إمالة ⤵"}</button><button type="button" class="btn alt" data-rm="z">${L?"Roll ⟲":"قلب ⟲"}</button><button type="button" class="btn alt" id="rmMode" aria-pressed="false">${L?"Drag: move":"السحب: تحريك"}</button></div></div>
  <p class="note">${L?"Approximate preview in the piece's default colour, no shadow or perspective; the piece is a computer model. Your photo stays on your phone.":"معاينة تقريبية بلون القطعة الافتراضي، بلا ظل ولا منظور، والقطعة مجسم مولّد بالحاسوب. صورتك تبقى على جوالك ولا تُرفع."}</p>`;
 $("#rmH").onclick=()=>{const h=$("#rmHB");h.hidden=!h.hidden;$("#rmH").setAttribute("aria-expanded",String(!h.hidden))};const cv=$("#rmC"),cx=cv.getContext("2d");let bg=null,pc=null,pts=[],pos=null;
 const pimg=new Image();pimg.onload=()=>{const c=document.createElement("canvas");c.width=c.height=800;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(pimg,0,0,800,800);const px=g.getImageData(0,0,800,800).data,r0=px[0],g0=px[1],b0=px[2];let x0=800,y0=800,x1=0,y1=0;
  for(let y=0;y<800;y+=2)for(let x=0;x<800;x+=2){const k=(y*800+x)*4;if(Math.abs(px[k]-r0)+Math.abs(px[k+1]-g0)+Math.abs(px[k+2]-b0)>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  const id=g.getImageData(0,0,800,800),q=id.data;   /* cream background -> transparent (reference colour = the same row at the left edge) */
  for(let y=0;y<800;y++){const kr=(y*800+2)*4,rr=q[kr],rg=q[kr+1],rb=q[kr+2];for(let x=0;x<800;x++){const k=(y*800+x)*4,dd=Math.abs(q[k]-rr)+Math.abs(q[k+1]-rg)+Math.abs(q[k+2]-rb);q[k+3]=dd<45?0:255}}
  g.putImageData(id,0,0);pc={c,x0,y0,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0)}};pimg.src="hq/"+it.id+"-0.webp";
 let M3=null,rotMode=0;const mdl=MODELS[it.id];
 if(mdl&&mdl.grid)load3D().then(()=>fetch(mdl.file).then(r=>{if(!r.ok)throw 0;return r.json()}).then(unpackModel)).then(dd=>{
  const g=ringGrid(dd),obj=g.isObject3D?g:new THREE.Mesh(g,new THREE.MeshStandardMaterial()),col=new THREE.Color(COLORS[mdl.def||1][1]||"#cfc7b8");
  obj.traverse(o=>{if(!o.isMesh)return;o.geometry.computeVertexNormals();const nm=(o.name||o.parent&&o.parent.name||"").toLowerCase(),keep=(mdl.keep||[]).some(k=>nm.includes(k.toLowerCase())),old=o.material&&o.material.color?o.material.color.clone():col;o.material=new THREE.MeshStandardMaterial({color:keep&&!/^keep-p/.test(o.name||"")?old:col,roughness:.5,metalness:0,side:THREE.DoubleSide,vertexColors:!!(o.geometry.attributes.color&&keep)})});
  obj.rotation.x=mdl.up?0:-Math.PI/2;if(mdl.rotZ)obj.rotation.z=mdl.rotZ;
  const bx=new THREE.Box3().setFromObject(obj),c=bx.getCenter(new THREE.Vector3()),sz=bx.getSize(new THREE.Vector3());obj.position.sub(c);
  const rd=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});rd.setClearColor(0,0);rd.outputEncoding=THREE.sRGBEncoding;rd.toneMapping=THREE.NoToneMapping;
  const sc=new THREE.Scene();let env=false;try{const pm=new THREE.PMREMGenerator(rd);sc.environment=pm.fromScene(new THREE.RoomEnvironment(),0.04).texture;pm.dispose();env=true}catch(_){}
  sc.add(new THREE.HemisphereLight(0xffffff,0x8a7f72,env?0.1:0.42));const k=new THREE.DirectionalLight(0xffffff,env?0.46:0.82);k.position.set(1.2,1.6,1.4);sc.add(k);const f=new THREE.DirectionalLight(0xfff4e6,env?0.14:0.35);f.position.set(-1.2,0.6,-0.6);sc.add(f);
  const pv=new THREE.Group();pv.add(obj);sc.add(pv);pv.quaternion.setFromEuler(new THREE.Euler(0.3,-0.6,0));
  const R=sz.length()/2,cam=new THREE.OrthographicCamera(-R,R,R,-R,1,4000);cam.position.set(0,0,2000);
  M3={rd,sc,cam,pv,R};$("#rmB").hidden=false;draw()}).catch(()=>{M3=null});
 const rot=(ax,a)=>{if(M3)M3.pv.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax,a))};
 const long=Math.max(d[0],d[1],d[2]);   /* the longest side of the piece = the longest side of its picture (approximation) */
 const draw=()=>{if(!bg)return;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(bg,0,0,cv.width,cv.height);
  pts.forEach(p=>{cx.fillStyle="#c9972f";cx.strokeStyle="#fff";cx.lineWidth=3;cx.beginPath();cx.arc(p[0],p[1],8,0,7);cx.fill();cx.stroke()});
  if(pts.length===2){cx.strokeStyle="#c9972f";cx.lineWidth=3;cx.beginPath();cx.moveTo(...pts[0]);cx.lineTo(...pts[1]);cx.stroke()}
  const cm=parseFloat(($("#rmW").value||"").replace(",","."));
  if(pts.length===2&&cm>0&&(pc||M3)){const pxcm=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])/cm,sc=pc?(long/10*pxcm)/Math.max(pc.w,pc.h):1,w=pc?pc.w*sc:0,h=pc?pc.h*sc:0;
   if(!pos)pos=[cv.width/2,cv.height/2];
   if(M3){const px=pxcm/10,S=2*M3.R*px,T=Math.max(64,Math.min(1600,Math.round(S)));M3.rd.setPixelRatio(1);M3.rd.setSize(T,T,false);M3.rd.render(M3.sc,M3.cam);cx.drawImage(M3.rd.domElement,pos[0]-S/2,pos[1]-S/2,S,S)}
   else cx.drawImage(pc.c,pc.x0,pc.y0,pc.w,pc.h,pos[0]-w/2,pos[1]-h/2,w,h);
   $("#rmN").textContent=(L?"Piece size: ":"مقاس القطعة: ")+d.map(v=>(v/10).toFixed(1)).join(" × ")+(L?" cm. ":" سم. ")+(rotMode?(L?"Drag to rotate it.":"اسحب لتدويرها."):(L?"Drag to move it.":"اسحبها لتحريكها."))}};
 $("#rmF").onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const m=Math.min(1,1000/Math.max(im.width,im.height));cv.width=Math.round(im.width*m);cv.height=Math.round(im.height*m);bg=im;pts=[];pos=null;cv.hidden=false;$("#rmS").hidden=false;$("#rmN").textContent=L?"Tap the first point.":"المس النقطة الأولى.";draw();URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};
 if(V.photoFile&&V.mode==="photo")$("#rmF").onchange({target:{files:[V.photoFile]}});
 const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
 let drag=0,lp=null;cv.onpointerdown=e=>{const p=xy(e);if(pts.length<2){pts.push(p);$("#rmN").textContent=pts.length===1?(L?"Tap the second point.":"المس النقطة الثانية."):(L?"Type the real width in cm.":"اكتب العرض الحقيقي بالسنتيمتر.");draw();return}drag=1;cv.setPointerCapture(e.pointerId);if(rotMode)lp=p;else pos=p;draw()};
 cv.onpointermove=e=>{if(!drag)return;const p=xy(e);if(rotMode&&M3){rot(new THREE.Vector3(0,1,0),(p[0]-lp[0])*0.012);rot(new THREE.Vector3(1,0,0),(p[1]-lp[1])*0.012);lp=p}else pos=p;draw()};cv.onpointerup=()=>{drag=0};
 $("#rmB").onclick=e=>{const b=e.target.closest("button");if(!b||!M3)return;const q=M3.pv.quaternion,h=Math.PI/2;
  if(b.id==="rmMode"){rotMode=rotMode?0:1;b.setAttribute("aria-pressed",String(!!rotMode));b.textContent=rotMode?(L?"Drag: rotate":"السحب: تدوير"):(L?"Drag: move":"السحب: تحريك")}
  else if(b.dataset.rm==="stand")q.setFromEuler(new THREE.Euler(0.3,-0.6,0));
  else if(b.dataset.rm==="flat")q.setFromEuler(new THREE.Euler(1.2,-0.4,0));
  else rot(new THREE.Vector3(b.dataset.rm==="x"?1:0,b.dataset.rm==="y"?1:0,b.dataset.rm==="z"?1:0),h);
  draw()};
 $("#rmW").oninput=()=>{$("#rmW").value=$("#rmW").value.replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));draw()}}
let TRKO="",TRKPEND=0;
async function trackUI(){const L=LANG==="en",box=document.createElement("div");box.id="trk";box.className="trk";$("#pbody").prepend(box);
 /* a guest (e.g. after scanning the QR on the package in Safari) types the mobile of the order: no account needed; a signed-in customer uses his own mobile */
 const ask=(msg)=>{box.innerHTML=`${msg?`<p class="note">${msg}</p>`:`<p>${L?"Type the mobile number of your order to see its stage"+(TRKO?" (ORD-"+esc(TRKO)+")":"")+".":"اكتب رقم جوال الطلب عشان تشوف مرحلته"+(TRKO?" (ORD-"+esc(TRKO)+")":"")+"."}</p>`}<label class="flab" for="trkPh">${L?"Mobile":"رقم الجوال"}</label><input class="fin" id="trkPh" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="05xxxxxxxx" dir="ltr"><button type="button" class="btn gold" id="trkGo">${L?"Show my order":"اعرض طلبي"}</button>${CUST?"":`<button type="button" class="linkbtn" id="trkLogin">${L?"or sign in":"أو سجّل دخولك"}</button>`}`;
  try{const v=localStorage.getItem("rax3d_trkph");if(v)$("#trkPh").value=v}catch(_){}
  $("#trkGo").onclick=()=>{const p=normPhone($("#trkPh").value);if(!/^05\d{8}$/.test(p)){$("#trkPh").setAttribute("aria-invalid","true");return}run(p)};
  const lg=$("#trkLogin");if(lg)lg.onclick=()=>{TRKPEND=1;$("#pbg").hidden=true;openAcc()}};
 const run=async(phone)=>{box.innerHTML=pldH(L?"Fetching your orders…":"جاري جلب طلباتك…",1);
  let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){box.textContent=L?"Security check failed, try again.":"تعذّر التحقق الأمني، جرّب مرة ثانية.";return}}
  try{const r=await fetch(PAY.api+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone,ts})}),j=await r.json();if(!j.ok)throw 0;const l=j.o;
   if(!l.length||(TRKO&&!l.some(o=>String(o.n)===TRKO))){ask(l.length&&TRKO?(L?"ORD-"+esc(TRKO)+" is not on this mobile. Use the mobile written on the invoice.":"ORD-"+esc(TRKO)+" مو على هذا الجوال. اكتب الجوال المكتوب في الفاتورة."):(L?"No orders found on this mobile yet. Check the number or try the one on the invoice.":"ما لقينا طلبات على هذا الجوال بعد. تأكد من الرقم أو جرّب الجوال المكتوب في الفاتورة."));return}
   try{if(phone&&!(CUST&&normPhone(CUST.p)===phone))localStorage.setItem("rax3d_trkph",phone)}catch(_){}
   box.innerHTML=`<label class="flab" for="trkSel">${L?"Choose your order":"اختر طلبك"}</label><select class="fin" id="trkSel">${l.map((o,i)=>`<option value="${i}">ORD-${esc(String(o.n))} · ${esc(o.d)}</option>`).join("")}</select><div id="trkOut"></div>`;
   const k=l.findIndex(o=>String(o.n)===TRKO);if(k>=0)$("#trkSel").value=k;TRKO="";const show=()=>{$("#trkOut").innerHTML=trkDetail(l[+$("#trkSel").value])};$("#trkSel").onchange=show;show();trkBell(box,phone)}
  catch(_){box.textContent=L?"Could not fetch your orders now, try again.":"تعذّر جلب طلباتك الآن، جرّب مرة ثانية."}};
 let sv="";try{sv=localStorage.getItem("rax3d_trkph")||""}catch(_){}
 if(CUST&&CUST.p)run(normPhone(CUST.p));else if(/^05\d{8}$/.test(sv))run(sv);else ask("")}
/* order-status notifications (Web Push): opt-in from the tracking page. The worker only accepts a mobile that has an order; iPhone needs the store installed on the Home Screen first */
async function trkBell(box,phone){const L=LANG==="en";if(!PAY.api||$("#trkBell"))return;
 const d=document.createElement("div");d.id="trkBell";d.className="note";box.appendChild(d);
 const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 if(!("serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window)){d.textContent=ios&&!standalone?(L?"To get order notifications on iPhone, install the store on your Home Screen first, then open it from the icon.":"عشان توصلك إشعارات الطلب على الآيفون، ثبّت المتجر على الشاشة الرئيسية ثم افتحه من الأيقونة."):"";return}
 const b=document.createElement("button");b.type="button";b.className="btn alt";b.textContent=L?"🔔 Notify me when my order status changes":"🔔 أبلغني عند تغيّر حالة طلبي";d.appendChild(b);
 b.onclick=async()=>{b.disabled=true;try{
  if(await Notification.requestPermission()!=="granted"){b.disabled=false;toastMsg(L?"Notifications are blocked: allow them from the phone settings":"الإشعارات محظورة: اسمح بها من إعدادات الجوال");return}
  const reg=await navigator.serviceWorker.ready,k=await(await fetch(PAY.api+"/push/key",{cache:"no-store"})).json();if(!k||!k.ok)throw 0;
  const key=Uint8Array.from(atob(k.key.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-k.key.length%4)%4)),c=>c.charCodeAt(0));
  let sub=await reg.pushManager.getSubscription();
  if(sub&&sub.options&&sub.options.applicationServerKey&&String(new Uint8Array(sub.options.applicationServerKey))!==String(key)){await sub.unsubscribe();sub=null}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
  const ts=PAY.ts?await tsToken():null,j=sub.toJSON();
  const r=await fetch(PAY.api+"/push/cust",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone,endpoint:j.endpoint,keys:j.keys,ts})}).then(x=>x.json());
  if(!r.ok)throw 0;d.textContent=L?"✓ Notifications are on for this phone":"✓ فُعّلت الإشعارات على هذا الجوال"
 }catch(_){b.disabled=false;toastMsg(L?"Could not turn on notifications, try again":"تعذّر تفعيل الإشعارات، جرّب مرة ثانية")}}}
/* ?rv=<order> (link sent on WhatsApp at delivery): the customer types the order's mobile, rates every piece (site pieces and special orders); each review waits for the owner's approval */
let RVO="",RVI=-1,OREVPEND=0;
async function orevUI(){const L=LANG==="en",box=document.createElement("div");box.id="orv";box.className="trk";$("#pbody").prepend(box);
 /* only a signed-in customer can rate: his account name and mobile are used, nothing to type */
 const ask=(msg)=>{box.innerHTML=`${msg?`<p class="note">${msg}</p>`:`<p>${L?"Please sign in to rate your order":"سجّل دخولك عشان تقيّم طلبك"}${RVO?" (ORD-"+esc(RVO)+")":""}.</p>`}${CUST?"":`<button type="button" class="btn gold" id="orvLogin">${L?"Sign in":"تسجيل الدخول"}</button>`}`;
  const lg=$("#orvLogin");if(lg)lg.onclick=()=>{OREVPEND=1;$("#pbg").hidden=true;openAcc()}};
 const run=async(phone)=>{box.innerHTML=pldH(L?"Fetching your order…":"جاري جلب طلبك…",1);
  let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){box.textContent=L?"Security check failed, try again.":"تعذّر التحقق الأمني، جرّب مرة ثانية.";return}}
  let o;try{const r=await fetch(PAY.api+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone,ts})}),j=await r.json();if(!j.ok)throw 0;o=j.o.find(x=>String(x.n)===RVO)}
  catch(_){box.textContent=L?"Could not fetch your order now, try again.":"تعذّر جلب طلبك الآن، جرّب مرة ثانية.";return}
  if(!o||!o.it.length||(RVI>=0&&!o.it[RVI])){box.innerHTML=`<p class="note">${L?"ORD-"+esc(RVO)+" is not on your account mobile.":"ORD-"+esc(RVO)+" مو على جوال حسابك."}</p>`;return}
  const nm=CUST.n;
  box.innerHTML=`<p><b>ORD-${esc(RVO)}</b> — ${L?"rate this piece (optional comment). Your review appears after we approve it.":"قيّم هذه القطعة (التعليق اختياري). يظهر تقييمك بعد موافقتنا عليه."}</p>
  <p class="note">${L?"Rating as":"التقييم باسم:"} <b>${esc(nm)}</b></p>
  ${o.it.map((t,i)=>RVI>=0&&i!==RVI?"":`<div class="orv-i" data-i="${i}"><p><b>${esc(t.replace(/\s*(×\s*\d+|\(\d+\))\s*$/,""))}</b></p><div class="rstars" role="radiogroup">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="false" data-os="${n}" aria-label="${n}/5">★</button>`).join("")}</div><textarea class="fin" maxlength="300" rows="2" placeholder="${L?"Comment (optional)":"تعليق (اختياري)"}"></textarea></div>`).join("")}
  <label class="note"><input type="checkbox" id="orvH"> ${L?"Hide my name (initials only)":"إخفاء اسمي (الحروف الأولى فقط)"}</label>
  <p class="note" id="orvE" role="alert" hidden></p><button type="button" class="btn gold" id="orvSend">${L?"Send review":"أرسل التقييم"}</button>`;
  box.querySelectorAll(".orv-i").forEach(d=>d.addEventListener("click",e=>{const b=e.target.closest("[data-os]");if(!b)return;d.dataset.s=b.dataset.os;d.querySelectorAll("[data-os]").forEach(x=>{const on=+x.dataset.os<=+b.dataset.os;x.classList.toggle("on",on);x.setAttribute("aria-checked",+x.dataset.os===+b.dataset.os?"true":"false")})}));
  $("#orvSend").onclick=async()=>{const e=$("#orvE"),g=$("#orvSend"),name=nm,r=[...box.querySelectorAll(".orv-i")].filter(d=>+d.dataset.s>0).map(d=>({i:+d.dataset.i,s:+d.dataset.s,t:d.querySelector("textarea").value.trim()}));
   const bad=m=>{e.textContent=m;e.hidden=false};
   if(!r.length)return bad(L?"Pick the stars first.":"اختر النجوم أولًا.");
   g.disabled=true;e.hidden=true;let ts2=null;if(PAY.ts){try{ts2=await tsToken()}catch(_){g.disabled=false;return bad(L?"Security check failed, try again.":"تعذّر التحقق الأمني، جرّب مرة ثانية.")}}
   try{const rr=await fetch(PAY.api+"/review/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone,n:RVO,nm:name,h:$("#orvH").checked,r,ts:ts2})}),j=await rr.json();
    if(j.ok){box.innerHTML=`<p>${L?"Thank you! 💛 Your review will appear once approved.":"شكراً لك 💛 تقييمك وصلنا ويظهر بعد الموافقة عليه."}</p>`;return}
    g.disabled=false;bad(j.reason==="dup"?(L?"You already rated these pieces.":"سبق وقيّمت هذه القطع."):j.reason==="link"?(L?"Links are not allowed in reviews.":"ما نقبل روابط داخل التقييم."):j.reason==="limit"?(L?"Too many attempts, try later.":"محاولات كثيرة، جرّب لاحقاً."):(L?"Could not send, try again.":"تعذّر الإرسال، جرّب مرة ثانية."))}
   catch(_){g.disabled=false;bad(L?"Could not send, try again.":"تعذّر الإرسال، جرّب مرة ثانية.")}}};
 if(CUST&&CUST.p)run(normPhone(CUST.p));else ask("")}
(()=>{try{const q=new URLSearchParams(location.search);if(q.get("rv")){RVO=(q.get("rv")||"").replace(/\D/g,"").slice(0,8);RVI=/^\d$/.test(q.get("i")||"")?+q.get("i"):-1;if(RVO)setTimeout(()=>openPol("orev"),500)}}catch(_){}})();
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
 if(t.dataset.distask){const it=ITEMS.find(x=>x.id===t.dataset.distask),L=LANG==="en";copyText(L?`Hello RAX3D 👋\n\nI'd like to order giveaways:\n\n${CUST?`* Name: ${CUST.n}\n* Mobile: ${CUST.p}`:"* Name: \n* Mobile: "}\n* Piece: ${tr(it.name)}\n${$("#dpanel")&&+$("#dpanel").dataset.n?`* Design no.: ${$("#dpanel").dataset.n}\n`:""}* Add-on: ${dAdd()[1]}\n* Quantity (50 or more): ${$("#dpanel")?$("#dpanel").dataset.q:""}\n* Occasion / date: `:`مرحبًا RAX3D 👋\n\nأرغب بطلب توزيعات:\n\n${CUST?`* الاسم: ${CUST.n}\n* الجوال: ${CUST.p}`:"* الاسم: \n* الجوال: "}\n* القطعة: ${it.name}\n${$("#dpanel")&&+$("#dpanel").dataset.n?`* رقم التصميم: ${$("#dpanel").dataset.n}\n`:""}* الإضافة: ${dAdd()[2]}\n* العدد (50 حبة فأكثر): ${$("#dpanel")?$("#dpanel").dataset.q:""}\n* المناسبة وموعدها: `);pickChannel(false);return}
 if(t.dataset.edit){go({v:"edit",id:t.dataset.edit,...(RC()?{r:1}:{})});return}
 if(t.dataset.pol)openPol(t.dataset.pol);else if(t.id==="pclose"||t.id==="pok")$("#pbg").hidden=true;
 else if(t.hasAttribute("data-shop")){const h=document.getElementById("newHd");if(h)h.scrollIntoView({behavior:"smooth",block:"start"})}});
document.getElementById("pbg").addEventListener("click",e=>{if(e.target.id==="pbg")e.target.hidden=true});
document.getElementById("rbg").addEventListener("click",e=>{if(e.target.id==="rbg")e.target.hidden=true});
/* ---------- send order: copy the message, then show the steps and open Instagram ---------- */
var LASTCP={t:"",at:0};function copyText(s){LASTCP={t:s,at:Date.now()};const old=()=>{const ta=document.createElement("textarea");ta.value=s;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(_){}ta.remove();return Promise.resolve()};
 try{if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s).catch(old)}catch(_){}   /* if the browser refuses the modern copy, fall back instead of leaving an unhandled error */
 return old()}
document.addEventListener("click",e=>{const t=e.target.closest("button,a");if(!t)return;
 if(t.id==="sendBtn"&&cart.length){REDEEM=null;{const c=document.getElementById("delChk");DELIV=!!(c&&c.checked)}const m=msg();copyText(m);   /* owner 12-02: straight to WhatsApp with the order already in the message box (also copied as a backup); no instruction sheet. A customer with 1000+ points still sees the points offer first */
  if(CUST&&PTS!=null&&PTS>=1000){PCH=waUrl(m);openPtsOffer()}else window.open(waUrl(m),"_blank","noopener")}
 else if(t.id==="sclose")$("#sbg").hidden=true;
 else if(t.id==="rclose"){$("#rbg").hidden=true}
 else if(t.hasAttribute("data-pnone")||t.dataset.predeem!==undefined){const k=t.dataset.predeem;if(k===undefined)REDEEM=null;else{const[kind,n]=k.split(":");const nn=+n;REDEEM=kind==="ship"?{ar:"توصيل مجاني (3000 نقطة)",en:"free delivery (3000 points)",ship:1}:kind==="free"?{ar:"قطعة مجانية بقيمة حتى 250 ريال (5000 نقطة)",en:"a free piece worth up to 250 SAR (5000 points)"}:{ar:`خصم ${nn*10} ريال (${nn*1000} نقطة)`,en:`${nn*10} SAR off (${nn*1000} points)`}}
  $("#rbg").hidden=true;copyText(msg());const h=PCH;PCH=null;if(h)window.open(waUrl(msg()),"_blank","noopener");$("#sbg").hidden=true}
 else if(t.id==="sgo"){copyText(msg());t.href=waUrl(msg());setTimeout(()=>{$("#sbg").hidden=true},400)}
 else if(t.id==="cclose")$("#cbg").hidden=true;
 else if(t.id==="cig"||t.id==="ctt"||t.id==="cwa"){setTimeout(()=>{$("#cbg").hidden=true},400)}});
/* loyalty: after the visitor picks Instagram/TikTok, offer to use points when the balance allows */
let PCH=null;
document.addEventListener("click",e=>{const a=e.target.closest("#sgo");if(!a)return;
 if(CUST&&PTS!=null&&PTS>=1000){e.preventDefault();PCH=a.href;openPtsOffer()}},true);
function openPtsOffer(){const L=LANG==="en",k=Math.min(Math.floor(PTS/1000),5);
 $("#rt").textContent=L?"Use your points? ⭐":"تبي تستخدم نقاطك؟ ⭐";
 $("#rn").textContent=L?`Your balance is ${PTS} points. Choose how to use them with this order, or continue without.`:`رصيدك ${PTS} نقطة. اختر كيف تستخدمها مع هذا الطلب، أو كمّل بدونها.`;
 let h="";for(let n=1;n<=k;n++)h+=`<button type="button" class="btn gold" data-predeem="disc:${n}" style="margin-top:8px">${L?`${n*10} SAR off (${n*1000} points)`:`خصم ${n*10} ريال (${n*1000} نقطة)`}</button>`;
 if(DELIV&&PTS>=3000)h+=`<button type="button" class="btn gold" data-predeem="ship:1" style="margin-top:8px">${L?"Free delivery (3000 points)":"توصيل مجاني (3000 نقطة)"}</button>`;
 if(PTS>=5000)h+=`<button type="button" class="btn gold" data-predeem="free:1" style="margin-top:8px">${L?"Free piece worth up to 250 SAR (5000 points)":"قطعة مجانية بقيمة حتى 250 ريال (5000 نقطة)"}</button>`;
 $("#popts").innerHTML=h;$("#rbg").hidden=false}
/* WhatsApp is the contact channel (owner 11-26); Instagram and TikTok stay only for following us */
const WA_NUM="966555681402",WA_DISP="+966 55 568 1402";function waUrl(t){return"https://wa.me/"+WA_NUM+(t?"?text="+encodeURIComponent(t):"")}
function pickChannel(follow){const L=LANG==="en",fresh=!follow&&LASTCP.t&&Date.now()-LASTCP.at<4000;
 $("#ct").textContent=follow?(L?"Follow us on":"تابعنا على"):(L?"Message us on":"راسلنا عن طريق");
 const wa=$("#cwa"),ig=$("#cig"),tt=$("#ctt");
 wa.href=follow?waUrl(L?"Hello RAX3D 👋 I followed you, here is my follow screenshot:":"السلام عليكم RAX3D 👋 تابعتكم، وهذي صورة المتابعة:"):waUrl(fresh?LASTCP.t:"");
 wa.textContent=follow?(L?"Send follow screenshot (WhatsApp)":"أرسل صورة المتابعة (واتساب)"):(L?"WhatsApp":"واتساب");
 ig.href="https://www.instagram.com/rax3d.sa/";tt.href="https://www.tiktok.com/@rax3d.sa";
 ig.textContent=L?"Instagram":"انستقرام";tt.textContent=L?"TikTok":"تيك توك";
 ig.style.display=tt.style.display=follow?"":"none";
 wa.style.marginTop=follow?"8px":"";
 $("#cnote").textContent=fresh?(L?"Your message is copied too, and opens ready in WhatsApp: just tap send.":"نسخنا رسالتك أيضًا، وتنفتح جاهزة في واتساب: اضغط إرسال."):"";
 $("#cbg").hidden=false}
document.addEventListener("click",e=>{const a=e.target.closest("#chat,#promo");if(!a)return;e.preventDefault();
 if(a.id==="chat"&&!cart.length){window.open(waUrl(""),"_blank","noopener");return}
 if(a.id==="chat"){DELIV=false;const m=msg();copyText(m);window.open(waUrl(m),"_blank","noopener");return}   /* owner 12-02: with items in the cart the round chat button opens WhatsApp straight away with the SAME order message as «أرسل الطلب بالخاص» (no channel sheet in between) */
 pickChannel(a.id==="promo")});
/* ---------- install as an app (PWA): one-tap where the browser allows it, otherwise steps written for the visitor's own browser ---------- */
const INST={evt:null,standalone:matchMedia("(display-mode: standalone)").matches||navigator.standalone===true};
/* inside the installed app the footer cell shows the install how-to instead of the install link (the big home button is gone there) */
if(INST.standalone)document.querySelectorAll(".flinks [data-inst]").forEach(x=>{x.textContent="شاهد شرح تحميل التطبيق"});
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const AND=/Android/.test(UA),MAC=/Macintosh/.test(UA)&&!IOS,WIN=/Windows/.test(UA);
const BR=/Edg\//.test(UA)?"edge":/SamsungBrowser/.test(UA)?"samsung":/CriOS|Chrome\//.test(UA)?"chrome":/FxiOS|Firefox/.test(UA)?"firefox":/Safari/.test(UA)?"safari":"other";
const SH='<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',DOTS='<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';

addEventListener("beforeinstallprompt",e=>{e.preventDefault();INST.evt=e});
addEventListener("appinstalled",()=>{INST.evt=null;showInstalled()});
const where=()=>IOS||AND?"على الشاشة الرئيسية لجوالك":MAC?"في الـ Dock وفي مجلد التطبيقات":WIN?"على سطح المكتب وفي قائمة ابدأ":"بين تطبيقات جهازك";
function stepsFor(){const s=[];
 if(IOS){
  if(BR==="safari"){s.push(`اضغط زر المشاركة <span class="k">${SH} مشاركة</span> أسفل الشاشة (أو أعلاها في الآيباد).`);}
  else s.push(`اضغط زر المشاركة <span class="k">${SH}</span> في شريط المتصفح.`);
  s.push(`انزل في القائمة واختر <span class="k">إضافة إلى الشاشة الرئيسية</span>.`);
  s.push(`اضغط <span class="k">إضافة</span> فوق على اليمين.`);
 }else if(AND){
  s.push(`اضغط القائمة <span class="k">${DOTS}</span> في أعلى المتصفح.`);
  s.push(`اختر <span class="k">تثبيت التطبيق</span> أو <span class="k">إضافة إلى الشاشة الرئيسية</span>.`);
  s.push(`اضغط <span class="k">تثبيت</span> للتأكيد.`);
 }else if(MAC&&BR==="safari"){
  s.push(`من شريط القوائم فوق اختر <span class="k">ملف</span> (File).`);
  s.push(`اختر <span class="k">إضافة إلى Dock</span> (Add to Dock).`);
  s.push(`اضغط <span class="k">إضافة</span>.`);
 }else if(BR==="chrome"||BR==="edge"){
  s.push(`اضغط القائمة <span class="k">${DOTS}</span> في أعلى المتصفح (أو أيقونة التثبيت <span class="k">⊕</span> في طرف شريط العنوان).`);
  s.push(`اختر <span class="k">${BR==="edge"?"التطبيقات ← تثبيت هذا الموقع كتطبيق":"إرسال وحفظ ومشاركة ← تثبيت الصفحة كتطبيق"}</span>.`);
  s.push(`اضغط <span class="k">تثبيت</span>.`);
 }else{
  s.push(`متصفحك الحالي ما يدعم تثبيت التطبيقات.`);
  s.push(`افتح هذا الرابط في <b>Chrome</b> أو <b>Edge</b> (أو <b>Safari</b> في الآيفون)، وارجع لهذا الزر.`);
 }
 return s}
const IVT=k=>{const x=k+(LANG==="en"?"-en":"");return `<video id="ivv" controls playsinline preload="none" poster="help/install-${x}-poster.jpg" src="help/install-${x}.mp4" width="360" height="640"></video>`};
function ivid(){const k=IOS?"ios":"android";return `<div class="ivid"><div class="ivt"><button type="button" data-iv="ios" aria-pressed="${k==="ios"}">آيفون</button><button type="button" data-iv="android" aria-pressed="${k==="android"}">أندرويد</button></div><div id="ivbox">${IVT(k)}</div><p class="inote">شاهد الشرح بالفيديو (رسم توضيحي مولّد بالحاسوب، يختلف شكل الأزرار قليلًا بين الأجهزة).</p></div>`}
function openInstall(){const b=$("#ibody");
 if(INST.standalone){b.innerHTML=`<p>أنت فاتح التطبيق حالياً ✓ وهذا شرح التحميل لمن تحب تشاركه معه:</p>${ivid()}<button type="button" class="btn gold" id="iok">تمام</button>`}
 else if(INST.evt){b.innerHTML=`<p>بضغطة وحدة نثبت لك تطبيق RAX3D ${where()}، ويفتح مثل أي برنامج بدون متصفح.</p><button type="button" class="btn gold" id="igo">ثبّت التطبيق الحين</button><p class="inote">جهازك يعرض عليك نافذة صغيرة، اضغط فيها «تثبيت».</p>${ivid()}`}
 else{b.innerHTML=`<p>نضيف لك تطبيق RAX3D ${where()} بثلاث خطوات:</p><ol class="ist">${stepsFor().map(x=>`<li><span>${x}</span></li>`).join("")}</ol><p class="inote">التطبيق مجاني وخفيف، ما يحتاج متجر تطبيقات ولا يطلب أي صلاحيات.</p><button type="button" class="btn gold" id="iok">تمام</button>${ivid()}`}
 $("#ibg").hidden=false}
function showInstalled(){$("#ibody").innerHTML=`<div class="idone">✅</div><h3 style="text-align:center">تم تحميل التطبيق</h3>
 <p>لقيته ${where()} باسم <b>RAX3D</b> وبهذا الشعار:</p><p style="text-align:center"><img src="icon-192.png" alt="" width="64" height="64" style="border-radius:16px"></p>
 <ol class="ist"><li><span>جهازك أضاف أيقونة التطبيق ${where()}.</span></li><li><span>اضغطها في أي وقت ويفتح لك المتجر مباشرة كتطبيق مستقل.</span></li><li><span>تبي تحذفه؟ احذف الأيقونة مثل أي تطبيق.</span></li></ol>
 <button type="button" class="btn gold" id="iok">تمام</button>`;$("#ibg").hidden=false;document.querySelectorAll("[data-inst]").forEach(x=>x.remove())}
document.addEventListener("click",async e=>{const t=e.target.closest("button");if(!t)return;
 if(t.hasAttribute("data-inst")){closeDrawer();openInstall()}
 else if(t.hasAttribute("data-iv")){const k=t.getAttribute("data-iv");document.querySelectorAll("[data-iv]").forEach(x=>x.setAttribute("aria-pressed",x===t));$("#ivbox").innerHTML=IVT(k)}
 else if(t.id==="iclose"||t.id==="iok"){$("#ibg").hidden=true;const v=$("#ivv");if(v)v.pause()}
 else if(t.id==="igo"&&INST.evt){const ev=INST.evt;INST.evt=null;ev.prompt();const r=await ev.userChoice.catch(()=>null);if(r&&r.outcome==="accepted")showInstalled();else $("#ibg").hidden=true}});
document.getElementById("ibg").addEventListener("click",e=>{if(e.target.id==="ibg")e.target.hidden=true});
if("serviceWorker" in navigator){const had=!!navigator.serviceWorker.controller;let rl=0;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!rl){rl=1;location.reload()}});addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>r.update()).catch(()=>{}))}
/* ---------- language: Arabic (default) / English. Arabic text stays in the code; in English mode every rendered
   text node and label is swapped through EN (exact phrases) and RX (phrases with numbers). Numbers are Western everywhere. ---------- */
const EN={"مزهرية حرف R باسم RUBY":"R Letter Vase with the Name RUBY","مزهرية حرف R كبير باسم RUBY على القاعدة، بحوض خلفي للزهور، قطعة واحدة":"A big letter R vase with the name RUBY on the base and a trough behind for flowers, printed in one piece","وعاء الفستق بصينية وغطاء":"Pistachio Bowl with Shell Tray & Lid","وعاء تقديم بثلاث خانات للمكسرات مع حاوية للقشور وغطاء، للضيافة والجلسات":"A serving bowl with three nut sections, a shell catcher and a lid, for hosting and gatherings","بطاقة العيدية":"Eid Money Card","بطاقة تحمل العيدية بتصميمين لتوزيعات العيد، ابتداءً من 50 حبة":"A card that holds the Eidiyah cash, in two designs for Eid giveaways, starting from 50 pieces","غطاء PS5 WASTED":"PS5 WASTED Cover","غطاء جانبي لجهاز PS5 بنقش WASTED بحروف حمراء على إطار أسود، بنسختين: بقارئ الأقراص أو الرقمية":"Side cover for a PS5 with the WASTED lettering in red on a black frame, in two editions: disc drive or digital","النسخة":"Edition","النسخة الرقمية":"Digital Edition","بقارئ الأقراص":"Disc Edition","158×70 مم":"158×70 mm","204×85 مم":"204×85 mm","غطاء PS5 WASTED (بقارئ الأقراص)":"PS5 WASTED Cover (Disc Edition)","غطاء PS5 WASTED (النسخة الرقمية)":"PS5 WASTED Cover (Digital Edition)","غطاء جانبي لجهاز PS5 بنقش WASTED بحروف حمراء على إطار أسود، لنسخة القارئ":"A side cover for the PS5 with a WASTED lettering in red on a black frame, for the disc edition","غطاء جانبي لجهاز PS5 بنقش WASTED بحروف حمراء على إطار أسود، للنسخة الرقمية":"A side cover for the PS5 with a WASTED lettering in red on a black frame, for the digital edition","خاتم الفانوس":"Lantern Ring","خاتم مجسّم بشعار الفانوس، للهواة والهدايا":"A 3D ring with a lantern emblem, for fans and gifts","سبينر الخفاش":"Bat Fidget Spinner","سبينر بتصميم الخفاش بمحمل مدمج، يدور مباشرة بعد الطباعة":"A batarang-shaped spinner with a built-in bearing that spins straight after printing","التخفيضات":"Sale","السعودية خط أحمر":"Saudi Red Line","خمسة تصاميم وطنية مجسمة للتوزيعات، ابتداءً من 50 حبة":"Five 3D national designs for giveaways, starting from 50 pieces","البطة الكول":"Cool Duck","بطة بنظارة وقبعة للتوزيعات والمناسبات، ابتداءً من 50 حبة":"Duck with sunglasses and a cap for giveaways and events, starting from 50 pieces","التوزيعات":"Giveaways","توزيعات لمناسبتك":"Giveaways for your event","ابتداءً من 50 حبة · بالخاص":"Starting from 50 pieces · by message","اطلب التوزيعات بالخاص":"Order giveaways by message","توزيعات ابتداءً من 50 حبة، والسعر والمدة نتفق عليهما بالخاص حسب العدد.":"Giveaways starting from 50 pieces; price and time are agreed by message based on the quantity.","السعر بالخاص":"Price by message","قاطعة كوكيز مجنّحة":"Winged Cookie Cutter","قاطعة عجين بشعار مجنّح تطبعه بارزًا على كل كوكيز، للضيافة والهدايا":"Dough cutter with a winged emblem embossed on every cookie, for hosting and gifts","216 مم":"216 mm","135 مم":"135 mm","علبة تخزين البطاريات":"Battery Storage Box","علبة بغطاء ومفصلات تنطبع قطعة واحدة، تتسع لـ18 بطارية AA و12 بطارية AAA وبطاريتين زر، للمكتب والمنزل":"A hinged one-piece battery box that holds 18 AA, 12 AAA and 2 button batteries, for the desk and the home","🤝 فيه سعر جملة: طلبات الجملة تتم بالخاص، عربون 25% من قيمة الطلب ومدة التجهيز حسب الطلب والعدد. أرسل الطلب بالخاص ونتواصل معك.":"🤝 Your order has a wholesale price: wholesale orders go by message, with a 25% deposit of the order value and a preparation time that depends on the order and quantity. Send the order by message and we will contact you.","+ الطلب الخاص (سعره يتحدد بالخاص)":"+ the special order (price confirmed by message)","السعر: يتحدد بالخاص (ألوان متعددة)":"Price: confirmed by message (mixed colours)","🎨 ألوان مختلفة للقطع (طلب خاص)":"🎨 Different colours for the parts (special order)","اختر الألوان اللي تبيها، واكتب أي جزء بأي لون. سعر الألوان المتعددة يختلف عن السعر المعروض، ونتواصل معك بالخاص لتأكيد السعر والتفاصيل.":"Pick the colours you want and say which part gets which. The price for mixed colours differs from the listed price; we contact you by message to confirm the price and details.","الألوان المختارة:":"Selected colours:","مثال: الغطاء أسود والباقي أبيض":"Example: black lid, everything else white","اختر لونًا واحدًا على الأقل للألوان المختلفة، أو أغلق الخيار":"Pick at least one colour, or close the option","الحد الأقصى 6 ألوان":"Up to 6 colours","ألوان متعددة":"Multiple colours","🎨 فيه طلب خاص (ألوان مختلفة): سعره يختلف عن السعر المعروض. أرسل الطلب بالخاص ونتواصل معك لتأكيد السعر والتفاصيل.":"🎨 Your order has a special request (mixed colours): its price differs from the listed price. Send the order by message and we will contact you to confirm the price and details.","💡 تقدر تغيّر الأجزاء أو الكتابات بلون مختلف: اختر «ألوان مختلفة للقطع» تحت.":"💡 You can change parts or lettering to a different colour: use \"Different colours for the parts\" below.","بعد طلبك بالدفع عند الاستلام نتواصل معك للتنسيق على مكان الاستلام وموعده.":"After you place a cash-on-delivery order we contact you to arrange the pickup place and time.","صينية مجنّحة لحفظ الأغراض":"Winged Catch-All Tray","صينية بتصميم مجنّح، لحفظ المفاتيح والمحفظة والعملات والسماعات":"Winged tray for keys, wallet, coins and earbuds","مجسم الدراجين المتحرك":"Articulated Rider Buddy","مجسم بأرجل متحركة، يُطبع جاهزًا بدون تركيب، هدية ظريفة للمكتب أو السيارة":"Figure with movable legs, printed ready with no assembly, a fun gift for a desk or car","ساعة جدارية لعشاق الدراجات":"Wall Clock for Motorcycle Fans","ساعة جدارية بشعار ثلاثي الأبعاد، عرضها 25 سم ومعها ميكانيزم الساعة، لغرف المحبين والمرآب":"Wall clock with a 3D emblem, 25 cm wide, with the clock mechanism, for fans' rooms and garages","تقدر تغيّر الأجزاء أو الكتابات بلون مختلف: اذكر ذلك في خانة «تفاصيل إضافية قبل الطباعة» تحت.":"You can change parts or lettering to a different colour: mention it in the \"Extra details before printing\" box below.","تفاصيل إضافية قبل الطباعة":"Extra details before printing","كوب تيكي بالوجه":"Face Tiki Mug","كوب تيكي بوجه مميز، يتسع لكوب بلاستيك 9 أونس يوضع بداخله، للديكور والضيافة":"Tiki mug with a distinctive face. A 9 oz plastic cup sits inside it, for decor and hosting","لون الغطاء العلوي":"Lampshade colour","لون الغطاء العلوي: ":"Lampshade colour: ","لون الغطاء يظهر في المعاينة ثلاثية الأبعاد 🧊":"The shade colour shows in the 3D preview 🧊","قناع اليقطين":"Pumpkin mask","قناع يقطين مرعب للهالوين، للارتداء أو التعليق":"Scary Halloween pumpkin mask, wearable or wall-hung","مقاس L":"Size L","مقاس M":"Size M","مقاس S":"Size S","المقاس":"Size","210 مم":"210 mm","183 مم":"183 mm","157 مم":"157 mm","نيقوشيتر لأومني دريبر xBloom":"Negotiator for xBloom Omni Dripper","نيقوشيتر لأومني دريبر xBloom (تصميم 1)":"Negotiator for xBloom Omni Dripper (Design 1)","نيقوشيتر لأومني دريبر xBloom (تصميم 2)":"Negotiator for xBloom Omni Dripper (Design 2)","تصميم 1":"Design 1","تصميم 2":"Design 2","54 مم":"54 mm","79 مم":"79 mm","التصميم":"Design","اكتب حروفك على القرص العلوي (اختياري، حتى 3 حروف)":"Add your letters on top (optional, up to 3)","مثال: KOJ":"e.g. KOJ","لون الحروف":"Letters colour","الحروف الإنجليزية الكبيرة فقط. تُطبع غائرة ومعبّأة بلون مختلف عن القطعة.":"English capital letters only. Printed engraved and filled in a colour different from the piece.","إضافة كتابة حروف":"Letters on top","إضافة زهور طبيعية":"Natural flowers add-on","إضافة زهور اصطناعية":"Artificial flowers add-on","اختر لونًا مختلفًا عن لون القطعة ليظهر الحرف.":"Pick a colour different from the piece so the letters show.","طقم 3 مقابض ريترو xBloom Studio":"Set of 3 Retro Knobs for xBloom Studio","طقم حامل وكوب جانبي مع غطاء xBloom":"xBloom Holder and Side Cup Set with Lid","لوحة تشيل الجدارية":"Chill Wall Panel","لوحة جدارية بأربعة ألوان، كلمة CHILL بلونك، للغرفة أو المكتب":"Four-colour wall panel, with the CHILL word in the colour you choose, for a room or a desk","كوب أقلام الأبطال":"Heroes Pen Holder","كوب أقلام بشعار بطل خارق، يرتّب مكتبك وهدية لمحبي الأبطال":"Pen holder with a superhero emblem, keeps your desk tidy and makes a gift for superhero fans","كوب الجمجمة الصارخة":"Screaming Skull Mug","كوب بوجه جمجمة وزخارف، للديكور أو حفظ الأقلام":"Mug with a skull face and ornaments, for decor or holding pens","RAX3D متجر سعودي للطباعة ثلاثية الأبعاد (طباعة 3D): مزهريات وديكور للمنزل والمكتب، هدايا مميزة وكؤوس، ميداليات مفاتيح، صفارات، وإكسسوارات قهوة xBloom. تختار القطعة واللون والمقاس، وتشوفها ثلاثية الأبعاد قبل الطلب، ونطبعها لك حسب الطلب. نقبل الطلبات بالقطعة وبالجملة للمحلات والتوزيعات.":"RAX3D is a Saudi 3D printing shop: vases and decor for home and office, distinctive gifts and trophies, key chains, whistles and xBloom coffee accessories. You pick the piece, colour and size, see it in 3D before ordering, and we print it for you on demand. We accept orders by the piece and wholesale for shops and giveaways.","أكمل طلبك":"Complete your order","ادفع أونلاين (مدى، Apple Pay)، أو اطلب بالدفع عند الاستلام، أو أرسل الطلب بالخاص على واتساب.":"Pay online (mada, Apple Pay), order with cash on delivery, or send the order by DM on WhatsApp.","نتواصل معك بتأكيد الطلب وموعد التجهيز.":"We'll contact you to confirm your order and ready date.","نتواصل معك بتأكيد الطلب. التجهيز من 3 إلى 7 أيام، وطلبات الجملة مدتها حسب الطلب والعدد ونتواصل معك بالخاص لتحديدها.":"We contact you to confirm your order. Preparation takes 3 to 7 days; for wholesale orders the time depends on the order and quantity, and we contact you by message to agree it.","🔒 دفع آمن بمدى و Apple Pay":"🔒 Secure payment with mada and Apple Pay","💵 الدفع عند الاستلام متاح":"💵 Cash on delivery available","🔁 استبدال مجاني خلال 3 أيام لو فيها عيب":"🔁 Free replacement within 3 days if it arrives defective","ما طرق الدفع؟":"What payment methods are there?","التسليم نتفق عليه معك قبل الطباعة.":"We agree delivery with you before printing.","ادفع الحين · مدى · Apple Pay":"Pay now · mada · Apple Pay","اطلب والدفع عند الاستلام":"Order & pay on delivery","الدفع الإلكتروني":"Online payment","الدفع عند الاستلام":"Cash on delivery","متابعة للدفع":"Continue to payment","تأكيد الطلب":"Confirm order","الدفع عبر ميسر (مدى، البطاقات، Apple Pay). ما نحفظ بيانات بطاقتك.":"Payment via Moyasar (mada, cards, Apple Pay). We never store your card details.","تدفع المبلغ كاش أو شبكة عند استلام الطلب. نتواصل معك لتأكيد التجهيز وموعد الاستلام.":"You pay cash or by card when you receive the order. We'll contact you to confirm preparation and the pickup time.","تأكد من الاسم والجوال.":"Please check your name and mobile number.","الطلبات الكبيرة ما تمشي بالدفع عند الاستلام، ادفع أونلاين أو أرسل الطلب بالخاص.":"Large orders can't use cash on delivery. Pay online or send the order by DM.","جاري إرسال طلبك…":"Sending your order…","عبّي الاسم والجوال (05xxxxxxxx).":"Enter your name and mobile (05xxxxxxxx).","ما تم إرسال الطلب، جرّب مرة ثانية أو أرسله بالخاص.":"The order was not sent. Try again or send it by DM.","ما فيه اتصال، جرّب مرة ثانية.":"No connection, please try again.","وصلت للحد اليومي لطلبات الدفع عند الاستلام. تواصل معنا بالخاص.":"You've reached the daily limit for cash-on-delivery orders. Please DM us.","وصلنا طلبك ✓":"We got your order ✓","تم الدفع ✓":"Payment received ✓","جاري تأكيد طلبك…":"Confirming your order…",". بنتواصل معك لتأكيد التجهيز وموعد الاستلام، وتدفع عند الاستلام.":". We'll contact you to confirm preparation and the pickup time. You pay on pickup.","تبي تستخدم نقاطك؟ ⭐":"Use your points? ⭐","لا، كمّل بدون استخدام النقاط":"No, continue without points","كل 1000 نقطة = خصم 10 ريال":"Every 1000 points = 10 SAR off","3000 نقطة = توصيل مجاني":"3000 points = free delivery","5000 نقطة = قطعة مجانية بقيمة حتى 250 ريال":"5000 points = a free piece worth up to 250 SAR","تنتهي كل نقطة بعد 12 شهراً من تاريخ كسبها":"Each point expires 12 months after it is earned","النقاط لا تُستبدل بمبالغ مالية":"Points cannot be exchanged for cash","نقاط الولاء":"Loyalty points","طباعة ثلاثية الأبعاد في السعودية":"3D printing in Saudi Arabia","سجّل الآن واكسب نقاط ولائك، استبدلها بخصومات وجوائز":"Sign up now and earn loyalty points, redeem them for discounts and prizes","بدون رقم سري، اسمك وجوالك بس ⭐":"No password — just your name and mobile ⭐","لعبة إكس أو":"Tic-Tac-Toe Game","لعبة إكس أو بحجم الجيب، تركيبها بدون غراء":"Pocket-size Tic-Tac-Toe, assembles without glue","كأس البطولة":"Championship Trophy","كأس مجسّم بشعار البطولة على قاعدة":"Trophy with a championship logo on a base","كأس السمكة الأسطورية":"Legendary Fish Trophy","كأس سمكة ذهبية على قاعدة، قطعتان تركّبهما":"Golden fish trophy on a base, two pieces you assemble","تاج الانتصار":"Victory Crown","تاج الانتصار، ديكور أو هدية":"Victory crown, décor or gift","لوحة الفأرين الجدارية":"Mouse Duo Wall Panel","لوحة جدارية بنقش ستنسل، تُثبت بلاصق":"Stencil-pattern wall panel, mounts with adhesive","✦ تابعنا على انستقرام وتيك توك":"✦ Follow us on Instagram and TikTok","تابعنا على انستقرام أو تيك توك واحصل على خصم":"Follow us on Instagram or TikTok and get a discount","راسلنا على واتساب":"Message us on WhatsApp","ننسخ رسالتك تلقائياً وتنفتح جاهزة في واتساب، اضغط إرسال.":"We copy your message automatically and open it ready in WhatsApp, just tap send.","📋 لما تضغط «أرسل الطلب بالخاص» ننسخ رسالة طلبك جاهزة، ونفتح لك محادثتنا في واتساب والرسالة جاهزة.":"📋 When you tap “Send the order by DM” we copy your ready order message and open our WhatsApp chat with it ready to send.","افتح تيك توك":"Open TikTok","انستقرام":"Instagram","تيك توك":"TikTok","راسلنا عن طريق":"Message us on","تابعنا على":"Follow us on","(في تيك توك ادخل حسابنا واضغط":"(On TikTok open our profile and tap","رسالة":"Message","♡ أضف للمفضلة": "♡ Add to favourites", "♥ في المفضلة": "♥ In favourites", "🔗 شارك": "🔗 Share", "📋 انسخ الرابط": "📋 Copy link", "مفضلتي": "My favourites", "❤️ مفضلتي": "❤️ My favourites", "تم نسخ الرابط ✓": "Link copied ✓", "تعذّر النسخ": "Could not copy", "انضافت للمفضلة ♥": "Added to favourites ♥", "انحذفت من المفضلة": "Removed from favourites", "سجّل الدخول عشان تحفظ مفضلتك": "Sign in to save your favourites", "ما أضفت شي للمفضلة للحين. اضغط ♡ على أي قطعة تعجبك.": "No favourites yet. Tap ♡ on any piece you like.", "حرف باسمك": "Your Name Letter", "حرف مع اسمك وقلوب وزهرة، والاسم حسب طلبك": "Letter with your name, hearts and a flower. Name as you like", "(أو": "(or", "X — العرض": "X — Width", "Y — العمق (الطول)": "Y — Depth (length)", "Z — الارتفاع": "Z — Height", "، وأرسل صورة المتابعة لنا على واتساب، وخذ خصم يحبه قلبك 💛": ", send us your follow screenshot on WhatsApp, and get a discount you'll love 💛", "✦ تابعنا على انستقرام": "✦ Follow us on Instagram", "✦ متابعتك تفرق معنا، وخصمك جاهز بمجرد ما توصلنا صورة المتابعة 🎁": "✦ Your follow means a lot — your discount is ready as soon as we get your follow screenshot 🎁", "اللون الأساسي": "Original colour", "أبيض": "White", "أسود": "Black", "رمادي": "Grey", "أحمر": "Red", "برتقالي": "Orange", "أصفر": "Yellow", "أخضر": "Green", "أزرق": "Blue", "بنفسجي": "Purple", "وردي": "Pink", "ذهبي": "Gold", "أخرى": "Other", "أرسل الطلب بالخاص": "Send the order by DM", "أسفل الشاشة (أو أعلاها في الآيباد).": "at the bottom of the screen (or the top on iPad).", "أضف للطلب": "Add to order", "أو": "or", "أُضيفت للطلب ✓": "Added to order ✓", "إرسال وحفظ ومشاركة ← تثبيت الصفحة كتطبيق": "Cast, save and share → Install page as app", "إضافة": "Add", "إضافة إلى Dock": "Add to Dock", "إضافة إلى الشاشة الرئيسية": "Add to Home Screen", "إغلاق": "Close", "إكسسوار مكينة xBloom": "xBloom machine accessory", "إنقاص": "Decrease", "زيادة": "Increase", "اختر": "Choose", "اختر القسم، ثم القطعة واللون والعدد. سعر الجملة: 12 حبة من نفس القطعة إذا وزنها أقل من 100 غرام، و6 حبات إذا وزنها 100 غرام أو أكثر.": "Pick a section, then the piece, colour and quantity. Wholesale price: 12 pcs of the same piece if it weighs under 100 g, or 6 pcs if it weighs 100 g or more.", "اختر قطعتك، ونطبعها باللون اللي تحبه": "Pick your piece — we print it in the colour you love", "اسحب بإصبعك لتدوير القطعة، وقرّب بإصبعين": "Drag to rotate, pinch to zoom", "اضغط": "Tap", "اضغط القائمة": "Tap the menu", "اضغط زر المشاركة": "Tap the Share button", "اضغطها في أي وقت ويفتح لك المتجر مباشرة كتطبيق مستقل.": "Tap it any time and the store opens straight away as its own app.", "اعتمد هذا اللون": "Use this colour", "افتح هذا الرابط في": "Open this link in", "اكتب المقاس اللي تبيه بالمليمتر": "Type the size you want in millimetres", "اكتب طلبك، مثلاً: أبيها تعليقة، أو حجم أكبر، أو اسم عليها": "Write your request, e.g. add a hanger, a bigger size, or a name on it", "الأقسام": "Sections", "الارتفاع": "Height", "العرض": "Width", "العمق / الطول": "Depth / length", "البطات": "Ducks", "البطة الدرامية": "Drama Duck", "البطة الرايقة": "Chill Duck", "البطة الطايرة": "Flying Duck", "البطة الكيوت": "Cute Duck", "البطة المصدومة": "Shocked Duck", "بطة اليوغا": "Yoga Duck", "التحويل إلى السنتيمتر": "Converting to centimetres", "التطبيق مجاني وخفيف، ما يحتاج متجر تطبيقات ولا يطلب أي صلاحيات.": "The app is free and light — no app store needed and it asks for no permissions.", "التطبيقات ← تثبيت هذا الموقع كتطبيق": "Apps → Install this site as an app", "الحكماء الثلاثة": "Three Wise Monkeys", "الحكماء الثلاثة، بالأقنعة": "Three Wise Monkeys, masked", "الحكماء الثلاثة، تجريدي": "Three Wise Monkeys, abstract", "الرئيسية": "Home", "الصفارات": "Whistles", "الصفحة التالية": "Next page", "الصفحة السابقة": "Previous page", "الصور لقطع مطبوعة عندنا. اختر اللون وشوف القطعة تتلوّن قبل ما تطلب.": "Photos are of pieces we printed. Pick a colour and see the piece change before you order.", "العدد": "Quantity", "العميل ما يشوف هذا القسم": "Customers don't see this section", "اللون:": "Colour:", "المحور": "Axis", "المقاسات الأصلية": "Original size", "الوزن:": "Weight:", "الوزن: يُضاف قريباً": "Weight: coming soon", "يُضاف قريباً": "Coming soon", "انزل في القائمة واختر": "Scroll down the menu and choose", "انسخ الطلب فقط": "Just copy the order", "بالسنتيمتر": "In cm", "بالمليمتر": "In mm", "تابعنا على انستقرام واحصل على خصم": "Follow us on Instagram and get a discount", "تبي تحذفه؟ احذف الأيقونة مثل أي تطبيق.": "Want to remove it? Delete the icon like any app.", "تبي مقاس مختلف؟": "Want a different size?", "تثبيت": "Install", "تثبيت التطبيق": "Install app", "تصفح القطع": "Browse pieces", "تطبيق RAX3D": "RAX3D app", "تعديل المقاس": "Change size", "تعليقة سيارة أو ديكور طبلون": "Car hanger or dashboard décor", "تم تحميل التطبيق": "App installed", "تمام": "OK", "جاري تحميل المجسم…": "Loading the model…", "حافظ على النسبة": "Keep proportions", "حامل العلب الأسطوانية مع صينية": "Tube-chip holder with tray", "حامل علبة الشيبس": "Chips can holder", "حامل مع صينية لعلب الشيبس الأسطوانية": "Holder with tray for tube-shaped chip cans", "حامل مع صينية، والعبارة حسب طلبك": "Holder with tray, text of your choice", "حذف": "Remove", "حمّل التطبيق": "Get the app", "حمّل تطبيق RAX3D على جهازك": "Get the RAX3D app on your device", "ديكور": "Décor", "ديكور مكتب أو رف": "Desk or shelf décor", "راسلنا على واتساب": "Message us on WhatsApp", "رجّع المقاس الأصلي": "Reset to original size", "ركن القهوة": "Coffee corner", "ستاند xBloom بـ 7 فتحات": "xBloom 7-slot stand", "سعر الجملة مفعّل لهذه القطعة ✓": "Wholesale price applied to this piece ✓", "سناك": "Snacks", "شعار RAX3D": "RAX3D logo", "شوفها بلونك": "See it in your colour", "شوفها ثلاثي الأبعاد بلونك": "See it in 3D in your colour", "صحن صغير للشيبس": "Small chips dish", "صحون الشيبس": "Chips dishes", "صفارة": "Whistle", "صفارة البط": "Duck whistle", "صفارة الجبن": "Cheese whistle", "صفارة الجمجمة": "Skull whistle", "صفارة العصفور": "Bird whistle", "صفارة الناي": "Flute whistle", "صفارة بصوت البط": "Whistle that sounds like a duck", "صفارة بصوت العصفور": "Whistle that sounds like a bird", "صفارة بصوت قوي": "Loud whistle", "صفارة مائية: ماء قليل وانفخ فتسمع التغريد": "Water whistle: add a little water and blow to hear the chirping", "صفارة متعددة النغمات": "Multi-tone whistle", "طلبي": "My order", "غرام": "g", "فوق على اليمين.": "at the top right.", "في أعلى المتصفح (أو أيقونة التثبيت": "at the top of the browser (or the install icon", "في أعلى المتصفح.": "at the top of the browser.", "في الآيفون)، وارجع لهذا الزر.": "on iPhone), then come back to this button.", "في طرف شريط العنوان).": "at the end of the address bar).", "قاعدة جوال xBloom": "xBloom phone base", "قاعدة علبة الطحن xBloom": "xBloom grinder cup base", "قاعدة فلاتر xBloom": "xBloom filter base", "هوبر xBloom": "xBloom hopper", "كل 10 مم = 1 سم. مثال لقطعة مقاسها 106 × 102 × 45 مم:": "Every 10 mm = 1 cm. Example for a piece measuring 106 × 102 × 45 mm:", "كل القطع": "All pieces", "وبهذا الشعار:": "with this logo:", "للتأكيد.": "to confirm.", "للمالك فقط": "Owner only", "ما أضفت قطع بعد.": "You haven't added any pieces yet.", "ما انرفع ملف طباعة لهذي القطعة بعد.": "No print file uploaded for this piece yet.", "متصفحك الحالي ما يدعم تثبيت التطبيقات.": "Your current browser doesn't support installing apps.", "مزهرية حلزونية": "Spiral vase", "مزهرية ديكور للورد الصناعي أو المجفف": "Décor vase for artificial or dried flowers", "مشاركة": "Share", "ملف": "File", "مم": "mm", "مم ← سم؟": "mm → cm?", "من شريط القوائم فوق اختر": "From the menu bar at the top choose", "ميداليات": "Keychains", "ميدالية أو ديكور مكتب": "Keychain or desk décor", "ميدالية مفاتيح": "Keychain", "ميدالية مفاتيح وستاند جوال": "Keychain and phone stand", "ميدالية مكينة القهوة": "Coffee machine keychain", "ميدالية وستاند جوال، إطار": "Keychain & phone stand, frame", "ميدالية وستاند جوال، ثلاثي": "Keychain & phone stand, triple", "ميدالية وستاند جوال، مدمج": "Keychain & phone stand, compact", "نفتح لك محادثتنا في واتساب وننسخ طلبك تلقائياً والرسالة جاهزة، اضغط إرسال، ونأكد لك طلبك وموعد التجهيز.": "We open our WhatsApp chat and copy your order automatically, the message is ready: tap send, and we'll confirm your order and ready date.", "هيكل عظمي": "Skeleton", "وقت الطباعة وإعدادات P2S وملف 3MF داخل برنامج الفواتير، ويطلب رمزك.": "Print time, P2S settings and the 3MF file are in the invoicing app, behind your PIN.", "🖨️ فتح ملف الطباعة": "🖨️ Open print file", "أنت فاتح التطبيق حالياً ✓": "You're already using the app ✓", "ثبّت التطبيق الحين": "Install the app now", "جهازك يعرض عليك نافذة صغيرة، اضغط فيها «تثبيت».": "Your device will show a small window — tap “Install” in it.", "تم النسخ، الصقه في الخاص": "Copied — paste it in the DM", "ما قدرنا نحمّل المجسم، جرّب مرة ثانية.": "We couldn't load the model, please try again.", "أقصى مقاس نقدر نطبعه: 255 × 255 × 255 مم (25.5 سم لكل محور).": "The largest size we can print: 255 × 255 × 255 mm (25.5 cm per axis).", "جملة": "Wholesale", "RAX3D | اطلب قطعتك": "RAX3D | Order your piece", "حسابي": "My account", "سجّل باسمك وجوالك بدون رقم سري، ويوصلنا طلبك جاهز باسمك. وكل ريال تشتري فيه يعطيك نقطة ولاء ⭐": "Sign in with your name and mobile — no password. Your order reaches us ready under your name, and every riyal you spend earns you a loyalty point ⭐", "الاسم": "Name", "رقم الجوال": "Mobile number", "حفظ": "Save", "تسجيل الخروج": "Sign out", "بياناتك محفوظة في جهازك فقط، وتنرسل لنا مع طلبك بس.": "Your details stay on your device and are only sent to us with your order.", "سجّل واكسب نقاط": "Sign in & earn points", "الطلب باسم": "Order for", "تعديل": "Edit", "⭐ تنضاف لك نقطة ولاء على كل ريال في هذا الطلب": "⭐ You earn a loyalty point for every riyal of this order", "سجّل واكسب نقاط ولاء ⭐": "Sign in & earn loyalty points ⭐", "اسمك وجوالك بس، بدون رقم سري. كل ريال = نقطة، ويوصلنا طلبك جاهز باسمك.": "Just your name and mobile, no password. 1 riyal = 1 point, and your order reaches us ready under your name.", "سجّل الحين": "Sign in now", "اكتب اسمك.": "Please enter your name.", "اكتب رقم جوال سعودي صحيح يبدأ بـ 05 (10 أرقام).": "Enter a valid Saudi mobile starting with 05 (10 digits).", "مزهرية الموجة": "Wave vase", "مزهرية طويلة للورد الصناعي أو المجفف": "Tall vase for artificial or dried flowers", "مزهرية الأضلاع": "Ribbed vase", "مصباح اللولب": "Spiral lamp", "مصباح الرجل الصغير": "Little man lamp", "مصباح طاولة على شكل رجل جالس بغطاء أسود، مع إضاءة LED": "Table lamp shaped like a seated little man with a black shade, with LED lighting", "مصباح المكعبات": "Cube lamp", "مصباح المكعبات (تصميم 1)": "Cube lamp (Design 1)", "مصباح المكعبات (تصميم 2)": "Cube lamp (Design 2)", "مصباح طاولة من مكعبات معلّقة، مع إضاءة LED": "Floating-cubes table lamp, with LED lighting", "نوع التصميم": "Design type", "🚚 اطلب مع التوصيل (+25 ريال) · نتواصل بالخاص": "🚚 Order with delivery (+25 SAR) · we arrange it privately", "هل يوجد توصيل؟": "Is delivery available?", "الدفع أونلاين يشمل التوصيل برسوم 25 ريال. والدفع عند الاستلام استلام مباشر بدون رسوم. وإن أردت التوصيل مع الطلب بالخاص فاختر «أبغى توصيل» قبل «أرسل الطلب بالخاص»، ونتفق معك على الموقع والموعد.": "Online payment includes delivery for a 25 SAR fee. Cash on delivery is a direct handover with no fee. If you want delivery with a private order, tick “I want delivery” before “Send the order by DM”, and we agree the location and time with you.", "تصميم 1": "Design 1", "تصميم 2": "Design 2", "مكعب · 135 مم": "Cube · 135 mm", "برج · 216 مم": "Tower · 216 mm", "مصباح طاولة بتصميم لولبي، مع إضاءة LED": "Spiral-design table lamp, with LED lighting", "مزهرية صغيرة لوردة أو ورد مجفف": "Small vase for a single or dried flower", "بني": "Brown", "إكسسوارات السيارة": "Car accessories", "إكسسوارات القهوة": "Coffee accessories", "إكسسوارات المكتب": "Office accessories", "الديكور": "Décor", "الإضاءات": "Lighting", "سناك وضيافة": "Snacks & serving", "ألعاب وقيمرز": "Toys & gaming", "قطع مميزة بطباعة ثلاثية الأبعاد": "Unique pieces, 3D printed", "اختر القطعة واللون والمقاس، ونطبعها لك عند الطلب.": "Choose the piece, colour and size — we print it to order.", "تسوّق الآن": "Shop now", "تعذّر التحقق الأمني. جرّب مرة ثانية أو أرسل الطلب بالخاص.": "The security check failed. Try again or send the order by DM.", "ما تم التحقق الأمني. جرّب مرة ثانية أو أرسل الطلب بالخاص.": "The security check was not accepted. Try again or send the order by DM.", "💡 تقدر تغيّر الأجزاء أو الكتابات بلون مختلف: اذكر ذلك في خانة «تفاصيل إضافية قبل الطباعة» تحت.":"💡 You can change parts or lettering to a different colour: mention it in the \"Extra details before printing\" box below.", "الطلبات الكبيرة (أكثر من 500 حبة في السطر الواحد أو أكثر من 40 سطرًا) نرتبها معك بالخاص، استخدم «أرسل الطلب بالخاص» تحت.": "Large orders (over 500 pieces on one line or more than 40 lines) are arranged with you by DM: use “Send the order by DM” below.", "السلة وصلت الحد الأقصى 40 سطرًا، أرسل الطلب بالخاص": "The order is at its 40-line limit, send it by DM", "المفضلة": "Favourites", "تحت. (في تيك توك ادخل حسابنا واضغط": "below. (On TikTok open our profile and tap", "🧊 شوفها 3D واختر اللون وأضفها للطلب": "🧊 View in 3D, pick a colour and add to order", "🎨 اختر اللون والمقاس وأضفها للطلب": "🎨 Pick colour and size, then add to order", "افتح المعاينة": "Open the preview", "اختر اللون والمقاس": "Choose colour and size", "اضغط «اعتمد وأضف للطلب»": "Tap “Confirm and add to order”", "خطوات الإضافة للطلب": "Steps to add to your order", "طريقة الاستلام (إلزامي)": "Handover method (required)", "🚚 توصيل": "🚚 Delivery", "🏪 استلام مباشر": "🏪 Direct pickup", "مجاني، نتفق معك على المكان والموعد": "free; we agree the place and time with you", "اختر طريقة الاستلام: توصيل أو استلام مباشر.": "Choose how you get it: delivery or direct pickup.", "اطلب والدفع عند الاستلام (استلام مباشر)": "Order and pay on pickup (direct handover)", "الدفع عند الاستلام": "Cash on pickup", ". وصلنا طلبك وبنتواصل معك لتأكيد التجهيز والتسليم.": ". We got your order and will contact you to confirm preparation and handover.", "رقم الطلب": "Order number", "التوصيل": "Delivery", "الإجمالي": "Total", "الحالة": "Status", "مدفوع ✓": "Paid ✓", "مدة التجهيز": "Preparation time", "حسب الطلب والعدد (نتواصل معك بالخاص)": "depends on the order and quantity (we contact you by message)", "من 3 إلى 7 أيام": "3 to 7 days", "📋 انسخ تفاصيل الطلب": "📋 Copy order details", "احفظ رقم الطلب أو خذ لقطة شاشة، تحتاجه للمتابعة.": "Keep the order number or take a screenshot; you need it to track your order.", "تم نسخ تفاصيل الطلب": "Order details copied", "سجّل واكسب نقاط ولاء على كل طلب ⭐": "Sign up and earn loyalty points on every order ⭐", "التجهيز: من 3 إلى 7 أيام": "ready in 3 to 7 days", "الجملة بالخاص: عربون 25% والمدة حسب الطلب والعدد": "wholesale by message: 25% deposit, time depends on the order and quantity", "⏱ مدة التجهيز: من 3 إلى 7 أيام": "⏱ Preparation time: 3 to 7 days", "⏱ مدة تجهيز طلب الجملة: حسب الطلب والعدد، ونتواصل معك بالخاص لتحديدها": "⏱ Wholesale preparation time: depends on the order and quantity; we contact you by message to agree it", "لون تختار منها": "colours to choose", "شوف القطعة قبل الطلب": "see it before you order", "نقطة ولاء على كل ريال": "loyalty point per riyal", "الأكثر طلباً": "Most popular", "تسوّق حسب الاستخدام": "Shop by use", "وصل حديثاً": "New arrivals", "كيف أطلب؟": "How to order?", "اختر القطعة": "Pick the piece", "واللون والمقاس والعدد، وأضفها لطلبك.": "its colour, size and quantity, and add it to your order.", "ننسخ رسالتك تلقائياً وتنفتح جاهزة في واتساب، اضغط إرسال.": "We copy your message automatically and open it ready in WhatsApp, just tap send.", "نأكد طلبك": "We confirm your order", "نرد عليك بتأكيد الطلب وموعد التجهيز، والدفع بعد الاتفاق.": "We reply to confirm your order and ready date; you pay once we agree.", "نطبع ونسلّم": "We print & deliver", "تتابع طلبك بكود الطلب في أي وقت.": "Track your order any time with your order code.", "سعر الجملة: 12 حبة من نفس القطعة إذا وزنها أقل من 100 غرام، و6 حبات إذا وزنها 100 غرام أو أكثر.": "Wholesale price: 12 pcs of the same piece if it weighs under 100 g, or 6 pcs if 100 g or more.", "الأسئلة الشائعة": "FAQ", "الاستبدال والاسترجاع": "Returns & exchanges","من نحن": "About us","حمّل التطبيق": "Install the app", "سياسة الخصوصية": "Privacy policy", "متابعة الطلب": "Track your order", "تواصل معنا": "Contact us", "RAX3D · طباعة ثلاثية الأبعاد · السعودية": "RAX3D · 3D printing · Saudi Arabia", "وثيقة العمل الحر:": "Freelance licence:", "🧊 اضغط": "🧊 Tap", "فوق الصورة، وغيّر اللون من الألوان تحت، ولفّ القطعة بإصبعك وشوفها من كل جهة.": "on the photo, change the colour below, and spin the piece with your finger to see every side.", "📋 لما تضغط «أرسل الطلب بالخاص» ننسخ رسالة طلبك جاهزة، ونفتح لك محادثتنا في واتساب والرسالة جاهزة.": "📋 When you tap “Send the order by DM” we copy your ready order message and open our WhatsApp chat with it ready to send.", "اضغط إرسال": "Tap send", "، ونأكد لك طلبك وموعد التجهيز.": ", and we'll confirm your order and ready date.", "تم نسخ طلبك ✓": "Your order is copied ✓", "افتح واتساب": "Open WhatsApp", "تحت.": "below.", "في المحادثة اضغط مطولاً على خانة الكتابة واختر": "In the chat, long-press the message box and choose", "لصق": "Paste", "إرسال": "Send", "كود طلبك:": "Your order code:", "— احتفظ فيه لمتابعة طلبك.": "— keep it to track your order.", "🧊 خصّصها وشوفها ثلاثية الأبعاد": "🧊 Customise it & see it in 3D", "🎨 اختر اللون والمقاس والعدد": "🎨 Choose colour, size & quantity", "ملخص اختيارك": "Your choice", "اعتمد وأضف للطلب": "Confirm & add to order", "🧊 لفّ القطعة بإصبعك وشوفها من كل جهة، واختر اللون من تحت ويتغير عليها مباشرة.": "🧊 Spin the piece with your finger to see every side, and pick a colour below — it changes instantly. 📷 takes you back to the photo.", "🎨 اختر اللون من تحت ويتغير على الصورة مباشرة.": "🎨 Pick a colour below and the photo changes instantly.", "تتابع طلبك برقم الطلب اللي في فاتورتك.": "Track your order with the order number on your invoice.", "بعد ما نتفق معك على السعر توصلك الفاتورة، وفيها": "Once we agree on the price you get your invoice, with your", "رقم طلبك": "order number", "مثل": "like", "لمتابعة طلبك.": "to track your order."};
ITEMS.forEach(i=>{const d=dsc(i);if(d&&DESC_EN[lead(i).id])EN[d]=DESC_EN[lead(i).id]});
Object.assign(EN,{"الحكيم الأول":"First sage","الحكماء الثلاثة":"The three sages","اللولب":"Spiral","العلبة":"Box","العلامات الملوّنة":"Coloured marks","الجزء 1":"Part 1","الجزء 2":"Part 2","الجزء 3":"Part 3","الجزء 4":"Part 4","الجزء 5":"Part 5","الجزء 6":"Part 6","الجزء 7":"Part 7"});
Object.assign(EN,{"لون الاسم":"Name colour"});
Object.assign(EN,{"اختر الجزء ثم لونه":"Pick a part, then its colour","الوعاء":"Bowl","الصينية الداخلية":"Inner tray","الغطاء":"Lid"});
Object.assign(EN,{"📦 قطعتي: طلباتي ونقاطي":"📦 My pieces: orders & points"});
Object.assign(EN,{"الشروط والأحكام":"Terms & conditions","وافق على الشروط والأحكام أولاً":"Please accept the terms first","أوافق على":"I agree to","و":"and","صور الألوان والمعاينة مولّدة بالحاسوب لتوضيح اللون، والقطعة المطبوعة قد تختلف قليلاً في درجة اللون.":"Colour images and the 3D preview are computer-generated to show colour; the printed piece may differ slightly in shade.","📥 اطلب نسخة من بياناتي":"📥 Request a copy of my data","🗑️ اطلب حذف بياناتي":"🗑️ Request deletion of my data","بياناتك على جهازك، وتُحفظ نسخة منها عند إرسال طلب أو دفع. التفاصيل في سياسة الخصوصية.":"Your details stay on your device, and a copy is stored when you send an order or pay. See the privacy policy for details."});
Object.assign(EN,{"التقييم باسم:":"Reviewing as:","سجّل دخولك أولًا لتضيف تقييمك":"Sign in first to add your review","اختر عدد النجوم.":"Choose the number of stars.","سجّل دخولك أولًا.":"Sign in first.","تعذّر التحقق الأمني، جرّب مرة ثانية.":"Security check failed, try again.","سبق أن قيّمت هذه القطعة.":"You already reviewed this piece.","التقييم لا يقبل روابط أو حسابات.":"Reviews cannot contain links or handles.","محاولات كثيرة، جرّب لاحقًا.":"Too many attempts, try later.","تعذّر الإرسال، جرّب مرة ثانية.":"Could not send, try again.","تعذّر الإرسال، تأكد من الاتصال وجرّب مرة ثانية.":"Could not send, check your connection and try again.","وصلنا تقييمك، شكرًا لك 🤍 يظهر في الصفحة بعد مراجعته.":"We got your review, thank you 🤍 It appears on the page after we check it.","📱 شوفها في غرفتك":"📱 See it in your room","جاري جلب طلباتك…":"Fetching your orders…","قطعتك تنطبع الحين…":"Your piece is being printed…","اختر طلبك":"Choose your order","ما لقينا طلبات على جوالك بعد.":"No orders found on your mobile yet.","نجهّز لك المتجر…":"Getting the shop ready…","جارٍ الإرسال…":"Sending…","جاري إرسال طلبك…":"Sending your order…","جاري تأكيد طلبك…":"Confirming your order…","جاري تحميل المجسم…":"Loading the 3D model…","تقييمات العملاء":"Customer reviews","✍️ قيّم هذه القطعة":"✍️ Rate this piece","إخفاء اسمي":"Hide my name","(يظهر أول حرف من اسمك فقط)":"(only your initials show)","تعليقك":"Your comment","(اختياري)":"(optional)","أرسل التقييم":"Send review","كن أول من يقيّم هذه القطعة.":"Be the first to review this piece.","✔ عميل موثّق":"✔ Verified customer"});
Object.assign(EN,{"🏪 طلبك يُستلم من رف المحل (بدون توصيل). الدفع أونلاين فقط.":"🏪 Your order is picked up from the shop shelf (no delivery). Online payment only.","🏪 قطع الرف تُستلم من رف المحل بلا توصيل. وبقية القطع تختار لها التوصيل أو الاستلام. الدفع أونلاين فقط.":"🏪 Shelf items are picked up from the shop shelf (no delivery). Choose delivery or pick-up for the other items. Online payment only.","كود الطلب":"Order code","أُضيف الكود تلقائيًا":"Added automatically"});
Object.assign(EN,{"قطع تكمّل هذه القطعة":"Pieces that go well with this one","توزيعات أخرى تناسب مناسبتك":"More giveaways for your occasion","قطع مقترحة":"Suggested pieces"});
Object.assign(EN,{"شاهد شرح تحميل التطبيق":"Watch how to install the app","أنت فاتح التطبيق حالياً ✓ وهذا شرح التحميل لمن تحب تشاركه معه:":"You are already in the app ✓ Here is the install guide to share with others:"});
Object.assign(EN,{"آيفون":"iPhone","أندرويد":"Android","شاهد الشرح بالفيديو (رسم توضيحي مولّد بالحاسوب، يختلف شكل الأزرار قليلًا بين الأجهزة).":"Watch the video guide (a computer-generated illustration; buttons look slightly different between devices)."});
Object.assign(EN,{"لاصق 3M":"3M adhesive","ميدالية":"Keychain","مغناطيس":"Magnet","التقييم باسم:":"Reviewing as:","سجّل دخولك أولًا لتضيف تقييمك":"Sign in first to add your review","اختر عدد النجوم.":"Choose the number of stars.","سجّل دخولك أولًا.":"Sign in first.","تعذّر التحقق الأمني، جرّب مرة ثانية.":"Security check failed, try again.","سبق أن قيّمت هذه القطعة.":"You already reviewed this piece.","التقييم لا يقبل روابط أو حسابات.":"Reviews cannot contain links or handles.","محاولات كثيرة، جرّب لاحقًا.":"Too many attempts, try later.","تعذّر الإرسال، جرّب مرة ثانية.":"Could not send, try again.","تعذّر الإرسال، تأكد من الاتصال وجرّب مرة ثانية.":"Could not send, check your connection and try again.","وصلنا تقييمك، شكرًا لك 🤍 يظهر في الصفحة بعد مراجعته.":"We got your review, thank you 🤍 It appears on the page after we check it.","📱 شوفها في غرفتك":"📱 See it in your room","جاري جلب طلباتك…":"Fetching your orders…","قطعتك تنطبع الحين…":"Your piece is being printed…","اختر طلبك":"Choose your order","ما لقينا طلبات على جوالك بعد.":"No orders found on your mobile yet.","نجهّز لك المتجر…":"Getting the shop ready…","جارٍ الإرسال…":"Sending…","جاري إرسال طلبك…":"Sending your order…","جاري تأكيد طلبك…":"Confirming your order…","جاري تحميل المجسم…":"Loading the 3D model…","تقييمات العملاء":"Customer reviews","✍️ قيّم هذه القطعة":"✍️ Rate this piece","إخفاء اسمي":"Hide my name","(يظهر أول حرف من اسمك فقط)":"(only your initials show)","تعليقك":"Your comment","(اختياري)":"(optional)","أرسل التقييم":"Send review","كن أول من يقيّم هذه القطعة.":"Be the first to review this piece.","✔ عميل موثّق":"✔ Verified customer"});
Object.assign(EN,{"✍️ جهّز طلبك: ملف أو فكرة أو تعديل":"✍️ Prepare your request: file, idea or change"});
Object.values(PN).flat().forEach(x=>{if(!EN[x[0]])EN[x[0]]=x[1]});
const MNE={"الكرة":"Ball","الجسم":"Body","القاعدة":"Base","الهودي":"Hoodie","الحرف":"Letter","الخلفية":"Background","الحامل":"Holder","اللوحة":"Board"};Object.entries(MNE).forEach(([a,b])=>{if(!EN[a])EN[a]=b});
const WH={"على الشاشة الرئيسية لجوالك":"on your phone's home screen","في الـ Dock وفي مجلد التطبيقات":"in the Dock and the Applications folder","على سطح المكتب وفي قائمة ابدأ":"on the desktop and in the Start menu","بين تطبيقات جهازك":"among your device's apps"};
const tw=s=>WH[s]||s;
const RX=[
 [/^✍️ الحروف: ([A-Z]+) — لون الحروف: ([^|]+?)( \| .*)?$/,(m,a,b,c)=>"✍️ Letters: "+a+" — Letters colour: "+tr(b.trim())+(c||"")],
 [/^✍️ ([A-Z]+) على (.+)$/,(m,a,b)=>"✍️ "+a+" on "+tr(b)],
 [/^إضافة كتابة حروف: ([A-Z]+)$/,(m,a)=>"Letters on top: "+a],
 [/^ألوان متعددة \((.+)\)$/,(m,a)=>"Multiple colours ("+a.split("، ").map(tr).join(", ")+")"],
 [/^🎨 طلب خاص — ألوان مختلفة: ([^|]+?)( \| .*)?$/,(m,a,b)=>"🎨 Special order — mixed colours: "+a.split("، ").map(tr).join(", ")+(b||"")],
 [/^أُضيفت لنفس القطعة في طلبك: الكمية الآن (\d+)( ✓ سعر الجملة)?$/,(m,a,c)=>"Added to the same piece in your order: quantity is now "+a+(c?" ✓ wholesale price":"")],
 [/^رسوم (\d+) ريال$/,"$1 SAR fee"],
 [/^المجموع قبل التوصيل: (\d+) ريال$/,"Subtotal before delivery: $1 SAR"],
 [/^(.*) \(استلام مباشر\)$/,(m,a)=>tr(a)+" (direct pickup)"],
 [/^الدفع أونلاين: تختار عند الدفع بين التوصيل \(\+(\d+) ريال\) والاستلام المباشر \(بدون رسوم\)\.( الدفع عند الاستلام استلام مباشر أيضًا\.)?$/,(m,a,c)=>"Online payment: at checkout you choose delivery (+"+a+" SAR) or direct pickup (no fee)."+(c?" Cash on delivery is also a direct pickup.":"")],
 [/^🚚 أبغى توصيل \(\+(\d+) ريال\)$/,"🚚 I want delivery (+$1 SAR)"],
 [/^الدفع أونلاين يشمل رسوم التوصيل (\d+) ريال، فيكون المطلوب (\d+) ريال\.( الدفع عند الاستلام استلام مباشر بدون رسوم توصيل\.)?$/,(m,a,b,c)=>"Online payment includes the "+a+" SAR delivery fee, so the amount due is "+b+" SAR."+(c?" Cash on delivery is a direct handover with no delivery fee.":"")],
 [/^(.+) × (\d+)$/,(m,a,b)=>tr(a)+" × "+b],   /* receipt line: piece name × quantity */
 [/^🚚 التوصيل: ([\d.]+) ريال · (.+)$/,(m,a,b)=>"🚚 Delivery: "+a+" SAR · "+b.split(" · ").map(tr).join(" · ")],   /* must stay above the generic "label: value" pattern */
 [/^(.+) · غطاء: (.+)$/,(m,a,b)=>tr(a)+" · shade: "+tr(b)],
 [/^\+ رسوم التوصيل (\d+) ريال عند الدفع أونلاين أو عند الاستلام، فيكون المطلوب (\d+) ريال\.$/,(m,a,b)=>"+ delivery fee "+a+" SAR for online payment or cash on delivery, so the amount due is "+b+" SAR."],
 [/^(.*) \(يشمل التوصيل (\d+)\)$/,(m,a,b)=>tr(a)+" (incl. delivery "+b+" SAR)"],
 [/^الإجمالي عند الاستلام: (\d+) ريال(.*)$/,(m,a,r)=>"Total on pickup: "+a+" SAR"+(r?" "+r:"")],[/^رقم طلبك ORD-(\d+)$/,(m,a)=>"Your order number ORD-"+a],
 [/^([\d.]+) مم$/,(m,a)=>a+" mm"],[/^([\d.]+) سم$/,(m,a)=>a+" cm"],[/^(\d+) قطع$/,(m,a)=>a+" pieces"],
 [/^القسم: (.+)$/,(m,a)=>"Section: "+tr(a)],[/^المقاس الجديد: (.+) مم$/,(m,a)=>"New size: "+a+" mm"],
 [/^سعر الجملة من (\d+) حبة من نفس القطعة \(باقي (\d+)\)$/,(m,a,b)=>"Wholesale price from "+a+" pcs of the same piece ("+b+" to go)"],
 [/^أقصى مقاس (\d+) مم لكل محور، عدّل الرقم\.$/,(m,a)=>"Max size is "+a+" mm per axis — please adjust."],
 [/^أقصى مقاس لكل محور (\d+) مم\.$/,(m,a)=>"Max size per axis: "+a+" mm."],
 [/^عدّل المقاس: كل محور من 1 إلى (\d+) مم\.$/,(m,a)=>"Fix the size: each axis 1 to "+a+" mm."],
 [/^(.+) \(مم\)$/,(m,a)=>tr(a)+" (mm)"],
 [/^نضيف لك تطبيق RAX3D (.+) بثلاث خطوات:$/,(m,a)=>"Add the RAX3D app "+tw(a)+" in 3 steps:"],
 [/^لقيته (.+) باسم$/,(m,a)=>"You'll find it "+tw(a)+" named"],
 [/^جهازك أضاف أيقونة التطبيق (.+)\.$/,(m,a)=>"Your device added the app icon "+tw(a)+"."],
 [/^بضغطة وحدة نثبت لك تطبيق RAX3D (.+)، ويفتح مثل أي برنامج بدون متصفح\.$/,(m,a)=>"One tap installs the RAX3D app "+tw(a)+" — it opens like any program, no browser."],
 [/^أهلاً (.+)، تم التسجيل ✓$/,(m,a)=>"Welcome "+a+", you're signed in ✓"],[/^👤 سجّل واكسب نقاط$/,()=>"👤 Sign in & earn points"],
 [/^([^—]+?) غير متوفر حالياً$/,(m,a)=>tr(a)+" is out of stock right now"],[/^(.+) — غير متوفر حالياً$/,(m,a)=>tr(a)+" — out of stock"],
 [/^السعر: (\d+) ريال$/,(m,a)=>"Price: "+a+" SAR"],[/^الجملة: (\d+) ريال للحبة من (\d+) حبة$/,(m,a,b)=>"Wholesale: "+a+" SAR each from "+b+" pcs"],[/^الإجمالي: (\d+) ريال( \(شامل الحروف \+(\d+) للحبة\))?( \(للمقاس الأصلي\))?$/,(m,a,b,c,d)=>"Total: "+a+" SAR"+(b?" (letters +"+c+" per piece included)":"")+(d?" (original size)":"")],[/^(\d+) ريال$/,(m,a)=>a+" SAR"],[/^السعر بالخاص$/,()=>"Price on request (DM)"],
 [/^خصّص: (.+)$/,(m,a)=>"Customise: "+tr(a)],[/^متوفرة بـ (\d+) لون، وتقدر تعدّل مقاسها حتى (\d+) مم\.$/,(m,a,b)=>"Available in "+a+" colours, and you can resize it up to "+b+" mm."],
 [/^اللون: (.+) · المقاس: (.+) · العدد: (\d+)( \(جملة\))?$/,(m,a,b,c,d)=>"Colour: "+tr(a)+" · Size: "+b.replace("مم (الأصلي)","mm (original)").replace("مم","mm").replace("المقاس الأصلي","Original")+" · Qty: "+c+(d?" (wholesale)":"")],
 [/^(\d+) حبة$/,(m,a)=>a+" pcs"],[/^مقاس (.+)$/,(m,a)=>"Size "+a],[/^(.{2,20}): (.+)$/,(m,a,b)=>PNAMES.includes(a)||/^الجزء \d+$/.test(a)?(EN[a]||a.replace("الجزء ","Part "))+": "+tr(b):m]
];
/* إحصاءات Cloudflare Web Analytics: لا تعمل إلا بعد وضع التوكن هنا (لوحة Cloudflare ← Web Analytics) */
const CF_WA="4f2bc23dc86b49e68be25fba12c1cce0";if(CF_WA){const s=document.createElement("script");s.defer=true;s.src="https://static.cloudflareinsights.com/beacon.min.js";s.setAttribute("data-cf-beacon",JSON.stringify({token:CF_WA}));document.head.appendChild(s)}
let LANG="ar";try{LANG=localStorage.getItem("rax3d_lang")==="en"?"en":"ar"}catch(_){}if(FORCEEN)LANG="en";
Object.assign(EN,{"✍️ طلبك فيه ملاحظة أو تخصيص على القطعة، فيتأكد بالخاص قبل الدفع (السعر والتوصيل أو الاستلام نتفق عليهم معك). اضغط «أرسل الطلب بالخاص». لو تبي تدفع مباشرة احذف الملاحظة من القطعة.":"✍️ Your order has a note or customisation on the piece, so we confirm it by message before payment (price, delivery or pickup agreed with you). Tap “Send order by message”. To pay directly, remove the note from the piece."});
Object.assign(EN,{"تعديل":"Edit","احفظ التعديل":"Save changes"});
Object.assign(EN,{"تنفتح المحادثة والرسالة جاهزة، ولو ما ظهرت اضغط مطولاً على خانة الكتابة واختر":"The chat opens with your message ready. If it does not appear, long-press the message box and choose","(نسخناها لك).":"(we copied it for you)."});
Object.assign(EN,{"السعر بالخاص":"By message","قد تتغير التكلفة":"cost may change","ألوان مختلفة للقطع":"Different colours for parts","اختر الألوان اللي تبيها، واكتب أي جزء بأي لون. هذا طلب خاص: السعر يختلف عن السعر المعروض حسب عدد الألوان والأجزاء، ونؤكده معك بالخاص قبل الطباعة.":"Pick the colours you want and write which part gets which. This is a special order: the price differs from the listed price depending on the number of colours and parts, and we confirm it with you by message before printing.","اعتمد وأضف للطلب":"Confirm and add to order"});
function tr(s){if(LANG!=="en"||!s||!/[\u0600-\u06FF]/.test(s))return s;const k=s.trim();if(EN[k]!=null)return s.replace(k,EN[k]);if(DYN_EN[k]!=null)return s.replace(k,DYN_EN[k]);
 for(const [r,f] of RX){if(r.test(k))return s.replace(k,k.replace(r,f))}   /* whole-line patterns first, so "colour · size · qty" summaries are not split apart */
 if(k.includes(" · "))return s.replace(k,k.split(" · ").map(tr).join(" · "));return s}
const ATTR=["aria-label","placeholder","alt","title"];
function trNode(root){if(LANG!=="en")return;
 if(root.nodeType===3){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
 if(root.nodeType!==1)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const ns=[];while(n=w.nextNode())ns.push(n);
 ns.forEach(n=>{const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 [root,...root.querySelectorAll("*")].forEach(e=>{if(e.getAttribute("dir")==="rtl")e.setAttribute("dir","ltr");
  ATTR.forEach(a=>{const v=e.getAttribute&&e.getAttribute(a);if(v){const x=tr(v);if(x!==v)e.setAttribute(a,x)}})})}
const MO=new MutationObserver(ms=>{if(LANG!=="en")return;MO.disconnect();
 ms.forEach(m=>{if(m.type==="characterData")trNode(m.target);else m.addedNodes.forEach(trNode)});
 MO.observe(document.body,{childList:true,subtree:true,characterData:true})});
function applyLang(){const en=LANG==="en";document.documentElement.lang=en?"en":"ar";document.documentElement.dir=en?"ltr":"rtl";
 if(typeof render==="function"&&typeof hist!=="undefined"&&hist[hi]){seoFor(hist[hi].v==="item"||hist[hi].v==="edit"?hist[hi].id:null,hist[hi].v==="cat"?hist[hi].cat:null)}else document.title=en?"RAX3D | Order your piece":"RAX3D | متجر طباعة ثلاثية الأبعاد في السعودية";
 const ab=$("#aboutLink");if(ab)ab.href=en?"about-en.html":"about.html";
 const b=$("#langBtn");b.textContent=en?"ع":"EN";b.setAttribute("aria-label",en?"العربية":"English");
 if(en){trNode(document.body);MO.observe(document.body,{childList:true,subtree:true,characterData:true})}}
$("#langBtn").onclick=()=>{LANG=LANG==="en"?"ar":"en";try{localStorage.setItem("rax3d_lang",LANG)}catch(_){}
 if(FORCEEN&&LANG==="ar"){const h=hist[hi];location.href=SITE_URL+(h&&(h.v==="item"||h.v==="edit")?"?p="+encodeURIComponent(h.id):h&&h.v==="cat"&&CATP[h.cat]?"c-"+CATP[h.cat].s+".html":"");return}
 if(LANG==="ar"){try{const h=hist[hi];if(h&&(h.v==="item"||h.v==="cat"||h.v==="edit"))sessionStorage.setItem("rax3d_keepview",JSON.stringify(h))}catch(_){}location.reload();return}applyLang();render(false)};
/* loyalty cards: three reward cards, tap = bubble with details. Text is editable from the invoicing app (loyalty.json via worker /loyalty); thresholds stay fixed (1000 / 3000 / 5000) */
const LOY_DEF={cards:[
{id:"disc",on:1,pts:1000,t:"خصم 10 ريال",s:"كل 1000 نقطة",l:["كل 1000 نقطة = خصم 10 ريال على طلبك.","تكسب نقطة على كل ريال تدفعه.","إذا بلغ رصيدك 1000 نقطة أو أكثر يظهر لك خيار الاستبدال عند إرسال طلبك."],te:"SAR 10 off",se:"Every 1000 points",le:["Every 1000 points = SAR 10 off your order.","You earn 1 point for every riyal you pay.","With 1000+ points the redeem option appears when you send your order."]},
{id:"ship",on:1,pts:3000,t:"توصيل مجاني",s:"عند اختيار التوصيل",l:["3000 نقطة = توصيل مجاني (تُلغى رسوم التوصيل).","يظهر الخيار عند اختيارك التوصيل."],te:"Free delivery",se:"When you choose delivery",le:["3000 points = free delivery (the delivery fee is waived).","The option shows when you choose delivery."]},
{id:"free",on:1,pts:5000,t:"قطعة مجانية",s:"بقيمة حتى 250 ريال",l:["5000 نقطة = قطعة مجانية بقيمة حتى 250 ريال."],te:"Free piece",se:"Worth up to SAR 250",le:["5000 points = a free piece worth up to SAR 250."]}],
notes:["تنتهي كل نقطة بعد 12 شهراً من تاريخ كسبها.","النقاط لا تُستبدل بمبالغ مالية."],ne:["Each point expires 12 months after it is earned.","Points cannot be exchanged for money."]};
let LOY=null;try{LOY=JSON.parse(localStorage.getItem("rax3d_loy")||"null")}catch(_){}
const loyCfg=()=>{const c=LOY&&Array.isArray(LOY.cards)?LOY:LOY_DEF;return{cards:LOY_DEF.cards.map((d,i)=>{const x=(c.cards||[]).find(k=>k&&k.id===d.id)||d;return Object.assign({},d,x,{pts:d.pts})}).filter(x=>x.on!==0&&x.on!==false),notes:c.notes&&c.notes.length?c.notes:LOY_DEF.notes,ne:c.ne&&c.ne.length?c.ne:LOY_DEF.ne}};
function loyHtml(){const L=LANG==="en",c=loyCfg(),ar=x=>L&&x.te?x.te:x.t,pick=(a,b)=>L&&b&&b.length?b:a;
 return`<div class="loy">${c.cards.map(x=>`<button type="button" class="loyc ${x.id}" data-loy="${x.id}" aria-haspopup="dialog"><span class="lh"><b>RAX3D</b><i class="lchip" aria-hidden="true"></i></span><span class="lp">${L?(+x.pts).toLocaleString("en")+" points":(+x.pts).toLocaleString("en")+" نقطة"}</span><span class="lt">${esc(L&&x.te?x.te:x.t)}</span><span class="ls">${esc(L&&x.se?x.se:x.s)}</span><span class="lm">${L?"Details":"التفاصيل"} ›</span></button>`).join("")}</div><p class="loyn">${esc((L?c.ne:c.notes).join(" · "))}</p>`}
function openLoy(id){const L=LANG==="en",c=loyCfg(),x=c.cards.find(k=>k.id===id);if(!x)return;
 $("#pt").textContent=(L?(+x.pts).toLocaleString("en")+" points · ":(+x.pts).toLocaleString("en")+" نقطة · ")+(L&&x.te?x.te:x.t);
 const ls=(L&&x.le&&x.le.length?x.le:x.l)||[],ns=L?c.ne:c.notes;
 $("#pbody").innerHTML=`<ul class="loyl">${ls.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><ul class="loyl nt">${ns.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`;$("#pbg").hidden=false}
async function loadLoy(){if(!PAY.api)return;try{const r=await fetch(PAY.api+"/loyalty",{cache:"no-store"}),j=await r.json();if(j&&j.ok){LOY=j.cfg||null;try{localStorage.setItem("rax3d_loy",JSON.stringify(LOY))}catch(_){}const b=$("#loyBox");if(b)b.innerHTML=loyHtml()}}catch(_){}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-loy]");if(b)openLoy(b.dataset.loy)});
/* "how to order": tap a tile to show its step, tap another to switch, tap again to close */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hs]");if(!b)return;
 const k=b.dataset.hs,open=b.getAttribute("aria-expanded")==="true";
 document.querySelectorAll("[data-hs]").forEach(x=>{const on=!open&&x===b;x.setAttribute("aria-expanded",on?"true":"false")});
 document.querySelectorAll("[data-hd]").forEach(x=>x.hidden=true);
 document.querySelectorAll(".hstp").forEach(x=>{x.hidden=open||x.id!=="hd"+k})});
/* lock page scroll while a dialog is open (stops the page sliding behind the 3D viewer on phones) */
(()=>{const ids=["mbg","ibg","abg","pbg","rbg","cbg","sbg","paybg","codbg"];let y=0,locked=false;
 const sync=()=>{const open=ids.some(i=>{const e=document.getElementById(i);return e&&!e.hidden});if(open===locked)return;locked=open;
  const b=document.body;if(window.LENIS)open?LENIS.stop():LENIS.start();if(open){y=scrollY;b.style.position="fixed";b.style.top=-y+"px";b.style.left="0";b.style.right="0";b.style.overflow="hidden"}
  else{b.style.position=b.style.top=b.style.left=b.style.right=b.style.overflow="";scrollTo(0,y)}};
 const mo=new MutationObserver(sync);ids.forEach(i=>{const e=document.getElementById(i);if(e)mo.observe(e,{attributes:true,attributeFilter:["hidden"]})})})();
try{const pid=new URLSearchParams(location.search).get("p")||document.documentElement.dataset.p;if(pid&&!hist[hi].r&&ITEMS.some(i=>i.id===pid)){hist=[{v:"home"},{v:"item",id:pid}];hi=1}else{const dc=document.documentElement.dataset.c;if(dc&&CATP[dc]){hist=[{v:"home"},{v:"cat",cat:dc}];hi=1}}}catch(_){}
try{const kv=sessionStorage.getItem("rax3d_keepview");if(kv){sessionStorage.removeItem("rax3d_keepview");const h=JSON.parse(kv);if(h&&((h.v==="item"||h.v==="edit")&&ITEMS.some(i=>i.id===h.id)||h.v==="cat"&&typeof h.cat==="string")){hist=[{v:"home"},{v:h.v,id:h.id,cat:h.cat}];hi=1}}}catch(_){}
/* ---- motion: GSAP + ScrollTrigger + Lenis (skipped for reduced-motion or if libs fail to load) ---- */
(()=>{
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce||!window.gsap||!window.ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis){try{
  const L=new Lenis({autoRaf:false,lerp:.12,wheelMultiplier:1,allowNestedScroll:true,
   prevent:n=>!!(n.closest&&n.closest("canvas,.v3d,.rail,[hidden],[data-lenis-prevent]"))});
  L.on("scroll",ScrollTrigger.update);
  gsap.ticker.add(t=>L.raf(t*1000));gsap.ticker.lagSmoothing(0);
  window.LENIS=L;}catch(_){}}
 const E="power3.out",CLR="transform,opacity,visibility";
 window.motionView=()=>{
  ScrollTrigger.getAll().forEach(t=>t.kill());
  const m=document.getElementById("main");if(!m)return;
  const hero=m.querySelectorAll(".hero > *");
  if(hero.length)gsap.from(hero,{y:18,autoAlpha:0,duration:.6,ease:E,stagger:.07,clearProps:CLR});
  const pic=m.querySelector(".pic img");
  if(pic)gsap.from(pic,{scale:1.06,autoAlpha:0,duration:.7,ease:E,clearProps:CLR});
  const hd=m.querySelectorAll(".hd,.acts,.sechd");
  if(hd.length)gsap.from(hd,{y:12,autoAlpha:0,duration:.45,ease:E,stagger:.06,delay:.1,clearProps:CLR});
  const els=m.querySelectorAll(".grid .item,.cats .cat,.how li");
  if(els.length){gsap.set(els,{y:22,autoAlpha:0});
   ScrollTrigger.batch(els,{start:"top 92%",once:true,
    onEnter:b=>gsap.to(b,{y:0,autoAlpha:1,duration:.55,ease:E,stagger:.06,overwrite:true,clearProps:CLR})});}
  ScrollTrigger.refresh();
 };
})();
/* ---------- online payment (Moyasar). Hidden until PAY.pk and PAY.api are filled in.
   The amount the customer pays is re-checked by the worker in /worker (secret key stays there). ---------- */
const PAY={pk:"pk_live_VwRA9r6iBwKYbBg2ZvGd9HdrX5pG8cJSeGXhVadE",gate:false,api:"https://rax3d-pay.rax3d.workers.dev",ship:0,methods:["creditcard","applepay"]}; /* add "applepay" / "stcpay" only after Moyasar has activated them for the account */
/* a pk_test_ key is only live for whoever opens the site with ?paytest, so customers never see test mode */
const PTEST=(()=>{try{if(/[?&]paytest\b/.test(location.search))sessionStorage.setItem("rax3d_ptest","1");return sessionStorage.getItem("rax3d_ptest")==="1"}catch(_){return false}})();
const withinLimits=()=>cart.length<=40&&cart.every(o=>o.qty<=500);   /* the worker records at most 40 lines and 500 pieces per line: bigger orders go by DM (paying online for them would charge the customer and then be refused) */
const payable=()=>!!(PAY.pk&&PAY.api&&withinLimits()&&((!PAY.pk.startsWith("pk_test_")&&!PAY.gate)||PTEST)&&cart.length&&!cart.some(isW)&&cart.every(o=>UP(o.id,o.qty,o.rm)&&!o.size&&!o.note));
/* the delivery fee comes from the worker so the site and the amount the worker checks can never disagree (no answer = no fee) */
const CFGP=fetch(PAY.api+"/config",{cache:"no-store"}).then(r=>r.json()).then(j=>{if(j&&j.ok&&Number.isFinite(+j.ship)&&+j.ship>=0&&+j.ship<=200){PAY.ship=+j.ship;if(j.codShip!=null&&Number.isFinite(+j.codShip)&&+j.codShip>=0&&+j.codShip<=200)PAY.codShip=+j.codShip;PAY.modes=j.modes===true;if(typeof j.turnstile==="string"&&/^[0-9A-Za-z_-]{10,64}$/.test(j.turnstile))PAY.ts=j.turnstile;if(hist[hi]&&hist[hi].v==="cart")render(false)}}).catch(()=>{});
/* live colour availability: the owner's stock tab -> worker GET /stock -> here. A colour marked "buy" shows struck through (like purple); when it is restocked the strike disappears. No answer = keep what we have. */
const CN=s=>String(s||"").replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim();
function applyStock(names,grew){const nn=names.map(CN),n=new Set();COLORS.forEach((c,i)=>{if(i&&nn.includes(CN(c[0])))n.add(i)});if(!grew&&n.size===OUT.size&&[...n].every(i=>OUT.has(i)))return;
 OUT.clear();n.forEach(i=>OUT.add(i));try{localStorage.setItem("rax3d_out",JSON.stringify(names))}catch(_){}
 const v=typeof hist!=="undefined"&&hist[hi];if(!v)return;
 if(v.v==="edit"){document.querySelectorAll("#main .sw[data-c]").forEach(b=>{const o=OUT.has(+b.dataset.c);b.classList.toggle("out",o);if(o){b.setAttribute("aria-disabled","true");b.title=COLORS[+b.dataset.c][0]+" — غير متوفر حالياً"}else{b.removeAttribute("aria-disabled");b.removeAttribute("title")}});
  document.querySelectorAll("#main .mcsw").forEach(b=>{const o=OUT.has(+b.dataset.mc);b.classList.toggle("out",o);if(o){b.setAttribute("aria-disabled","true");b.title=COLORS[+b.dataset.mc][0]+" — غير متوفر حالياً";const k=cur&&cur.mc?cur.mc.indexOf(+b.dataset.mc):-1;if(k>=0){cur.mc.splice(k,1);b.setAttribute("aria-pressed","false")}}else{b.removeAttribute("aria-disabled");b.removeAttribute("title")}});if(cur&&cur.mc){const nm=cur.mc.map(x=>LANG==="en"?tr(COLORS[x][0]):COLORS[x][0]),r=$("#mcSelRow");if(r){r.hidden=!nm.length;$("#mcNames").textContent=nm.join(LANG==="en"?", ":"، ")}sumUI()}if(cur&&OUT.has(cur.color)){const b0=document.querySelector('#main .sw[data-c="0"]');if(b0)b0.click()}}
 else if(v.v==="item")render(false)}
function loadStock(){fetch(PAY.api+"/stock",{cache:"no-store"}).then(r=>r.json()).then(j=>{if(!(j&&j.ok))return;let grew=0;if(Array.isArray(j.colors)){grew=extendColors(j.colors);document.querySelectorAll("[data-ncol]").forEach(e=>e.textContent=COLORS.length);try{localStorage.setItem("rax3d_dyn",JSON.stringify(j.colors.slice(0,40)))}catch(_){}}if(Array.isArray(j.out))applyStock(j.out.filter(x=>typeof x==="string").slice(0,60),grew)}).catch(()=>{})}
loadStock();setInterval(()=>{if(!document.hidden)loadStock()},45000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadStock()});
let PMODE="";   /* online payment: "delivery" | "pickup", chosen in the payment window once the worker announces modes (otherwise the old rule: delivery fee always) */
const payFee=()=>RMD()||(PAY.modes&&PMODE==="pickup")?0:PAY.ship;
const payTotal=()=>cart.reduce((a,o)=>a+LT(o),0)+payFee();
function payTotUI(){const sub=cart.reduce((a,o)=>a+LT(o),0);$("#paytot").textContent=PAY.modes&&!PMODE?`المجموع قبل التوصيل: ${sub} ريال`:`الإجمالي: ${payTotal()} ريال`+(payFee()?` (يشمل التوصيل ${payFee()})`:(PAY.modes?" (استلام مباشر)":""))}
document.addEventListener("change",e=>{if(e.target&&e.target.name==="payMode"){PMODE=e.target.value;payTotUI();payMsg("")}});
const codFee=()=>PAY.codShip==null?PAY.ship:PAY.codShip;   /* cash on delivery = direct handover: the worker says whether it carries a fee */
const codCart=()=>cart;   /* الدفع عند الاستلام (تسليم مباشر من RAX3D) لكل السلة؛ طلب فيه قطع Remedy يُسجَّل بمصدره وعمولته، والكاش لا يُدفع عند Remedy */
const codTotal=()=>codCart().reduce((a,o)=>a+LT(o),0)+codFee();
function payLoad(){return new Promise((ok,no)=>{if(window.Moyasar)return ok();
 const l=document.createElement("link");l.rel="stylesheet";l.href="lib/moyasar.css";document.head.appendChild(l);
 const sc=document.createElement("script");sc.src="lib/moyasar.umd.js";sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
/* receipt shown after a successful order: the customer gets no message from us, so this is what they keep (copy or screenshot) */
function receiptHtml(num,lines,ship,paid){
 const sub=lines.reduce((a,l)=>a+l.u*l.q,0),w=lines.some(l=>l.q>=WQ(l.id,l.rm)),prep=w?"حسب الطلب والعدد (نتواصل معك بالخاص)":"من 3 إلى 7 أيام";
 window.RCPT=["RAX3D · ORD-"+num,...lines.map(l=>`${l.n} × ${l.q} = ${l.u*l.q} ريال`),ship?`التوصيل: ${ship} ريال`:"",`الإجمالي: ${sub+ship} ريال`,paid?"مدفوع":"الدفع عند الاستلام","مدة التجهيز: "+prep,"rax3d.com"].filter(Boolean).join("\n");
 return `<div class="rcpt"><div class="rrow"><span>رقم الطلب</span><b dir="ltr">ORD-${num}</b></div>${lines.map(l=>`<div class="rrow"><span>${esc(l.n)} × ${l.q}</span><b>${SAR(l.u*l.q)}</b></div>`).join("")}${ship?`<div class="rrow"><span>التوصيل</span><b>${SAR(ship)}</b></div>`:""}<div class="rrow tot"><span>الإجمالي</span><b>${SAR(sub+ship)}</b></div><div class="rrow"><span>الحالة</span><b>${paid?"مدفوع ✓":"الدفع عند الاستلام"}</b></div><div class="rrow"><span>مدة التجهيز</span><b>${prep}</b></div></div><button type="button" class="btn alt" id="rcptCopy">📋 انسخ تفاصيل الطلب</button><p class="inote">احفظ رقم الطلب أو خذ لقطة شاشة، تحتاجه للمتابعة.</p>`}
const rcptLines=c=>(Array.isArray(c)?c:[]).filter(o=>o&&PRICE[o.id]&&o.qty>0).map(o=>({id:o.id,n:String(o.name||(ITEMS.find(i=>i.id===o.id)||{}).name||o.id),q:+o.qty,u:UP(o.id,+o.qty,o.rm),rm:o.rm}));
document.addEventListener("click",e=>{if(e.target.closest("#rcptCopy")&&window.RCPT)copyText(window.RCPT).then(()=>toastMsg("تم نسخ تفاصيل الطلب"))});
/* ---- Cloudflare Turnstile bot check: used only when the worker reports a site key in /config (nothing changes otherwise).
   It is invisible unless the visitor looks suspicious, in which case a small box appears at the bottom of the screen. ---- */
let TSW=null,TSP=null,TSRES=null,TSREJ=null,TSQ=Promise.resolve();
function tsLoad(){return TSP||(TSP=new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;s.onload=()=>ok();s.onerror=()=>{TSP=null;no(new Error("ts-load"))};document.head.appendChild(s)}))}
function tsOnce(){return tsLoad().then(()=>new Promise((ok,no)=>{
 const t=setTimeout(()=>{TSRES=TSREJ=null;no(new Error("ts-timeout"))},15000);
 TSRES=tok=>{clearTimeout(t);TSRES=TSREJ=null;ok(tok)};TSREJ=e=>{clearTimeout(t);TSRES=TSREJ=null;no(e)};
 try{if(TSW===null)TSW=turnstile.render($("#tsBox"),{sitekey:PAY.ts,appearance:"interaction-only","before-interactive-callback":()=>$("#tsBox").classList.add("on"),callback:tok=>{setTimeout(()=>$("#tsBox").classList.remove("on"),400);TSRES&&TSRES(tok)},"error-callback":()=>{$("#tsBox").classList.remove("on");TSREJ&&TSREJ(new Error("ts-error"))}});else turnstile.reset(TSW)}catch(e){TSREJ&&TSREJ(e)}}))}
function tsToken(){if(!PAY.ts)return Promise.resolve(null);const p=TSQ.then(tsOnce,tsOnce);TSQ=p.catch(()=>{});return p}   /* one token per request, one at a time */
function payMsg(t,err){const m=$("#paymsg");m.textContent=t;m.className="dmsg"+(err?" err":"")}
async function payConfirm(id){
 let o=null;try{o=JSON.parse(sessionStorage.getItem("rax3d_pay")||localStorage.getItem("rax3d_pay")||"null")}catch(_){}
 if(!o)o=window.LASTORD||null;
 if(!o)o={};
 $("#paymysr").hidden=true;$("#payform").hidden=false;$("#payform").innerHTML=`<p class="total">تم الدفع ✓</p>${pldH("جاري تأكيد طلبك…",1,(cart[0]||{}).id)}`;$("#paybg").hidden=false;
 try{const r=await fetch(PAY.api+"/confirm",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({paymentId:id,ref:o.ref,mode:o.mode,customer:o.customer,cart:o.cart})});
  const j=await r.json();
  if(j.ok){const RL=rcptLines(o.cart);try{sessionStorage.removeItem("rax3d_pay");localStorage.removeItem("rax3d_pay")}catch(_){}cart.length=0;OREF="";cartUI();
   $("#paymysr").hidden=true;$("#payform").hidden=false;$("#payform").innerHTML=`<p class="total">تم الدفع ✓</p><p class="inote">${j.num?`رقم طلبك <b dir="ltr">ORD-${+j.num}</b>. `:""}وصلنا طلبك وبنتواصل معك لتأكيد التجهيز والتسليم.</p>`+(j.num&&RL.length?receiptHtml(+j.num,RL,PAY.modes&&o.mode==="pickup"?0:PAY.ship,true):"");$("#paybg").hidden=false;render(false);return true}
  $("#payform").hidden=false;$("#payform").innerHTML=`<p class="inote">${j.paid?"تم الدفع، لكن نحتاج نراجع طلبك يدويًا. تواصل معنا ومعك رقم الدفعة <b dir=\"ltr\">"+esc(String(id).slice(-8))+"</b>.":"ما تأكد الدفع الحين (<span dir=\"ltr\">"+esc((j.reason||"")+(j.status?":"+j.status:"")+(j.code?":"+j.code:""))+"</span>). إذا انخصم منك مبلغ تواصل معنا ومعك رقم الدفعة <b dir=\"ltr\">"+esc(String(id).slice(-8))+"</b>."}</p>`;$("#paybg").hidden=false;return false
 }catch(_){$("#payform").hidden=false;$("#payform").innerHTML=`<p class="inote">تعذر التحقق من الدفع الحين. لا تدفع مرة ثانية، تواصل معنا ومعك رقم الدفعة <b dir="ltr">${esc(String(id).slice(-8))}</b>.</p>`;$("#paybg").hidden=false;return false}
}
document.addEventListener("click",async e=>{
 const t=e.target.closest("#payBtn,#paygo,#payclose");if(!t)return;
 if(t.id==="payclose"){$("#paybg").hidden=true;return}
 if(t.id==="arBtn"){startAR();return}
 if(t.id==="payBtn"){if(!payable())return;formFresh("payform","pay");$("#payName").value=CUST?CUST.n:"";$("#payPhone").value=CUST?CUST.p:"";payMsg("");$("#payform").hidden=false;$("#paymysr").hidden=true;
  PMODE=RMD()?"pickup":"";{const m=$("#payModes");m.hidden=!PAY.modes||RMD();m.querySelectorAll("input").forEach(i=>{i.checked=false});$("#modeDelFee").textContent="رسوم "+PAY.ship+" ريال";const lg=m.querySelector("legend");if(lg)lg.textContent=RMIX()?"طريقة استلام بقية القطع (قطع الرف تُستلم من رف المحل بلا توصيل)":"طريقة الاستلام (إلزامي)"}payTotUI();$("#paybg").hidden=false;if(!PAY.modes&&CUST&&CUST.n&&/^05\d{8}$/.test(CUST.p||""))setTimeout(()=>$("#paygo").click(),0);return}
 const n=$("#payName").value.trim(),p=$("#payPhone").value.replace(/\s/g,"");
 if(n.length<2||!/^(05\d{8}|\+?9665\d{8})$/.test(p)){payMsg("عبّي الاسم والجوال (05xxxxxxxx).",true);return}
 if(PAY.modes&&!PMODE){payMsg("اختر طريقة الاستلام: توصيل أو استلام مباشر.",true);return}
 const ref=orderCode(),order={ref,mode:PAY.modes||RMD()?PMODE:"",customer:{name:n,phone:p},cart:cart.map(o=>({id:o.id,qty:o.qty,color:o.color}))};
 window.LASTORD=order;try{sessionStorage.setItem("rax3d_pay",JSON.stringify(order));localStorage.setItem("rax3d_pay",JSON.stringify(order))}catch(_){}
 try{await payLoad()}catch(_){payMsg("تعذر تحميل بوابة الدفع، جرّب مرة ثانية.",true);return}
 $("#payform").hidden=true;const f=$("#paymysr");f.hidden=false;f.innerHTML="";
 Moyasar.init({element:"#paymysr",amount:payTotal()*100,currency:"SAR",description:"RAX3D "+ref,publishable_api_key:PAY.pk,
  callback_url:location.origin+"/?pay=done",methods:PAY.methods,supported_networks:["visa","mastercard","mada"],
  ...(PAY.methods.includes("applepay")?{apple_pay:{country:"SA",label:"RAX3D",version:6,merchant_capabilities:["supports3DS"],validate_merchant_url:"https://api.moyasar.com/v1/applepay/initiate"}}:{}),
  metadata:{ref,name:n,phone:p,...(SRC()?{src:SRC(),rm:RMIDX()}:{}),...(PAY.modes||RMD()?{mode:PMODE}:{}),items:cart.map(o=>o.id+"x"+o.qty).join(",").slice(0,400),cols:cart.map(o=>o.id+":"+(o.color||"")).join(",").slice(0,250)},
  on_completed:async pay=>{await payConfirm(pay.id)}})
});
const FORMS={cod:$("#codform").innerHTML,pay:$("#payform").innerHTML};
const formFresh=(id,k)=>{const f=$("#"+id);if(!f.querySelector("input"))f.innerHTML=FORMS[k]};
const codable=()=>!!(!RMDANY()&&PAY.api&&withinLimits()&&(!PAY.gate||PTEST)&&codCart().length&&!cart.some(isW)&&codCart().every(o=>UP(o.id,o.qty,o.rm)&&!o.size&&!o.note));
const codMsg=(t,err)=>{const m=$("#codmsg");if(/^جاري/.test(t))m.innerHTML=pldH(t,1,(cart[0]||{}).id);else m.textContent=t;m.className="dmsg"+(err?" err":"")};
document.addEventListener("click",async e=>{
 const t=e.target.closest("#codBtn,#codgo,#codclose");if(!t)return;
 if(t.id==="codclose"){$("#codbg").hidden=true;return}
 if(t.id==="codBtn"){if(!codable())return;formFresh("codform","cod");$("#codName").value=CUST?CUST.n:"";$("#codPhone").value=CUST?CUST.p:"";codMsg("");$("#codform").hidden=false;
  {const known=!!(CUST&&CUST.n&&/^05\d{8}$/.test(CUST.p||""));["codName","codPhone"].forEach(i=>{$("#"+i).style.display=known?"none":"";const l=document.querySelector(`label[for=${i}]`);if(l)l.style.display=known?"none":""});const w=$("#codwho");w.hidden=!known;if(known)w.innerHTML=`الطلب باسم <b>${esc(CUST.n)}</b> · <span dir="ltr">${esc(CUST.p)}</span>`}
  $("#codtot").textContent=`الإجمالي عند الاستلام: ${codTotal()} ريال`+(codFee()?` (يشمل التوصيل ${codFee()})`:"");$("#codbg").hidden=false;return}
 const n=$("#codName").value.trim(),p=$("#codPhone").value.replace(/\s/g,"");
 if(n.length<2||!/^(05\d{8}|\+?9665\d{8})$/.test(p)){codMsg("عبّي الاسم والجوال (05xxxxxxxx).",true);return}
 t.disabled=true;codMsg("جاري إرسال طلبك…");
 const ref=orderCode();
 let ts=null;if(PAY.ts){try{ts=await tsToken()}catch(_){codMsg("تعذّر التحقق الأمني. جرّب مرة ثانية أو أرسل الطلب بالخاص.",true);t.disabled=false;return}}
 try{const r=await fetch(PAY.api+"/cod",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ref,ts,customer:{name:n,phone:p,city:"يُحدد بالتواصل",address:"يُحدد بالتواصل"},cart:codCart().map(o=>({id:o.id,qty:o.qty,color:o.color})),...(SRC()?{src:SRC(),rm:RMIDX()}:{})})});
  const j=await r.json();
  if(j.ok){const RL=rcptLines(codCart());cart.length=0;OREF="";cartUI();$("#codform").innerHTML=`<p class="total">وصلنا طلبك ✓</p><p class="inote">رقم طلبك <b dir="ltr">ORD-${+j.num}</b>. بنتواصل معك لتأكيد التجهيز وموعد الاستلام، وتدفع عند الاستلام.</p>`+(RL.length?receiptHtml(+j.num,RL,codFee(),false):"");render(false);return}
  codMsg(j.reason==="captcha"?"ما تم التحقق الأمني. جرّب مرة ثانية أو أرسل الطلب بالخاص.":j.reason==="fields"?"تأكد من الاسم والجوال.":j.reason==="limit"?"وصلت للحد اليومي لطلبات الدفع عند الاستلام. تواصل معنا بالخاص.":j.reason==="max"?"الطلبات الكبيرة ما تمشي بالدفع عند الاستلام، ادفع أونلاين أو أرسل الطلب بالخاص.":"ما تم إرسال الطلب، جرّب مرة ثانية أو أرسله بالخاص.",true)
 }catch(_){codMsg("ما فيه اتصال، جرّب مرة ثانية.",true)}
 t.disabled=false
});
(()=>{try{const q=new URLSearchParams(location.search);if(q.get("pay")==="done"&&q.get("id")){const id=q.get("id"),st=q.get("status");history.replaceState(null,"",location.pathname);
 if(st==="paid")payConfirm(id);else{$("#payform").innerHTML=`<p class="inote">ما تمت عملية الدفع (${esc(q.get("message")||st||"")}). تقدر تحاول مرة ثانية من «طلبي».</p>`;$("#paybg").hidden=false}}}catch(_){}})();
loadPts();render(false);applyLang();
/* QR on the invoice / packaging label opens the tracker: ?track=1&o=<order number> */
(()=>{try{const q=new URLSearchParams(location.search);if(q.get("track")){TRKO=(q.get("o")||"").replace(/\D/g,"").slice(0,8);setTimeout(()=>openPol("track"),500)}}catch(_){}})();

/* ?ar=1 (link copied from the installed app): open the customise page + 3D, then paintAR starts the AR build by itself */
if(/[?&]ar=1(&|$)/.test(location.search)){let n=0;const t=setInterval(()=>{const e=document.querySelector("[data-edit]");if(e){clearInterval(t);e.click()}else if(++n>40)clearInterval(t)},300)}

/* Saudi riyal sign U+20C1: shown instead of the word after a number only where the device font has the glyph (else the word stays) */
(()=>{let ok=false;try{const x=document.createElement("canvas").getContext("2d");x.font="24px sans-serif";const w=ch=>x.measureText(ch).width,a=w("\u20C1");ok=a>4&&Math.abs(a-w("\u20C2"))>.01&&Math.abs(a-w("\u20C3"))>.01}catch(_){}
 if(!ok)return;
 const RE=/(\d)[\s\u00a0]*ريال(?![\u0621-\u064A])/g,BAD=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|INPUT)$/;
 const fix=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;const L=[];while(n=w.nextNode())if(n.nodeValue.indexOf("ريال")>-1&&!BAD.test(n.parentNode.nodeName))L.push(n);L.forEach(n=>{n.nodeValue=n.nodeValue.replace(RE,"$1\u00a0\u20C1")})};
 let t=0;const go=()=>{t=0;fix(document.body)};
 new MutationObserver(()=>{if(!t)t=setTimeout(go,0)}).observe(document.body,{childList:true,subtree:true,characterData:true});go()})();

