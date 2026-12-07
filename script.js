const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Urdu translations (Urdu script) ---------- */
const UR = {
  "Services": "خدمات",
  "Tools & Platforms": "ٹولز اور پلیٹ فارمز",
  "Tools and platforms I work with": "وہ ٹولز اور پلیٹ فارمز جن پر میں کام کرتا ہوں",
  "The advertising platforms, social media apps and creative tools I use to plan, design and publish campaigns.": "ایڈورٹائزنگ پلیٹ فارمز، سوشل میڈیا ایپس اور تخلیقی ٹولز جو میں مہمات کی منصوبہ بندی، ڈیزائن اور پبلشنگ کے لیے استعمال کرتا ہوں۔",
  "Facebook": "فیس بک",
  "Instagram": "انسٹاگرام",
  "TikTok": "ٹک ٹاک",
  "Google Ads": "گوگل ایڈز",
  "Canva": "کینوا",
  "Google Flow": "گوگل فلو",
  "Leonardo AI": "لیونارڈو اے آئی",
  "Skills": "مہارتیں",
  "Experience": "تجربہ",
  "Portfolio": "پورٹ فولیو",
  "About": "ہمارے بارے میں",
  "Process": "ہمارا طریقۂ کار",
  "FAQ": "عمومی سوالات",
  "Contact": "رابطہ",
  "Get Free Quote": "مفت کوٹیشن حاصل کریں",

  "Innovation & Technology • Digital Growth Studio": "انوویشن اور ٹیکنالوجی • ڈیجیٹل گروتھ اسٹوڈیو",
  "We build": "ہم بناتے ہیں",
  "Targeted Paid Ads": "ٹارگیٹڈ پیڈ ایڈز",
  "Lead Generation Campaigns": "لیڈ جنریشن مہمات",
  "AI Promo Videos": "اے آئی پروموشنل ویڈیوز",
  "Canva Ad Designs": "کینوا ایڈ ڈیزائنز",
  "Vynoraq is an innovation and technology studio founded by Ahmad Tariq in Punjab. We run your ads, craft your creatives and make promo videos that bring customers to your business.":
    "Vynoraq ایک انوویشن اور ٹیکنالوجی اسٹوڈیو ہے جس کی بنیاد احمد طارق نے پنجاب میں رکھی۔ ہم آپ کے اشتہارات چلاتے ہیں، کریٹیوز تیار کرتے ہیں اور ایسی پروموشنل ویڈیوز بناتے ہیں جو آپ کے کاروبار کے لیے گاہک لاتی ہیں۔",
  "Explore Verified Results": "تصدیق شدہ نتائج دیکھیں",
  "Chat on WhatsApp": "واٹس ایپ پر بات کریں",
  "Verified Meta Ad Reach": "میٹا ایڈز کی تصدیق شدہ رسائی",
  "Targeted Ad Impressions": "ٹارگیٹڈ ایڈز کے امپریشنز",
  "Advertising Platforms": "ایڈورٹائزنگ پلیٹ فارمز",
  "Services Offered": "پیش کی جانے والی خدمات",

  "Everything your brand needs to grow with ads": "آپ کے برانڈ کو اشتہارات سے بڑھانے کے لیے سب کچھ",
  "Ads, creatives and promo videos from one team, so every piece works together.": "اشتہارات، کریٹیوز اور پروموشنل ویڈیوز ایک ہی ٹیم سے، تاکہ ہر چیز مل کر کام کرے۔",
  "Meta Ads Management": "میٹا ایڈز مینجمنٹ",
  "Setup, targeting and management of Facebook and Instagram ad campaigns.": "فیس بک اور انسٹاگرام کی ایڈ مہمات کا سیٹ اپ، ٹارگیٹنگ اور مینجمنٹ۔",
  "Google Ads Management": "گوگل ایڈز مینجمنٹ",
  "Search and Display campaigns that reach people looking for your service.": "سرچ اور ڈسپلے مہمات جو آپ کی سروس تلاش کرنے والوں تک پہنچتی ہیں۔",
  "TikTok Ads Management": "ٹک ٹاک ایڈز مینجمنٹ",
  "Short-form video ad campaigns made for the TikTok feed.": "ٹک ٹاک فیڈ کے لیے بنی مختصر ویڈیو ایڈ مہمات۔",
  "Campaigns built to bring you enquiries and leads from the right audience.": "ایسی مہمات جو درست آڈینس سے آپ کے لیے انکوائریاں اور لیڈز لاتی ہیں۔",
  "Social Media Advertisement Design": "سوشل میڈیا ایڈورٹائزمنٹ ڈیزائن",
  "Canva ad creatives and posters that keep your brand consistent everywhere.": "کینوا ایڈ کریٹیوز اور پوسٹرز جو آپ کے برانڈ کو ہر جگہ یکساں رکھتے ہیں۔",
  "AI Promotional Video Creation": "اے آئی پروموشنل ویڈیو تخلیق",
  "Commercials and reels that show your product clearly and hold attention.": "کمرشلز اور ریلز جو آپ کی پروڈکٹ واضح دکھاتے ہیں اور توجہ برقرار رکھتے ہیں۔",

  "My Skills: Meta, Google & TikTok Ads": "میری مہارتیں: میٹا، گوگل اور ٹک ٹاک ایڈز",
  "The platforms I can run your advertising on.": "وہ پلیٹ فارمز جن پر میں آپ کی ایڈورٹائزنگ چلا سکتا ہوں۔",
  "Facebook & Instagram Advertising": "فیس بک اور انسٹاگرام ایڈورٹائزنگ",
  "Lead generation and awareness campaigns on Facebook and Instagram, from audience targeting to ad creatives and campaign setup.": "فیس بک اور انسٹاگرام پر لیڈ جنریشن اور آگاہی مہمات، آڈینس ٹارگیٹنگ سے ایڈ کریٹیوز اور مہم کے سیٹ اپ تک۔",
  "✔ Skill + Practical Experience": "✔ مہارت + عملی تجربہ",
  "See campaign experience →": "مہم کا تجربہ دیکھیں ←",
  "Search & Display Advertising": "سرچ اور ڈسپلے ایڈورٹائزنگ",
  "Search campaigns for people already looking for your service, and Display ads that keep your brand visible across websites.": "ان لوگوں کے لیے سرچ مہمات جو پہلے سے آپ کی سروس تلاش کر رہے ہیں، اور ڈسپلے ایڈز جو ویب سائٹس پر آپ کا برانڈ نمایاں رکھتے ہیں۔",
  "Platform Skill": "پلیٹ فارم مہارت",
  "Short-Form Video Advertising": "مختصر ویڈیو ایڈورٹائزنگ",
  "Short, attention-holding video ads built for the TikTok feed, using AI video and creative design.": "ٹک ٹاک فیڈ کے لیے مختصر، توجہ برقرار رکھنے والے ویڈیو ایڈز، اے آئی ویڈیو اور تخلیقی ڈیزائن کے ساتھ۔",

  "Campaign Experience": "مہم کا تجربہ",
  "My Practical Experience": "میرا عملی تجربہ",
  "A real Meta Ads Lead Generation campaign and a walkthrough of how I set up and publish ads. Click any image to view it full screen.": "میٹا ایڈز کی ایک حقیقی لیڈ جنریشن مہم اور ایڈز سیٹ اپ اور پبلش کرنے کا مکمل طریقہ۔ کسی بھی تصویر پر کلک کر کے فل اسکرین میں دیکھیں۔",
  "✔ Verified Results": "✔ تصدیق شدہ نتائج",
  "Meta Ads Lead Generation Campaign": "میٹا ایڈز لیڈ جنریشن مہم",
  "Reach": "رسائی",
  "Impressions": "امپریشنز",
  "Total Spend": "کل خرچ",
  "Objective": "مقصد",
  "Lead Generation": "لیڈ جنریشن",
  "Budget": "بجٹ",
  "Ads Manager Proof": "ایڈز مینیجر کا ثبوت",
  "Feed & Reel Preview": "فیڈ اور ریل کا پریویو",
  "Campaign Demonstration": "مہم کا عملی مظاہرہ",
  "Ad Setup to Publish Walkthrough": "ایڈ سیٹ اپ سے پبلش تک کا طریقہ",
  "A video walkthrough of the complete ad setup and publishing process.": "ایڈ سیٹ اپ اور پبلش کرنے کے مکمل عمل کی ویڈیو۔",
  "Google Ads and TikTok Ads are shown as platform skills. Campaign results will be added only when real campaign data is available.": "گوگل ایڈز اور ٹک ٹاک ایڈز پلیٹ فارم مہارتوں کے طور پر دکھائے گئے ہیں۔ مہم کے نتائج صرف اصل ڈیٹا دستیاب ہونے پر شامل کیے جائیں گے۔",

  "My Creative Work": "میرا تخلیقی کام",
  "Canva ad designs and AI promotional videos. Click any image to view it full screen.": "کینوا ایڈ ڈیزائنز اور اے آئی پروموشنل ویڈیوز۔ کسی بھی تصویر پر کلک کر کے فل اسکرین میں دیکھیں۔",
  "All Creative Work": "تمام تخلیقی کام",
  "Canva Designs": "کینوا ڈیزائنز",
  "AI Promo Video": "اے آئی پروموشنل ویڈیو",
  "Canva Design": "کینوا ڈیزائن",

  "Meet the founder": "بانی سے ملیں",
  "Who you will be working with.": "آپ کس کے ساتھ کام کریں گے۔",
  "Founder of Vynoraq": "Vynoraq کے بانی",
  "Hi, I’m Ahmad Tariq, founder of Vynoraq, a digital growth studio based in Sahiwal, Punjab. I help businesses get more customers through paid ads, AI-powered promo videos and clean ad creatives.":
    "السلام علیکم! میں احمد طارق ہوں، Vynoraq کا بانی، جو ساہیوال، پنجاب میں قائم ایک ڈیجیٹل گروتھ اسٹوڈیو ہے۔ میں پیڈ ایڈز، اے آئی پروموشنل ویڈیوز اور صاف ایڈ کریٹیوز کے ذریعے کاروباروں کو زیادہ گاہک دلانے میں مدد کرتا ہوں۔",
  "Instead of hiring separate people for your ads, your creatives and your videos, you work with one person who understands how all three connect. You talk to me directly, and every project starts with clear terms.":
    "اشتہارات، کریٹیوز اور ویڈیوز کے لیے الگ الگ لوگ رکھنے کے بجائے آپ ایک ایسے شخص کے ساتھ کام کرتے ہیں جو سمجھتا ہے کہ یہ تینوں کیسے جڑے ہیں۔ آپ مجھ سے براہِ راست بات کرتے ہیں، اور ہر پروجیکٹ واضح شرائط کے ساتھ شروع ہوتا ہے۔",
  "Direct communication with the founder": "بانی سے براہِ راست رابطہ",
  "One person for ads, creatives and videos": "ایڈز، کریٹیوز اور ویڈیوز کے لیے ایک ہی شخص",
  "Clear terms before work starts": "کام شروع ہونے سے پہلے واضح شرائط",
  "TikTok Ads": "ٹک ٹاک ایڈز",
  "AI Video": "اے آئی ویڈیو",

  "How we work": "ہم کیسے کام کرتے ہیں",
  "Three clear steps from idea to customers.": "آئیڈیا سے گاہکوں تک تین واضح مراحل۔",
  "Plan Your Campaign": "اپنی مہم کی منصوبہ بندی کریں",
  "We agree on your goal, audience and ad budget so the campaign has a clear direction.": "ہم آپ کا مقصد، آڈینس اور ایڈ بجٹ طے کرتے ہیں تاکہ مہم کی سمت واضح ہو۔",
  "Craft High-Impact Creatives": "اثر انگیز کریٹیوز تیار کریں",
  "Posters, posts and promo videos designed to stop the scroll and sell.": "پوسٹرز، پوسٹس اور پروموشنل ویڈیوز جو توجہ روکیں اور فروخت بڑھائیں۔",
  "Launch & Scale Paid Ads": "پیڈ ایڈز لانچ کریں اور بڑھائیں",
  "We launch targeted campaigns, review the numbers and scale what works.": "ہم ٹارگیٹڈ مہمات شروع کرتے ہیں، اعداد و شمار دیکھتے ہیں اور جو کام کر رہا ہو اسے بڑھاتے ہیں۔",

  "Frequently asked questions": "اکثر پوچھے جانے والے سوالات",
  "Clear answers about payment, budget and how we work, so there are no surprises later.": "ادائیگی، بجٹ اور کام کے طریقے کے بارے میں واضح جوابات، تاکہ بعد میں کوئی الجھن نہ رہے۔",
  "How does a project start?": "پروجیکٹ کیسے شروع ہوتا ہے؟",
  "You message me on WhatsApp or send the form with your business details and goals. I review it, suggest the best plan and confirm the scope and price in writing before any work begins.":
    "آپ مجھے واٹس ایپ پر پیغام بھیجیں یا فارم میں اپنے کاروبار کی تفصیل اور مقاصد لکھیں۔ میں اسے دیکھ کر بہترین پلان تجویز کرتا ہوں اور کام شروع ہونے سے پہلے دائرۂ کار اور قیمت تحریری طور پر طے کرتا ہوں۔",
  "How does payment work?": "ادائیگی کیسے ہوتی ہے؟",
  "I take 50% advance payment to start the work, and the remaining 50% is paid on completion. This is agreed upfront so there are no disagreements later.":
    "کام شروع کرنے کے لیے 50% ایڈوانس ادائیگی لی جاتی ہے، اور باقی 50% کام مکمل ہونے پر ادا کی جاتی ہے۔ یہ پہلے ہی طے ہو جاتا ہے تاکہ بعد میں کوئی تنازع نہ ہو۔",
  "Is the ad budget included in your price?": "کیا اشتہارات کا بجٹ آپ کی قیمت میں شامل ہے؟",
  "No. The ad budget is separate and decided by you. It is spent directly on Meta, Google or TikTok, while my fee covers the planning, creatives, setup and management of the campaign.":
    "نہیں۔ ایڈ بجٹ الگ ہوتا ہے اور اس کا فیصلہ آپ خود کرتے ہیں۔ یہ براہِ راست میٹا، گوگل یا ٹک ٹاک پر خرچ ہوتا ہے، جبکہ میری فیس مہم کی منصوبہ بندی، کریٹیوز، سیٹ اپ اور مینجمنٹ کی ہے۔",
  "Can you guarantee sales or results?": "کیا آپ سیلز یا نتائج کی گارنٹی دیتے ہیں؟",
  "No honest marketer can guarantee exact sales. What I promise is a clear strategy, quality work and open reporting of the numbers, so you can see what is working.":
    "کوئی بھی ایماندار مارکیٹر ٹھیک ٹھیک سیلز کی گارنٹی نہیں دے سکتا۔ میں واضح حکمتِ عملی، معیاری کام اور اعداد و شمار کی کھلی رپورٹنگ کا وعدہ کرتا ہوں، تاکہ آپ دیکھ سکیں کہ کیا کام کر رہا ہے۔",
  "How long does a project take?": "پروجیکٹ میں کتنا وقت لگتا ہے؟",
  "It depends on the scope. A set of social posts is faster than a full ad campaign with creatives and video. I confirm the delivery time with you before we start.":
    "یہ کام کی نوعیت پر منحصر ہے۔ سوشل پوسٹس کا سیٹ کریٹیوز اور ویڈیو والی مکمل ایڈ مہم سے جلدی بنتا ہے۔ شروع کرنے سے پہلے میں آپ کے ساتھ ڈیلیوری کا وقت طے کر لیتا ہوں۔",
  "What do you need from me to get started?": "شروع کرنے کے لیے مجھے آپ کو کیا دینا ہوگا؟",
  "Your business name, logo, products or services, your goal and any brand colors you prefer. For ads, I will also need access to your Facebook page or ad account.":
    "آپ کے کاروبار کا نام، لوگو، پروڈکٹس یا سروسز، آپ کا مقصد اور آپ کے پسندیدہ برانڈ رنگ۔ اشتہارات کے لیے آپ کے فیس بک پیج یا ایڈ اکاؤنٹ تک رسائی بھی درکار ہوگی۔",

  "Free Audit": "مفت آڈٹ",
  "Get a free 3-point page or website audit": "اپنا مفت 3 نکاتی پیج یا ویب سائٹ آڈٹ حاصل کریں",
  "Send me your Facebook page, Instagram page or website link. I will review it and send you 3 clear, practical improvements. No cost and no obligation.":
    "مجھے اپنے فیس بک پیج، انسٹاگرام پیج یا ویب سائٹ کا لنک بھیجیں۔ میں اس کا جائزہ لے کر آپ کو 3 واضح اور عملی بہتریاں بھیجوں گا۔ کوئی فیس نہیں اور کوئی پابندی نہیں۔",
  "Request Free Audit": "مفت آڈٹ کی درخواست کریں",
  "Or use the form below": "یا نیچے فارم استعمال کریں",
  "What I look at": "میں کیا دیکھتا ہوں",
  "First impression and design": "پہلا تاثر اور ڈیزائن",
  "Clarity of your offer and call to action": "آپ کی پیشکش اور کال ٹو ایکشن کی وضاحت",
  "Ad and content opportunities": "اشتہارات اور کانٹینٹ کے مواقع",

  "Let’s grow your business": "آئیے، آپ کا کاروبار بڑھائیں",
  "Tell us what you need and we will reply as soon as possible.": "بتائیں آپ کو کیا چاہیے، ہم جلد از جلد جواب دیں گے۔",
  "WhatsApp": "واٹس ایپ",
  "Email": "ای میل",
  "Location": "مقام",
  "Chat With Us on WhatsApp": "واٹس ایپ پر ہم سے بات کریں",
  "Full name": "پورا نام",
  "Email address": "ای میل ایڈریس",
  "Service": "خدمت",
  "Free 3-Point Audit": "مفت 3 نکاتی آڈٹ",
  "Project details": "پروجیکٹ کی تفصیل",
  "Send Inquiry": "انکوائری بھیجیں",
  "Please enter your name, a valid email address and your project details.": "براہِ کرم اپنا نام، درست ای میل ایڈریس اور پروجیکٹ کی تفصیل لکھیں۔",
  "Opening your email app with the message ready to send.": "آپ کی ای میل ایپ کھل رہی ہے، پیغام بھیجنے کے لیے تیار ہے۔",

  "Vynoraq is an innovation and technology studio helping brands grow with paid ads, AI videos and creative design.": "Vynoraq ایک انوویشن اور ٹیکنالوجی اسٹوڈیو ہے جو پیڈ ایڈز، اے آئی ویڈیوز اور تخلیقی ڈیزائن سے برانڈز کو بڑھنے میں مدد دیتا ہے۔",
  "Quick Links": "فوری لنکس",
  "Direct Contact": "براہِ راست رابطہ",
  "© 2026 Vynoraq — Innovation & Technology": "© 2026 Vynoraq — انوویشن اور ٹیکنالوجی",
  "Chat with us on WhatsApp": "واٹس ایپ پر ہم سے بات کریں"
};
const norm = s => s.replace(/\s+/g, " ").trim();
const orig = new WeakMap();
let lang = "en";
try { lang = localStorage.getItem("vq-lang") === "ur" ? "ur" : "en"; } catch (e) {}
const tr = s => (lang === "ur" && UR[norm(s)]) || s;

