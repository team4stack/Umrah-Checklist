import { CATEGORIES } from "./catalog.ts";
import { shoppingItem } from "./progress.js";

// The original index is part of the saved ID. Reorder references, never the catalog.
const categories = new Map(CATEGORIES.map((c) => [c.id, c]));
function group(id, source, ro, ur, items, inherit = false) {
  const c = categories.get(source);
  return {
    ...c,
    id,
    source,
    title: { ro, ur },
    keywords: Object.values(c.title),
    items,
    note: inherit ? c.note : null,
  };
}
function pick(source, ...positions) {
  return positions.map((n) => categories.get(source).items[n - 1]);
}
function purchased(id, ro, ur, exclude = []) {
  const items = categories
    .get(id)
    .items.filter((i) => shoppingItem(i) && !exclude.includes(i.id));
  return group(id, id, ro, ur, items, true);
}
export const stages = [
  {
    title: ["Pehli khareedari", "پہلی خریداری"],
    groups: [
      group("bag", "bag", "Suitcase aur bags", "سوٹ کیس اور بیگ", [
        ...pick("bag", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
        ...pick("doc", 21),
      ]),
      group(
        "men",
        "men",
        "Ihram aur mardon ke kapre",
        "احرام اور مردوں کے کپڑے",
        pick("men", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
        true,
      ),
      group(
        "wom",
        "wom",
        "Abaya aur khawateen ke kapre",
        "عبایا اور خواتین کے کپڑے",
        pick("wom", 1, 7, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12),
        true,
      ),
      group(
        "foot",
        "day",
        "Jootay aur safar ka samaan",
        "جوتے اور سفر کا سامان",
        pick("day", 14, 7, 6, 8, 9, 10, 1, 4, 5, 11, 12, 13),
      ),
      purchased("fam", "Buzurg aur bachay", "بزرگ اور بچے"),
    ],
  },
  {
    title: ["Baqi shopping", "باقی خریداری"],
    groups: [
      purchased("car", "Safai aur personal care", "صفائی اور ذاتی سامان"),
      purchased("ele", "Mobile aur electronics", "موبائل اور الیکٹرانکس"),
      purchased("med", "Dawa aur first aid", "دوا اور ابتدائی طبی امداد"),
      purchased("iba", "Ibadat ka samaan", "عبادت کا سامان"),
      group(
        "tags",
        "bag",
        "Bag tags aur pehchan",
        "بیگ ٹیگ اور شناخت",
        pick("bag", 12, 13, 14, 15, 16, 17, 18, 19),
      ),
    ],
  },
  {
    title: ["Booking aur zaroori kaam", "بکنگ اور ضروری کام"],
    groups: [
      group(
        "doc",
        "doc",
        "Passport, visa aur vaccines",
        "پاسپورٹ، ویزا اور ویکسین",
        pick("doc", 1, 2, 11, 12, 13, 3, 4, 16, 17),
      ),
      group(
        "bookings",
        "doc",
        "Ticket, hotel aur permits",
        "ٹکٹ، ہوٹل اور اجازت نامے",
        pick("doc", 5, 6, 7, 8, 9, 10, 14, 15),
      ),
      group(
        "health",
        "med",
        "Prescription aur permits",
        "نسخہ اور اجازت نامے",
        pick("med", 2, 3, 20),
      ),
      group(
        "support",
        "fam",
        "Ghar walon ki madad",
        "گھر والوں کی مدد",
        pick("fam", 3, 8),
      ),
      group(
        "learning",
        "iba",
        "Umrah ka tareeqa aur duaein",
        "عمرے کا طریقہ اور دعائیں",
        pick("iba", 7, 8, 4),
      ),
    ],
  },
  {
    title: ["Flight se pehle", "پرواز سے پہلے"],
    groups: [
      group(
        "phone",
        "ele",
        "Mobile ki tayyari",
        "موبائل کی تیاری",
        pick("ele", 12, 9, 10, 11, 13, 14, 15),
      ),
      group(
        "contacts",
        "doc",
        "Contacts aur documents",
        "رابطے اور دستاویزات",
        pick("doc", 18, 19, 20, 22, 23),
      ),
      group(
        "mon",
        "mon",
        "Riyal, card aur raseedein",
        "ریال، کارڈ اور رسیدیں",
        pick("mon", 3, 1, 2, 4, 5, 6),
      ),
      group(
        "last",
        "bag",
        "Snacks aur aakhri packing",
        "ہلکی غذا اور آخری پیکنگ",
        [...pick("day", 2, 3), ...pick("bag", 20)],
      ),
    ],
  },
  {
    title: ["Aakhri jaanch", "آخری جانچ"],
    verification: true,
    groups: [
      group(
        "hc",
        "hc",
        "Airport jaane se pehle",
        "ایئرپورٹ جانے سے پہلے",
        pick("hc", 3, 11, 10, 9, 7, 6, 5, 4, 2, 8, 1),
        true,
      ),
      group(
        "hb",
        "hb",
        "Haram jaane se pehle",
        "حرم جانے سے پہلے",
        categories.get("hb").items,
        true,
      ),
      group(
        "ret",
        "ret",
        "Wapsi ki tayyari",
        "واپسی کی تیاری",
        pick("ret", 1, 2, 4, 3, 6, 8, 7, 5, 9),
        true,
      ),
    ],
  },
];
export const journey = stages.flatMap((stage) => stage.groups);
