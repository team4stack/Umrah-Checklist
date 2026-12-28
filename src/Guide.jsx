import React from "react";
import {
  BatteryCharging,
  BriefcaseMedical,
  BookOpenCheck,
  Plane,
  Accessibility,
  Droplets,
  Phone,
  FileCheck2,
  ExternalLink,
} from "lucide-react";

const sources = {
  IATA: "https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf",
  "IATA • Baggage":
    "https://www.iata.org/en/programs/cargo/dangerous-goods/dgr-guidance-passengers/",
  "Qatar Airways": "https://www.qatarairways.com/en/baggage/restricted.html",
  flydubai:
    "https://www.flydubai.com/en/flying-with-us/baggage/dangerous-goods",
  FAA: "https://www.faa.gov/hazmat/packsafe/lithium-batteries",
  Emirates:
    "https://www.emirates.com/english/before-you-fly/travel/dangerous-goods-policy/",
  "Saudi MOH":
    "https://www.moh.gov.sa/en/healthawareness/pilgrims-health/pages/default.aspx",
  Nusuk: "https://www.nusuk.sa/en/",
  SFDA: "https://www.sfda.gov.sa/en/news/19049",
  "SFDA • CDS": "https://cds.sfda.gov.sa/",
};
const topics = [
  {
    categories: ["ele", "hc"],
    Icon: BatteryCharging,
    title: ["Power bank aur extra batteries", "پاور بینک اور اضافی بیٹریاں"],
    rules: [
      [
        "Power bank aur extra lithium batteries sirf hand-carry mein rakhein. Agar gate par bag cargo mein ja raha ho to pehle inhein nikaal kar apne paas rakhein.",
        "پاور بینک اور اضافی لیتھیم بیٹریاں صرف دستی سامان میں رکھیں۔ اگر گیٹ پر بیگ کارگو میں بھیج رہے ہوں تو پہلے یہ چیزیں نکال کر اپنے پاس رکھیں۔",
      ],
      [
        "IATA ki had 2 power banks hai, har aik zyada se zyada 100 Wh. Wh ka label saaf hona chahiye. flydubai sirf 1 aur Qatar Airways 2 tak ki ijazat deti hain. Har flight ki airline se tasdeeq karein.",
        "آئی اے ٹی اے کے مطابق زیادہ سے زیادہ ۲ پاور بینک، ہر ایک ۱۰۰ واٹ آور تک۔ واٹ آور کا لیبل واضح ہو۔ فلائی دبئی صرف ایک اور قطر ایئرویز دو تک کی اجازت دیتی ہیں۔ ہر پرواز کی ایئرلائن سے تصدیق کریں۔",
      ],
      [
        "Wh ka hisaab battery ke nominal voltage se karein. Misal ke taur par 20,000 mAh × 3.7 V ÷ 1,000 = 74 Wh. Sirf mAh se faisla na karein.",
        "واٹ آور بیٹری کے درج شدہ اصل وولٹیج سے نکالیں۔ مثلاً ۲۰ ہزار ملی ایمپیئر آور کو ۳٫۷ وولٹ سے ضرب دے کر ایک ہزار پر تقسیم کریں تو ۷۴ واٹ آور بنتے ہیں۔ صرف ملی ایمپیئر آور دیکھ کر فیصلہ نہ کریں۔",
      ],
      [
        "Har extra battery alag pouch mein rakhein ya khule terminals par insulating tape lagayein. Chabiyon aur sikkon se alag rakhein. Phooli, kharab ya company ki wapas mangwai hui battery na le jayein.",
        "ہر اضافی بیٹری الگ تھیلی میں رکھیں یا کھلے سروں پر انسولیٹنگ ٹیپ لگائیں۔ چابیوں اور سکوں سے الگ رکھیں۔ پھولی، خراب یا کمپنی کی واپس منگوائی ہوئی بیٹری نہ لے جائیں۔",
      ],
      [
        "Power bank upar wale locker mein na rakhein. Jahaaz mein ise recharge na karein. Phone charge karne se pehle crew se poochhein. flydubai par istemal mana hai. Garam hone, phoolne ya dhuaan nikalne par foran crew ko batayein.",
        "پاور بینک اوپر والے خانے میں نہ رکھیں۔ جہاز میں اسے چارج نہ کریں۔ فون چارج کرنے سے پہلے عملے سے پوچھیں۔ فلائی دبئی پر استعمال منع ہے۔ گرم ہونے، پھولنے یا دھواں نکلنے پر فوراً عملے کو بتائیں۔",
      ],
    ],
    refs: ["IATA", "flydubai", "Qatar Airways", "FAA"],
  },
  {
    categories: ["car"],
    Icon: Droplets,
    title: ["Liquids, toothpaste aur blades", "مائعات، ٹوتھ پیسٹ اور بلیڈ"],
    rules: [
      [
        "Hand-carry ke liye shampoo, gel, cream aur toothpaste ke 100 ml ya chhote dabbe rakhein. Aadhi bhari bari bottle bhi roki ja sakti hai. Sab ko 1 litre ki transparent zip bag mein rakhein.",
        "دستی سامان میں شیمپو، جیل، کریم اور ٹوتھ پیسٹ کے ۱۰۰ ملی لیٹر یا چھوٹے ڈبے رکھیں۔ آدھی بھری بڑی بوتل بھی روکی جا سکتی ہے۔ سب کو ایک لیٹر کی شفاف بند ہونے والی تھیلی میں رکھیں۔",
      ],
      [
        "Security par bag alag dikhayein. Liquid dawa aur bachay ki ghiza ke liye airport se chhoot ke rules poochhein. Khule razor blades aur qainchi ko mehfooz cover mein check-in bag mein rakhein.",
        "سکیورٹی پر تھیلی الگ دکھائیں۔ مائع دوا اور بچے کی غذا کے لیے ہوائی اڈے سے استثنا کے اصول پوچھیں۔ کھلے ریزر بلیڈ اور قینچی محفوظ غلاف میں بڑے جمع کروائے جانے والے بیگ میں رکھیں۔",
      ],
    ],
    refs: ["Qatar Airways"],
  },
  {
    categories: ["doc"],
    Icon: FileCheck2,
    title: ["Vaccination, Umrah aur Rawdah", "ویکسین، عمرہ اور روضہ"],
    rules: [
      [
        "Saudi MOH ki “Health Requirements for Umrah” mein apne safar ke saal ki hidayaat dekhein. Pakistan se rawangi ke liye polio aur meningitis ACWY ki tareekh aur certificate ki muddat pehle check karein.",
        "سعودی وزارتِ صحت کی عمرہ ہدایات میں اپنے سفر کے سال کی شرائط دیکھیں۔ پاکستان سے روانگی کے لیے پولیو اور گردن توڑ بخار کی ویکسین کی تاریخ اور سرٹیفکیٹ کی میعاد پہلے جانچیں۔",
      ],
      [
        "Nusuk par Umrah permit aur Rawdah booking ki tareekh aur waqt dekh lein.",
        "نسک پر عمرہ پرمٹ اور روضہ کی بکنگ کی تاریخ اور وقت دیکھ لیں۔",
      ],
    ],
    refs: ["Saudi MOH", "Nusuk"],
  },
  {
    categories: ["med", "health"],
    Icon: BriefcaseMedical,
    title: ["Dawa aur Saudi permit", "دوائیں اور سعودی اجازت نامہ"],
    rules: [
      [
        "Dawa asal packing mein rakhein aur prescription saath lein. Doctor se poochhein ke dawa controlled hai ya nahi.",
        "دوا اصل پیکنگ میں رکھیں اور نسخہ ساتھ لیں۔ ڈاکٹر سے پوچھیں کہ دوا کنٹرول شدہ ہے یا نہیں۔",
      ],
      [
        "Controlled dawa ke liye SFDA ke CDS portal par permit ki darkhwast dein. Passport ki copy, pichhle 6 mahinon ka prescription ya medical report aur dawa aur dabbe ki tasveer tayyar rakhein. Yeh sirf official portal par jama karein.",
        "کنٹرول شدہ دوا کے لیے سعودی فوڈ اینڈ ڈرگ اتھارٹی کے پورٹل پر اجازت نامے کی درخواست دیں۔ پاسپورٹ کی نقل، گزشتہ چھ ماہ کا نسخہ یا طبی رپورٹ اور دوا اور ڈبے کی تصویر تیار رکھیں۔ یہ صرف سرکاری پورٹل پر جمع کریں۔",
      ],
      [
        "SFDA ke mutabiq controlled dawa ki had 30 din ya qiyam ki muddat hai, jo bhi kam ho. Safar se pehle taza sharaait dekhein.",
        "کنٹرول شدہ دوا کی حد ۳۰ دن یا قیام کی مدت ہے، جو بھی کم ہو۔ سفر سے پہلے تازہ شرائط دیکھیں۔",
      ],
    ],
    refs: ["SFDA", "SFDA • CDS"],
  },
  {
    categories: ["fam", "support"],
    Icon: Accessibility,
    title: ["Battery wali wheelchair", "بیٹری والی وہیل چیئر"],
    rules: [
      [
        "Booking ke waqt airline ko wheelchair aur battery ki qisam batayein. Battery ko disconnect karne ki manufacturer ki hidayaat aur zaroori documents saath rakhein. Packing aur approval pehle tay karein.",
        "بکنگ کے وقت ایئرلائن کو وہیل چیئر اور بیٹری کی قسم بتائیں۔ بیٹری منقطع کرنے کی کمپنی کی ہدایات اور ضروری کاغذات ساتھ رکھیں۔ پیکنگ اور منظوری پہلے طے کریں۔",
      ],
    ],
    refs: ["IATA • Baggage", "Qatar Airways"],
  },
  {
    categories: ["ret", "bag", "bookings"],
    Icon: Plane,
    title: ["Zamzam aur luggage", "زمزم اور سامان"],
    rules: [
      [
        "Ticket par bag ka wazan aur tadaad dekhein. Zamzam ke liye rawangi ke airport aur airline se sealed packing, miqdaar aur alag check-in ki tasdeeq karein. Har route par free allowance ek jaisa nahi hota.",
        "ٹکٹ پر بیگ کا وزن اور تعداد دیکھیں۔ زمزم کے لیے روانگی کے ہوائی اڈے اور ایئرلائن سے سیل بند پیکنگ، مقدار اور الگ چیک اِن کی تصدیق کریں۔ ہر راستے پر مفت اجازت یکساں نہیں ہوتی۔",
      ],
      [
        "Smart suitcase check-in karte waqt removable lithium battery nikaal kar cabin mein rakhein. Agar battery nahi nikalti to bag laane se pehle airline se poochhein.",
        "اسمارٹ سوٹ کیس جمع کرواتے وقت الگ ہونے والی لیتھیم بیٹری نکال کر کیبن میں رکھیں۔ اگر بیٹری نہیں نکلتی تو بیگ لانے سے پہلے ایئرلائن سے پوچھیں۔",
      ],
    ],
    refs: ["Emirates", "IATA • Baggage"],
  },
];
export function Topic({
  t,
  category,
  topic = topics.find((x) => x.categories.includes(category)),
}) {
  if (!topic) return null;
  const { Icon, title, rules, refs } = topic;
  return (
    <details className="topic">
      <summary>
        <Icon size={22} />
        {t(...title)}
      </summary>
      <ul>
        {rules.map((pair) => (
          <li key={pair[0]}>{t(...pair)}</li>
        ))}
      </ul>
      <div className="sources">
        {refs.map((key) => (
          <a
            key={key}
            dir="ltr"
            href={sources[key]}
            target="_blank"
            rel="noreferrer"
          >
            {key}
            <ExternalLink size={15} />
          </a>
        ))}
      </div>
    </details>
  );
}
export function Guidance({ t }) {
  return (
    <details className="panel guide">
      <summary>
        <BookOpenCheck />
        <span>
          {t("Zaroori Hidayaat", "ضروری ہدایات")}
          <small>
            {t(
              "Passport aur vaccines pehle check karein",
              "پاسپورٹ اور ویکسین پہلے چیک کریں",
            )}
          </small>
        </span>
      </summary>
      <p>
        {t(
          "Har flight se pehle apni airline aur transit airport ke taza rules dekhein. Neeche diye gaye links official hain.",
          "ہر پرواز سے پہلے اپنی ایئرلائن اور راستے کے ہوائی اڈے کے تازہ اصول دیکھیں۔ نیچے دیے گئے لنک سرکاری ہیں۔",
        )}
      </p>
      {topics.map((topic) => (
        <Topic t={t} key={topic.title[0]} topic={topic} />
      ))}
      <details className="topic">
        <summary>
          <Phone />
          {t("Saudi Arab mein madad", "سعودی عرب میں مدد")}
        </summary>
        {[
          [911, "Makkah / Madinah emergency", "مکہ اور مدینہ ایمرجنسی"],
          [997, "Ambulance", "ایمبولینس"],
          [999, "Police", "پولیس"],
          [937, "Tibbi mashwara", "طبی مشورہ"],
          [1966, "Nusuk", "نسک"],
        ].map(([n, r, u]) => (
          <a key={n} className="number" href={"tel:" + n}>
            {t(r, u)} <b>{n}</b>
          </a>
        ))}
      </details>
    </details>
  );
}
