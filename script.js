const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Image extension fallback (tries jpg, png, jpeg, webp) ---------- */
const EXTS = ["webp", "jpg", "png", "jpeg", "JPG", "PNG"];

function nx(el) {
  const i = (+el.dataset.i || 0) + 1;
  if (i < EXTS.length) { el.dataset.i = i; el.src = el.dataset.b + "." + EXTS[i]; }
  else { el.onerror = null; }
}

/* ---------- Urdu translations (Urdu script) ---------- */
const UR = {
  "Services": "خدمات",
  "Portfolio": "پورٹ فولیو",
  "About": "ہمارے بارے میں",
  "Process": "ہمارا طریقۂ کار",
  "FAQ": "عمومی سوالات",
  "Contact": "رابطہ",
  "Get Free Quote": "مفت کوٹیشن حاصل کریں",

  "Innovation & Technology • Digital Growth Studio": "انوویشن اور ٹیکنالوجی • ڈیجیٹل گروتھ اسٹوڈیو",
  "We build": "ہم بناتے ہیں",
  "Profitable Paid Ads": "منافع بخش پیڈ ایڈز",
  "E-Commerce Websites": "ای کامرس ویب سائٹس",
  "AI Promo Videos": "اے آئی پروموشنل ویڈیوز",
  "Canva Brand Designs": "کینوا برانڈ ڈیزائنز",
  "Vynoraq is an innovation and technology studio founded by Ahmad Tariq in Sahiwal, Punjab. We build your store, craft your creatives and launch ads that bring customers to your business.":
    "Vynoraq ایک انوویشن اور ٹیکنالوجی اسٹوڈیو ہے جس کی بنیاد احمد طارق نے ساہیوال، پنجاب میں رکھی۔ ہم آپ کا اسٹور بناتے ہیں، کریٹیوز تیار کرتے ہیں اور ایسے اشتہارات چلاتے ہیں جو آپ کے کاروبار کے لیے گاہک لاتے ہیں۔",
  "Explore Verified Results": "تصدیق شدہ نتائج دیکھیں",
  "Chat on WhatsApp": "واٹس ایپ پر بات کریں",
  "Verified Meta Ad Reach": "میٹا ایڈز کی تصدیق شدہ رسائی",
  "Targeted Ad Impressions": "ٹارگیٹڈ ایڈز کے امپریشنز",
  "Web, Ads, Video & Design Projects": "ویب، ایڈز، ویڈیو اور ڈیزائن پروجیکٹس",
  "Client Satisfaction Focus": "کلائنٹ کے اطمینان پر توجہ",

  "Everything your brand needs to grow online": "آپ کے برانڈ کو آن لائن بڑھانے کے لیے سب کچھ",
  "Websites, ads and creatives from one team, so every piece works together.": "ویب سائٹس، اشتہارات اور کریٹیوز ایک ہی ٹیم سے، تاکہ ہر چیز مل کر کام کرے۔",
  "E-Commerce & Front-End Web Development": "ای کامرس اور فرنٹ اینڈ ویب ڈویلپمنٹ",
  "Fast, responsive stores and business websites built with HTML5, CSS3 and JavaScript.": "HTML5، CSS3 اور JavaScript سے بنے تیز اور ریسپانسو اسٹورز اور بزنس ویب سائٹس۔",
  "Meta & Google Paid Ads": "میٹا اور گوگل پیڈ ایڈز",
  "Targeted campaigns on Facebook, Instagram and Google Search that reach buyers.": "فیس بک، انسٹاگرام اور گوگل سرچ پر ٹارگیٹڈ مہمات جو خریداروں تک پہنچتی ہیں۔",
  "AI Promotional Videos": "اے آئی پروموشنل ویڈیوز",
  "Commercials and reels that show your product clearly and hold attention.": "کمرشلز اور ریلز جو آپ کی پروڈکٹ واضح دکھاتے ہیں اور توجہ برقرار رکھتے ہیں۔",
  "Canva Brand & Ad Design": "کینوا برانڈ اور ایڈ ڈیزائن",
  "Social media kits and posters that keep your brand consistent everywhere.": "سوشل میڈیا کٹس اور پوسٹرز جو آپ کے برانڈ کو ہر جگہ یکساں رکھتے ہیں۔",

  "Verified results and recent work": "تصدیق شدہ نتائج اور حالیہ کام",
  "Click any image to view it full screen.": "کسی بھی تصویر پر کلک کر کے اسے فل اسکرین میں دیکھیں۔",
  "All Projects": "تمام پروجیکٹس",
  "Paid Ads Proof": "پیڈ ایڈز کا ثبوت",
  "E-Commerce & Web": "ای کامرس اور ویب",
  "Canva Designs": "کینوا ڈیزائنز",
  "✔ Verified Results": "✔ تصدیق شدہ نتائج",
  "Real Estate & Local Services Meta Campaign": "ریئل اسٹیٹ اور لوکل سروسز کے لیے میٹا مہم",
  "Reach": "رسائی",
  "Impressions": "امپریشنز",
  "Total Spend": "کل خرچ",
  "Ads Manager Proof": "ایڈز مینیجر کا ثبوت",
  "Feed & Reel Preview": "فیڈ اور ریل کا پریویو",
  "Search Network": "سرچ نیٹ ورک",
  "● Pending: Live Campaign Launching Soon": "● زیرِ التواء: لائیو مہم جلد شروع ہوگی",
  "High-Intent Google Search Campaign": "ہائی انٹینٹ گوگل سرچ مہم",
  "Search ads built to reach people who are already looking for the service. Results will be added once the campaign has real data.":
    "ایسے سرچ ایڈز جو ان لوگوں تک پہنچتے ہیں جو پہلے سے اس سروس کو تلاش کر رہے ہیں۔ مہم کا اصل ڈیٹا آنے پر نتائج یہاں شامل کیے جائیں گے۔",
  "Budget": "بجٹ",
  "Network": "نیٹ ورک",
  "Search": "سرچ",
  "Match type": "میچ کی قسم",
  "Phrase": "فریز",
  "View Live Website": "لائیو ویب سائٹ دیکھیں",
  "AI Promo Video": "اے آئی پروموشنل ویڈیو",
  "Canva Design": "کینوا ڈیزائن",
  "Restaurant website with menu highlights and easy ordering.": "ریسٹورنٹ ویب سائٹ جس میں مینو کی جھلکیاں اور آسان آرڈرنگ ہے۔",
  "Responsive website built with HTML, CSS and JavaScript.": "HTML، CSS اور JavaScript سے بنی ریسپانسو ویب سائٹ۔",

  "Meet the founder": "بانی سے ملیں",
  "Who you will be working with.": "آپ کس کے ساتھ کام کریں گے۔",
  "Founder of Vynoraq": "Vynoraq کے بانی",
  "Hi, I’m Ahmad Tariq, founder of Vynoraq, a digital growth studio based in Sahiwal, Punjab. I help businesses get more customers through paid ads, AI-powered creatives and clean, fast websites.":
    "السلام علیکم! میں احمد طارق ہوں، Vynoraq کا بانی، جو ساہیوال، پنجاب میں قائم ایک ڈیجیٹل گروتھ اسٹوڈیو ہے۔ میں پیڈ ایڈز، اے آئی کریٹیوز اور صاف، تیز ویب سائٹس کے ذریعے کاروباروں کو زیادہ گاہک دلانے میں مدد کرتا ہوں۔",
  "Instead of hiring separate people for your website, your content and your ads, you work with one person who understands how all three connect. You talk to me directly, and every project starts with clear terms.":
    "ویب سائٹ، کانٹینٹ اور اشتہارات کے لیے الگ الگ لوگ رکھنے کے بجائے آپ ایک ایسے شخص کے ساتھ کام کرتے ہیں جو سمجھتا ہے کہ یہ تینوں کیسے جڑے ہیں۔ آپ مجھ سے براہِ راست بات کرتے ہیں، اور ہر پروجیکٹ واضح شرائط کے ساتھ شروع ہوتا ہے۔",
  "Direct communication with the founder": "بانی سے براہِ راست رابطہ",
  "One person for web, ads and creatives": "ویب، ایڈز اور کریٹیوز کے لیے ایک ہی شخص",
  "Clear terms before work starts": "کام شروع ہونے سے پہلے واضح شرائط",

  "How we work": "ہم کیسے کام کرتے ہیں",
  "Three clear steps from idea to customers.": "آئیڈیا سے گاہکوں تک تین واضح مراحل۔",
  "Build Your Store & Website": "اپنا اسٹور اور ویب سائٹ بنائیں",
  "A fast, mobile-friendly website that is ready to take orders and enquiries.": "ایک تیز، موبائل فرینڈلی ویب سائٹ جو آرڈرز اور انکوائریاں لینے کے لیے تیار ہو۔",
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
  "No. The ad budget is separate and decided by you. It is spent directly on Meta or Google, while my fee covers the planning, creatives, setup and management of the campaign.":
    "نہیں۔ ایڈ بجٹ الگ ہوتا ہے اور اس کا فیصلہ آپ خود کرتے ہیں۔ یہ براہِ راست میٹا یا گوگل پر خرچ ہوتا ہے، جبکہ میری فیس مہم کی منصوبہ بندی، کریٹیوز، سیٹ اپ اور مینجمنٹ کی ہے۔",
  "Can you guarantee sales or results?": "کیا آپ سیلز یا نتائج کی گارنٹی دیتے ہیں؟",
  "No honest marketer can guarantee exact sales. What I promise is a clear strategy, quality work and open reporting of the numbers, so you can see what is working.":
    "کوئی بھی ایماندار مارکیٹر ٹھیک ٹھیک سیلز کی گارنٹی نہیں دے سکتا۔ میں واضح حکمتِ عملی، معیاری کام اور اعداد و شمار کی کھلی رپورٹنگ کا وعدہ کرتا ہوں، تاکہ آپ دیکھ سکیں کہ کیا کام کر رہا ہے۔",
  "How long does a project take?": "پروجیکٹ میں کتنا وقت لگتا ہے؟",
  "It depends on the scope. A set of social posts is faster than a full website. I confirm the delivery time with you before we start.":
    "یہ کام کی نوعیت پر منحصر ہے۔ سوشل پوسٹس کا سیٹ مکمل ویب سائٹ سے جلدی بنتا ہے۔ شروع کرنے سے پہلے میں آپ کے ساتھ ڈیلیوری کا وقت طے کر لیتا ہوں۔",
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
  "Sahiwal, Punjab, Pakistan": "ساہیوال، پنجاب، پاکستان",
  "Chat With Us on WhatsApp": "واٹس ایپ پر ہم سے بات کریں",
  "Full name": "پورا نام",
  "Email address": "ای میل ایڈریس",
  "Service": "خدمت",
  "E-Commerce & Web Development": "ای کامرس اور ویب ڈویلپمنٹ",
  "Free 3-Point Audit": "مفت 3 نکاتی آڈٹ",
  "Project details": "پروجیکٹ کی تفصیل",
  "Send Inquiry": "انکوائری بھیجیں",
  "Please enter your name, a valid email address and your project details.": "براہِ کرم اپنا نام، درست ای میل ایڈریس اور پروجیکٹ کی تفصیل لکھیں۔",
  "Opening your email app with the message ready to send.": "آپ کی ای میل ایپ کھل رہی ہے، پیغام بھیجنے کے لیے تیار ہے۔",

  "Vynoraq is an innovation and technology studio helping brands grow with websites, ads and creative content.": "Vynoraq ایک انوویشن اور ٹیکنالوجی اسٹوڈیو ہے جو ویب سائٹس، اشتہارات اور تخلیقی مواد سے برانڈز کو بڑھنے میں مدد دیتا ہے۔",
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

/* ---------- Portfolio data ---------- */
/* [title, description, live link] — shown as a browser-window card with the site name */
const WEB = [
  ["FoodCafe", "Restaurant website with menu highlights and easy ordering.", "https://ahmaddveloper-glitch.github.io/foodcafe/"],
  ["NexaFind", "Responsive website built with HTML, CSS and JavaScript.", "https://ahmaddveloper-glitch.github.io/NexaFind/"]
];
const VIDEOS = [
  ["UrbanWear Men's Collection Promo", "clothpromo"],
  ["FoodCafe Wood-Fired Pizza Commercial", "restaurantpromo"],
  ["TechZone Smart Bottle Launch Ad", "techpromo"]
];
const DESIGNS = [
  ["img1.webp", "UrbanWear Winter Coat Ad"], ["img2.jpg", "UrbanWear Casual T-Shirt Promo"], ["img3.jpg", "UrbanWear Flat 55% Off Sale"],
  ["img4.webp", "FoodCafe Gourmet Burger Poster"], ["img5.jpg", "FoodCafe Hot Pizza Deal Creative"], ["img6.jpg", "FoodCafe Crispy Snacks & Combo Ad"],
  ["img7.jpg", "TechZone Wireless Headphones Ad"], ["img8.jpg", "TechZone Smart Watch Feature Banner"], ["img9.jpg", "TechZone Smart Temperature Bottle Ad"]
];


/* ---------- Build portfolio cards ---------- */
$("#pgrid").insertAdjacentHTML("beforeend",
  WEB.map(([t, d, url]) => `
  <article class="pcard" data-cat="web">
    <div class="mock"><div class="mbar"><i></i><i></i><i></i><span>${url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span></div><div class="mname">${t}</div></div>
    <div class="pbody">
      <span class="tag">E-Commerce &amp; Web</span>
      <h3>${t}</h3><p>${d}</p>
      <div class="acts"><a class="btn btn-p btn-sm" href="${url}" target="_blank" rel="noopener">View Live Website</a></div>
    </div>
  </article>`).join("") +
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
  $$(".pcard").forEach(c => { c.hidden = !(f === "all" || c.dataset.cat === f); });
}));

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
const words = ["Profitable Paid Ads", "E-Commerce Websites", "AI Promo Videos", "Canva Brand Designs"];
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

/* ---------- Apply language (keep this block last) ---------- */
function loadUrduFont() {
  if ($("#urfont")) return;
  const l = document.createElement("link");
  l.id = "urfont";
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap";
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
      if (n.parentElement.tagName === "OPTION") n.parentElement.value = norm(o); /* email subject stays English */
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
