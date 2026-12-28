// The checklist catalog. Item IDs are stable: "<category prefix>-<position>".
// Never reorder or delete rows inside a category (saved progress is keyed by ID); only append.

export type Lang = "ro" | "ur";
export type Text = Record<Lang, string>;
export type ItemStatus = "done" | "na";
export type Statuses = Record<string, ItemStatus>;

export type ChecklistItem = { id: string; label: Text };
export type CategoryKind = "pack" | "verify";
export type CategoryIcon =
  | "docs"
  | "bags"
  | "men"
  | "women"
  | "ibadat"
  | "care"
  | "phone"
  | "medical"
  | "daily"
  | "money"
  | "handcarry"
  | "haram"
  | "family"
  | "return";

export type Category = {
  id: string;
  /** "pack" counts toward the main preparation percentage; "verify" is a separate last-minute re-check. */
  kind: CategoryKind;
  icon: CategoryIcon;
  title: Text;
  note?: Text;
  /** Offer a one-tap "this whole section does not apply to me" control. */
  wholeSectionNa?: boolean;
  items: ChecklistItem[];
};

type Row = [ro: string, ur: string];

function cat(
  id: string,
  kind: CategoryKind,
  icon: CategoryIcon,
  title: Row,
  rows: Row[],
  extra: { note?: Row; wholeSectionNa?: boolean } = {},
): Category {
  const category: Category = {
    id,
    kind,
    icon,
    title: { ro: title[0], ur: title[1] },
    items: rows.map(([ro, ur], index) => ({
      id: `${id}-${String(index + 1).padStart(2, "0")}`,
      label: { ro, ur },
    })),
  };
  if (extra.note) category.note = { ro: extra.note[0], ur: extra.note[1] };
  if (extra.wholeSectionNa) category.wholeSectionNa = true;
  return category;
}