/* Language button label */
$('.lang [data-l="ur"]').textContent = "اردو";

/* ---------- Creative work data ---------- */
const VIDEOS = [
  ["UrbanWear Men's Collection Promo", "clothpromo"],
  ["FoodCafe Wood-Fired Pizza Commercial", "restaurantpromo"],
  ["TechZone Smart Bottle Launch Ad", "techpromo"]
];
const DESIGNS = [
  ["img1.webp", "UrbanWear Winter Coat Ad"],
  ["img2.jpg", "UrbanWear Casual T-Shirt Promo"],
  ["img3.jpg", "UrbanWear Flat 55% Off Sale"],
  ["img4.webp", "FoodCafe Gourmet Burger Poster"],
  ["simosa.JPG", "Samosa Promo Creative"],
  ["img6.jpg", "FoodCafe Crispy Snacks & Combo Ad"],
  ["img7.jpg", "TechZone Wireless Headphones Ad"],
  ["watch.jpg", "Smart Watch Feature Banner"],
  ["img9.jpg", "TechZone Smart Temperature Bottle Ad"]
];

/* ---------- Build portfolio cards ---------- */
$("#pgrid").insertAdjacentHTML("beforeend",
  VIDEOS.map(([t, f]) => `
  <article class="pcard" data-cat="video">
    <video controls preload="metadata" playsinline><source src="${f}.mp4" type="video/mp4"></video>
    <div class="pbody"><span class="tag">AI Promo Video</span><h3>${t}</h3></div>
  </article>`).join("") +
  DESIGNS.map(([img, t]) => `
  <article class="pcard" data-cat="design">
    <img class="thumb zoom" src="${img}" alt="${t}" style="${img === 'img2.jpg' ? 'transform: rotate(-90deg); object-fit: contain;' : ''}">
    <div class="pbody"><span class="tag">Canva Design</span><h3>${t}</h3></div>
  </article>`).join(""));

/* ---------- Filter tabs ---------- */
$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(t => t.classList.toggle("on", t === tab));
  const f = tab.dataset.f;
  $$("#pgrid .pcard").forEach(c => { c.hidden = !(f === "all" || c.dataset.cat === f); });
}));

/* ---------- Campaign demo video: hide card if file is missing ---------- */
const demoSrc = $("#demoVideo source");
if (demoSrc) demoSrc.addEventListener("error", () => { $("#democard").hidden = true; });

/* ---------- Lightbox ---------- */
const lb = $("#lb"), lbImg = $("img", lb);
const openLb = src => { lbImg.src = src; lb.hidden = false; document.body.style.overflow = "hidden"; };
const closeLb = () => { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; };
document.addEventListener("click", e => {
  const img = e.target.closest("img.zoom");
  const btn = e.target.closest("[data-zoom]");
  if (img) openLb(img.src);
  else if (btn) openLb(btn.dataset.zoom);
});
lb.addEventListener("click", e => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* ---------- Mobile menu ---------- */
const burger = $("#burger"), menu = $("#menu");
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });

/* ---------- Typing headline ---------- */
const words = ["Targeted Paid Ads", "Lead Generation Campaigns", "AI Promo Videos", "Canva Ad Designs"];
const typed = $("#typed");
let wi = 0, ci = 0, del = false;
(function tick() {
  const w = tr(words[wi]);
  ci = Math.min(ci + (del ? -1 : 1), w.length);
  typed.textContent = w.slice(0, ci);
  let delay = del ? 40 : 85;
  if (!del && ci === w.length) { del = true; delay = 1500; }
  else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 400; }
  setTimeout(tick, delay);
})();