export const CATEGORIES: Category[] = [
  cat(
    "doc",
    "pack",
    "docs",
    ["Documents aur Safar", "دستاویزات اور سفر"],
    [
      ["Original passport", "اصل پاسپورٹ"],
      [
        "Passport validity aur visa expiry check",
        "پاسپورٹ کی میعاد اور ویزا ختم ہونے کی تاریخ چیک کریں",
      ],
      ["Umrah visa print", "عمرہ ویزا کا پرنٹ"],
      ["CNIC aur photocopy", "شناختی کارڈ اور اس کی فوٹو کاپی"],
      [
        "Return flight ticket / boarding details",
        "واپسی کا ٹکٹ / بورڈنگ کی تفصیل",
      ],
      [
        "Flight baggage allowance check",
        "جہاز میں سامان کی اجازت شدہ حد چیک کریں",
      ],
      ["Makkah hotel booking", "مکہ مکرمہ کے ہوٹل کی بکنگ"],
      ["Madinah hotel booking", "مدینہ منورہ کے ہوٹل کی بکنگ"],
      [
        "Airport transfer aur transport booking",
        "ایئرپورٹ سے لانے لے جانے اور سواری کی بکنگ",
      ],
      ["Travel/health insurance", "سفری / صحت کی انشورنس"],
      ["Polio vaccination certificate", "پولیو ویکسین کا سرٹیفکیٹ"],
      [
        "Meningitis ACWY vaccination certificate",
        "گردن توڑ بخار (ACWY) ویکسین کا سرٹیفکیٹ",
      ],
      [
        "Doosri applicable vaccinations ka proof",
        "دوسری ضروری ویکسینوں کا ثبوت",
      ],
      ["Nusuk app aur Umrah permit", "نُسُک ایپ اور عمرہ پرمٹ"],
      ["Rawdah appointment booking", "روضہ شریف میں حاضری کی بکنگ"],
      [
        "2–4 passport size photos (backup)",
        "2 سے 4 پاسپورٹ سائز تصویریں (احتیاطاً)",
      ],
      [
        "Passport/visa ki extra photocopies",
        "پاسپورٹ اور ویزا کی اضافی فوٹو کاپیاں",
      ],
      [
        "Hotel ka naam, address aur contact card",
        "ہوٹل کا نام، پتہ اور رابطہ کارڈ",
      ],
      [
        "Group leader aur travel agent contacts",
        "گروپ لیڈر اور ٹریول ایجنٹ کے نمبر",
      ],
      [
        "Family emergency contact list",
        "گھر والوں کے ہنگامی رابطہ نمبروں کی فہرست",
      ],
      ["Waterproof document pouch", "واٹر پروف دستاویزات کا پاؤچ"],
      [
        "Offline documents mobile mein save",
        "دستاویزات موبائل میں آف لائن محفوظ کریں",
      ],
      ["Ghar walon ko itinerary dena", "گھر والوں کو سفر کا پروگرام دینا"],
    ],
  ),
  cat(
    "bag",
    "pack",
    "bags",
    ["Bags aur Identification", "بیگ اور شناخت"],
    [
      ["Bara wheeled suitcase", "پہیوں والا بڑا سوٹ کیس"],
      ["Hand-carry bag", "ہینڈ کیری بیگ"],
      ["Chhota Haram shoulder bag", "حرم کے لیے چھوٹا شولڈر بیگ"],
      [
        "Money belt / secure waist pouch",
        "منی بیلٹ / کمر پر باندھنے والا محفوظ پاؤچ",
      ],
      ["Chappal ka drawstring bag", "چپل رکھنے کا ڈوری والا تھیلا"],
      ["Gande kapron ka bag", "میلے کپڑوں کا تھیلا"],
      ["Packing organizers", "پیکنگ آرگنائزر"],
      ["Ziplock bags", "زپ لاک تھیلیاں"],
      ["Suitcase locks", "سوٹ کیس کے تالے"],
      ["Luggage strap", "سامان باندھنے کی پٹی"],
      ["Luggage weighing scale", "سامان تولنے کا کانٹا"],
      ["Waterproof bag name stickers", "بیگ پر نام کے واٹر پروف اسٹیکر"],
      ["Hanging luggage ID tags", "بیگ پر لٹکانے والے شناختی ٹیگ"],
      ["Colorful identification ribbon", "پہچان کے لیے رنگین ربن"],
      ["Group number sticker", "گروپ نمبر کا اسٹیکر"],
      ["Laminated pilgrim ID card", "لیمینیٹ کیا ہوا زائر شناختی کارڈ"],
      ["ID card lanyard", "شناختی کارڈ کی ڈوری"],
      [
        "Bachon aur buzurgon ke identification wristbands",
        "بچوں اور بزرگوں کے شناختی رِسٹ بینڈ",
      ],
      [
        "Suitcase ke andar extra contact label",
        "سوٹ کیس کے اندر رابطے کا اضافی لیبل",
      ],
      ["Purane baggage stickers hatana", "پرانے سامان کے اسٹیکر اتار دیں"],
    ],
  ),
  cat(
    "men",
    "pack",
    "men",
    ["Mardon ki Tayyari", "مردوں کی تیاری"],
    [
      ["Ihram ke 2 sets", "احرام کے 2 جوڑے"],
      ["Ihram belt", "احرام کی بیلٹ"],
      ["Comfortable ihram sandals", "احرام کے آرام دہ سینڈل"],
      ["Extra chappal", "اضافی چپل"],
      ["3–4 shalwar kameez", "3 سے 4 شلوار قمیص"],
      ["Underwear", "زیر جامہ"],
      ["Baniyan", "بنیان"],
      ["Night suit", "رات کے کپڑے"],
      ["Socks", "جرابیں"],
      ["Topi", "ٹوپی"],
      ["Mausam ke mutabiq sweater/jacket", "موسم کے مطابق سویٹر / جیکٹ"],
    ],
    {
      wholeSectionNa: true,
      note: [
        "Yaad rakhein: Ihram ki haalat mein mard silay hue kapre, socks aur topi nahi pehente, sar khula rakhte hain aur khushboo nahi lagate. Shalwar kameez, socks aur topi ihram se bahar ke dinon ke liye hain. Tafseel apne aalim ya group leader se pooch lein.",
        "یاد رکھیں: احرام کی حالت میں مرد سلے ہوئے کپڑے، جرابیں اور ٹوپی نہیں پہنتے، سر کھلا رکھتے ہیں اور خوشبو نہیں لگاتے۔ شلوار قمیص، جرابیں اور ٹوپی احرام سے باہر کے دنوں کے لیے ہیں۔ تفصیل اپنے عالم یا گروپ لیڈر سے پوچھ لیں۔",
      ],
    },
  ),
  cat(
    "wom",
    "pack",
    "women",
    ["Khawateen ki Tayyari", "خواتین کی تیاری"],
    [
      ["2–3 loose abayas", "2 سے 3 کھلے عبایا"],
      ["3–4 hijabs", "3 سے 4 حجاب"],
      ["Inner caps", "حجاب کے نیچے کی ٹوپیاں"],
      ["Hijab pins", "حجاب کی پنیں"],
      ["Extra normal kapre", "اضافی عام کپڑے"],
      ["Undergarments", "زیر جامہ"],
      ["Comfortable shoes/chappal", "آرام دہ جوتے / چپل"],
      ["Sanitary pads", "سینیٹری پیڈ"],
      ["Disposal bags", "ٹھکانے لگانے کی تھیلیاں"],
      ["Shawl", "شال"],
      ["Night suit", "رات کے کپڑے"],
      ["Mausam ke mutabiq cardigan", "موسم کے مطابق کارڈیگن"],
    ],
    { wholeSectionNa: true },
  ),
  cat(
    "iba",
    "pack",
    "ibadat",
    ["Ibadat", "عبادت"],
    [
      ["Quran Pak ya offline Quran app", "قرآن پاک یا آف لائن قرآن ایپ"],
      ["Umrah guide booklet", "عمرہ کی رہنما کتابچہ"],
      ["Duaon ki booklet", "دعاؤں کی کتابچہ"],
      ["Personal dua list", "اپنی دعاؤں کی فہرست"],
      ["Tasbeeh/digital counter", "تسبیح / ڈیجیٹل کاؤنٹر"],
      [
        "Chhoti folding prayer mat (optional)",
        "چھوٹی تہہ ہونے والی جائے نماز (اختیاری)",
      ],
      [
        "Miqat aur ihram ke rules ki tayyari",
        "میقات اور احرام کے مسائل کی تیاری",
      ],
      ["Umrah ka tareeqa samajhna", "عمرہ کا طریقہ سمجھنا"],
    ],
  ),
  cat(
    "car",
    "pack",
    "care",
    ["Safai aur Personal Care", "صفائی اور ذاتی نگہداشت"],
    [
      ["Toothbrush", "ٹوتھ برش"],
      ["Toothpaste", "ٹوتھ پیسٹ"],
      ["Bina khushboo wala soap", "بغیر خوشبو والا صابن"],
      ["Unscented shampoo", "بغیر خوشبو والا شیمپو"],
      ["Unscented sanitizer", "بغیر خوشبو والا سینیٹائزر"],
      ["Wet wipes", "گیلے وائپس"],
      ["Dry tissues", "خشک ٹشو"],
      ["Towels", "تولیے"],
      ["Comb", "کنگھی"],
      ["Nail cutter", "ناخن تراش"],
      ["Razor/trimmer", "ریزر / ٹرمر"],
      ["Chhoti scissors", "چھوٹی قینچی"],
      ["Unscented moisturizer", "بغیر خوشبو والا موئسچرائزر"],
      ["Unscented lip balm", "بغیر خوشبو والا لِپ بام"],
      ["Unscented sunscreen", "بغیر خوشبو والی سن اسکرین"],
      ["Laundry detergent sachets", "کپڑے دھونے کے صابن کے ساشے"],
      ["Travel clothesline", "کپڑے سکھانے کی سفری رسی"],
      ["Kapron ki clips", "کپڑوں کی چٹکیاں"],
      ["Extra plastic bags", "اضافی پلاسٹک کی تھیلیاں"],
      [
        "Portable water spray bottle (optional)",
        "پانی چھڑکنے والی چھوٹی بوتل (اختیاری)",
      ],
    ],
    {
      note: [
        "Ihram mein perfume aur khushboo se parhez karein. Razor, nail cutter aur scissors ihram khulne ke baad istemal karein, aur inhein airline security ki hidayat ke mutabiq pack karein.",
        "احرام میں پرفیوم اور خوشبو سے پرہیز کریں۔ ریزر، ناخن تراش اور قینچی احرام کھلنے کے بعد استعمال کریں، اور انہیں ایئرلائن سکیورٹی کی ہدایات کے مطابق پیک کریں۔",
      ],
    },
  ),
  cat(
    "ele",
    "pack",
    "phone",
    ["Mobile aur Electronics", "موبائل اور الیکٹرانکس"],
    [
      ["Mobile phone", "موبائل فون"],
      ["Phone cover", "فون کا کور"],
      ["Charger", "چارجر"],
      ["Extra charging cable", "اضافی چارجنگ کیبل"],
      ["Type-G 3-pin travel adapter", "ٹائپ جی 3 پن والا ٹریول اڈاپٹر"],
      ["Power bank", "پاور بینک"],
      ["Earphones", "ایئر فون"],
      ["Saudi SIM/eSIM ya roaming plan", "سعودی سِم / ای سِم یا رومنگ پیکج"],
      ["Google Maps offline", "گوگل میپس آف لائن"],
      ["Hotel location save", "ہوٹل کی لوکیشن محفوظ کریں"],
      ["Google Translate Arabic offline", "گوگل ٹرانسلیٹ میں عربی آف لائن"],
      ["Nusuk app setup", "نُسُک ایپ سیٹ اپ کریں"],
      [
        "Family aur group WhatsApp contacts",
        "گھر والوں اور گروپ کے واٹس ایپ نمبر",
      ],
      ["Lock screen emergency contact", "لاک اسکرین پر ہنگامی رابطہ نمبر"],
      ["Important bookings ke screenshots", "اہم بکنگز کے اسکرین شاٹ"],
    ],
    {
      note: [
        "Power bank hamesha hand-carry mein rakhein, aur apni airline ki pabandiyan check kar lein.",
        "پاور بینک ہمیشہ ہینڈ کیری میں رکھیں، اور اپنی ایئرلائن کی پابندیاں چیک کر لیں۔",
      ],
    },
  ),
  cat(
    "med",
    "pack",
    "medical",
    ["Medical aur First Aid", "طبی سامان اور ابتدائی طبی امداد"],
    [
      ["Apni regular prescribed medicines", "اپنی روزانہ کی تجویز کردہ دوائیں"],
      ["Original prescription", "ڈاکٹر کا اصل نسخہ"],
      [
        "Doctor ki medical report, agar applicable",
        "ڈاکٹر کی میڈیکل رپورٹ، اگر ضرورت ہو",
      ],
      ["ORS sachets", "او آر ایس کے ساشے"],
      [
        "Doctor/pharmacist ki approved basic medicines",
        "ڈاکٹر / فارماسسٹ کی بتائی ہوئی عام دوائیں",
      ],
      ["Band-Aid", "بینڈ ایڈ"],
      ["Blister plasters", "چھالوں کے پلاسٹر"],
      ["Antiseptic wipes", "جراثیم کش وائپس"],
      ["Bandage", "پٹی"],
      ["Thermometer", "تھرمامیٹر"],
      ["Face masks", "فیس ماسک"],
      ["Anti-chafing cream, unscented", "رگڑ سے بچانے والی کریم، بغیر خوشبو"],
      ["Nazar ki ainak", "نظر کی عینک"],
      ["Extra ainak", "اضافی عینک"],
      [
        "Medical ID bracelet, agar applicable",
        "میڈیکل شناختی بریسلٹ، اگر ضرورت ہو",
      ],
      ["Glucose meter, agar applicable", "شوگر چیک کرنے کا میٹر، اگر ضرورت ہو"],
      [
        "Hearing aid aur extra batteries, agar applicable",
        "آلۂ سماعت اور اضافی بیٹریاں، اگر ضرورت ہو",
      ],
      [
        "Insulin cooling pouch, agar applicable",
        "انسولین ٹھنڈا رکھنے کا پاؤچ، اگر ضرورت ہو",
      ],
      [
        "Walking stick / wheelchair arrangement, agar applicable",
        "چھڑی / وہیل چیئر کا انتظام، اگر ضرورت ہو",
      ],
      [
        "Controlled medicine permit, agar required",
        "ممنوعہ / کنٹرولڈ دوا کا اجازت نامہ، اگر ضروری ہو",
      ],
    ],
    {
      note: [
        'Yeh sirf tayyari ki list hai, medical mashwara nahi. Apni bimari ya dawa ka naam yahan likhne ki zaroorat nahi. Jo cheez aap par laagu nahi, usay "Mujhe zaroorat nahi" kar dein.',
        'یہ صرف تیاری کی فہرست ہے، طبی مشورہ نہیں۔ اپنی بیماری یا دوا کا نام یہاں لکھنے کی ضرورت نہیں۔ جو چیز آپ پر لاگو نہیں، اسے "مجھے ضرورت نہیں" کر دیں۔',
      ],
    },
  ),
  cat(
    "day",
    "pack",
    "daily",
    ["Rozmarra ki Cheezein", "روزمرہ کی چیزیں"],
    [
      ["Refillable water bottle", "دوبارہ بھرنے والی پانی کی بوتل"],
      ["Sealed snacks", "بند پیکٹ والے اسنیکس"],
      ["Dry fruits/biscuits", "خشک میوہ / بسکٹ"],
      ["Travel cup", "سفری کپ"],
      ["Spoon", "چمچ"],
      ["Chhata", "چھتری"],
      ["Sunglasses", "دھوپ کا چشمہ"],
      ["Travel neck pillow", "گردن کا سفری تکیہ"],
      ["Eye mask", "آنکھوں کا ماسک"],
      ["Earplugs", "کانوں کے پلگ"],
      ["Pen", "قلم"],
      ["Small notebook", "چھوٹی ڈائری"],
      ["Extra shopping/souvenir bag", "خریداری / تحفوں کے لیے اضافی تھیلا"],
      ["Comfortable walking footwear", "چلنے کے لیے آرام دہ جوتے"],
    ],
  ),
  cat(
    "mon",
    "pack",
    "money",
    ["Paise", "پیسے"],
    [
      ["Saudi Riyals", "سعودی ریال"],
      ["Chhote denomination wale notes", "چھوٹی مالیت کے نوٹ"],
      ["International-enabled bank card", "بیرونِ ملک چلنے والا بینک کارڈ"],
      ["Emergency cash alag rakhna", "ہنگامی نقدی الگ رکھنا"],
      ["Currency exchange receipt", "کرنسی تبدیل کرانے کی رسید"],
      ["Hotel/transport payment receipts", "ہوٹل / سواری کی ادائیگی کی رسیدیں"],
    ],
  ),
  cat(
    "fam",
    "pack",
    "family",
    [
      "Buzurg aur Bachon ki Tayyari (Optional)",
      "بزرگوں اور بچوں کی تیاری (اختیاری)",
    ],
    [
      [
        "Bare font wala laminated hotel card",
        "بڑے حروف والا لیمینیٹ شدہ ہوٹل کارڈ",
      ],
      ["Emergency contact wristband", "ہنگامی رابطے کا رِسٹ بینڈ"],
      [
        "Accessible hotel/transport arrangement",
        "آسان رسائی والے ہوٹل / سواری کا انتظام",
      ],
      ["Zaroori mobility equipment", "چلنے پھرنے کا ضروری سامان"],
      ["Bachon ke extra kapre", "بچوں کے اضافی کپڑے"],
      ["Diapers aur wipes, agar applicable", "ڈائپر اور وائپس، اگر ضرورت ہو"],
      ["Bachon ki zaroori medicines", "بچوں کی ضروری دوائیں"],
      ["Caregiver ka emergency plan", "دیکھ بھال کرنے والے کا ہنگامی منصوبہ"],
    ],
    { wholeSectionNa: true },
  ),
  cat(
    "hc",
    "verify",
    "handcarry",
    ["Hand-Carry Final Check", "ہینڈ کیری کی آخری جانچ"],
    [
      ["Passport aur zaroori documents", "پاسپورٹ اور ضروری دستاویزات"],
      [
        "Miqat se pehle ihram ki tayyari, agar applicable",
        "میقات سے پہلے احرام کی تیاری، اگر ضرورت ہو",
      ],
      ["Extra kapron ka set", "کپڑوں کا ایک اضافی جوڑا"],
      ["Essential medicines", "ضروری دوائیں"],
      ["Phone", "فون"],
      ["Charger", "چارجر"],
      ["Power bank", "پاور بینک"],
      ["Cash aur bank card", "نقدی اور بینک کارڈ"],
      ["Pen", "قلم"],
      ["Pocket tissues", "جیبی ٹشو"],
      [
        "Allowed travel-size toiletries",
        "اجازت شدہ چھوٹے سائز کا صفائی کا سامان",
      ],
    ],
    {
      note: [
        "Yeh nayi cheezein nahi hain. Ghar se nikalne se pehle sirf dobara dekh lein ke yeh sab hand-carry mein rakh liya hai.",
        "یہ نئی چیزیں نہیں ہیں۔ گھر سے نکلنے سے پہلے صرف دوبارہ دیکھ لیں کہ یہ سب ہینڈ کیری میں رکھ لیا ہے۔",
      ],
    },
  ),
  cat(
    "hb",
    "verify",
    "haram",
    ["Haram Bag Final Check", "حرم بیگ کی آخری جانچ"],
    [
      ["Hotel card", "ہوٹل کارڈ"],
      ["Pilgrim identification card", "زائر شناختی کارڈ"],
      ["Mobile charged", "موبائل چارج ہے"],
      ["Thore Saudi Riyals", "تھوڑے سعودی ریال"],
      ["Chappal bag", "چپل کا تھیلا"],
      ["Pani ki bottle", "پانی کی بوتل"],
      ["Dua booklet", "دعاؤں کی کتابچہ"],
      ["Tissue", "ٹشو"],
      ["Mask", "ماسک"],
      ["Zaroori medicines", "ضروری دوائیں"],
      [
        "Group ke sath meeting point tay karna",
        "گروپ کے ساتھ ملنے کی جگہ طے کرنا",
      ],
    ],
    {
      note: [
        "Har dafa Haram jaane se pehle yeh chhoti jaanch kar lein.",
        "ہر بار حرم جانے سے پہلے یہ چھوٹی جانچ کر لیں۔",
      ],
    },
  ),
  cat(
    "ret",
    "verify",
    "return",
    ["Wapsi ki Tayyari", "واپسی کی تیاری"],
    [
      ["Return flight confirm", "واپسی کی پرواز کنفرم کریں"],
      ["Airport transfer confirm", "ایئرپورٹ کی سواری کنفرم کریں"],
      ["Suitcase weight check", "سوٹ کیس کا وزن چیک کریں"],
      [
        "Zamzam approved sealed packing aur airline allowance check",
        "زمزم کی منظور شدہ سیل بند پیکنگ اور ایئرلائن کی اجازت چیک کریں",
      ],
      ["Passport safe rakhna", "پاسپورٹ محفوظ رکھنا"],
      ["Medicines dobara check", "دوائیں دوبارہ چیک کریں"],
      ["Hotel room aur safe check", "ہوٹل کا کمرہ اور سیف چیک کریں"],
      ["Chargers, plugs aur sockets check", "چارجر، پلگ اور ساکٹ چیک کریں"],
      ["Tamam bags ki counting", "تمام بیگوں کی گنتی"],
    ],
    {
      note: [
        "Yeh jaanch Saudi Arab se wapsi ke waqt ke liye hai.",
        "یہ جانچ سعودی عرب سے واپسی کے وقت کے لیے ہے۔",
      ],
    },
  ),
];

export const ALL_ITEMS: ChecklistItem[] = CATEGORIES.flatMap(
  (category) => category.items,
);
export const PACK_ITEMS: ChecklistItem[] = CATEGORIES.filter(
  (c) => c.kind === "pack",
).flatMap((c) => c.items);
export const VERIFY_ITEMS: ChecklistItem[] = CATEGORIES.filter(
  (c) => c.kind === "verify",
).flatMap((c) => c.items);
export const ITEM_IDS: ReadonlySet<string> = new Set(
  ALL_ITEMS.map((item) => item.id),
);