/* ---------- Count-up on scroll ---------- */
const fmt = (el, v) => el.textContent = (el.dataset.prefix || "") + Math.round(v).toLocaleString("en-US") + (el.dataset.suffix || "");
function countUp(el) {
  const target = +el.dataset.count, dur = 1600, t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1);
    fmt(el, target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); }
  }), { threshold: .4 });
  $$("[data-count]").forEach(el => { fmt(el, 0); io.observe(el); });
}

/* ---------- Contact form (opens pre-filled email) ---------- */
const EMAIL = "ahmaddigitalsolutionhelp@gmail.com";
const form = $("#f"), msg = $("#msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#n").value.trim(), em = $("#e").value.trim(), s = $("#s").value, m = $("#m").value.trim();
  if (!n || !m || !/^\S+@\S+\.\S+$/.test(em)) {
    msg.className = "msg err";
    msg.textContent = tr("Please enter your name, a valid email address and your project details.");
    return;
  }
  msg.className = "msg";
  msg.textContent = tr("Opening your email app with the message ready to send.");
  const body = `Name: ${n}\nEmail: ${em}\nService: ${s}\n\n${m}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry: " + s)}&body=${encodeURIComponent(body)}`;
});


/* ---------- Social links (add your profile links between the quotes) ---------- */
const SOCIAL = {
  facebook: "",
  instagram: "",
  tiktok: ""
};
const ICONS = {
  whatsapp: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.5z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17.500 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.500 2c.3 2.600 1.800 4.200 4.500 4.400v3.200c-1.600.1-3-.4-4.500-1.300v6.200a6.200 6.200 0 1 1-6.200-6.200c.4 0 .7 0 1 .1v3.300a3 3 0 1 0 2 2.800V2h3.200z"/></svg>'
};
(function () {
  const box = $("#social");
  if (!box) return;
  const links = { whatsapp: "https://wa.me/923247720624", ...SOCIAL };
  box.innerHTML = Object.keys(links).filter(k => links[k]).map(k =>
    `<a href="${links[k]}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a>`).join("");
})();

/* ---------- Scroll reveal ---------- */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const rio = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
  }), { threshold: .12 });
  $$(".scard,.pf,.xcard,.pcard,.step,.stat,.acard,.atext,.faq details").forEach(el => { el.classList.add("rv"); rio.observe(el); });
}

/* ---------- Apply language (keep this block last) ---------- */
function loadUrduFont() {
  if ($("#urfont")) return;
  const l = document.createElement("link");
  l.id = "urfont";
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap";
  document.head.appendChild(l);
}
function applyLang() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => {
      const p = n.parentElement;
      return (!p || /^(SCRIPT|STYLE)$/.test(p.tagName) || p.id === "typed")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    let o = orig.get(n);
    if (o === undefined) {
      o = n.nodeValue;
      if (!norm(o)) return;
      orig.set(n, o);
      if (n.parentElement.tagName === "OPTION") n.parentElement.value = norm(o);
    }
    const t = lang === "ur" && UR[norm(o)];
    n.nodeValue = t ? o.match(/^\s*/)[0] + t + o.match(/\s*$/)[0] : o;
  });
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem("vq-lang", l); } catch (e) {}
  if (l === "ur") loadUrduFont();
  document.documentElement.lang = l === "ur" ? "ur" : "en";
  document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
  $$(".lang button").forEach(b => {
    const on = b.dataset.l === l;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
  applyLang();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.l)));
setLang(lang);
