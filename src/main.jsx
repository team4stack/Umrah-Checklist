import { usePersonal } from "./usePersonal";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Languages,
  ArrowRight,
  ShieldCheck,
  UserRound,
  Printer,
  Link2,
  ChevronDown,
  Search,
  BookOpen,
  BriefcaseMedical,
  Shirt,
  Flower,
  Backpack,
  Smartphone,
  Wallet,
  Luggage,
  Plane,
  Sun,
  Users,
  Droplets,
  ShoppingBag,
  FileText,
  CloudCheck,
  ClipboardCheck,
} from "lucide-react";
import { CATEGORIES, PACK_ITEMS, VERIFY_ITEMS, ALL_ITEMS } from "./catalog.ts";
import { stats, percent } from "./common";
import { useList } from "./useList";
import { Guidance, Stickers, print } from "./extras";
import Admin from "./Admin";
import "./style.css";

const personal = import.meta.env.MODE === "personal";
const useChecklist = personal ? usePersonal : useList;
const icons = [
  FileText,
  Luggage,
  Shirt,
  Flower,
  BookOpen,
  Droplets,
  Smartphone,
  BriefcaseMedical,
  Sun,
  Wallet,
  Users,
  Backpack,
  ShoppingBag,
  Plane,
];
function Welcome({ t, start, state, message, resume }) {
  const [name, set] = useState("");
  return (
    <main className="welcome">
      <div className="intro">
        <div className="bismillah" lang="ar">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </div>
        <h1>{t("Umrah Ki Tayyari", "عمرہ کی تیاری")}</h1>
        <p>
          {t(
            "Allah aap ka safar aasaan kare aur aap ka Umrah qubool farmaye. Ameen.",
            "اللہ آپ کا سفر آسان کرے اور آپ کا عمرہ قبول فرمائے۔ آمین۔",
          )}
        </p>
        <img src="/haram.svg" alt="" />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) start(name.trim());
        }}
      >
        <div className="kicker">
          <ClipboardCheck />
          {t("Safar ki checklist", "سفر کی فہرست")}
        </div>
        <h2>{t("Bismillah karein", "بسم اللہ کریں")}</h2>
        <p>
          {t(
            "Apna naam likhein aur jo cheezein tayyar hain un par tik lagayein.",
            "اپنا نام لکھیں اور جو چیزیں تیار ہیں ان پر نشان لگائیں۔",
          )}
        </p>
        {resume && (
          <button type="button" onClick={resume}>
            {t("Private link dobara kholein", "نجی لنک دوبارہ کھولیں")}
          </button>
        )}
        <label htmlFor="name">{t("Apna Naam Likhein", "اپنا نام لکھیں")}</label>
        <div className="input">
          <UserRound />
          <input
            id="name"
            value={name}
            required
            autoComplete="given-name"
            maxLength="60"
            onChange={(e) => set(e.target.value)}
            placeholder={t("Aap ka naam", "آپ کا نام")}
          />
        </div>
        <label className="consent">
          <input type="checkbox" required />
          <span>
            {personal
              ? t(
                  "Naam aur progress sirf isi browser mein save honge. Browser ka data saaf karne se yeh mit jayenge.",
                  "نام اور پیش رفت صرف اسی براؤزر میں محفوظ ہوں گے۔ براؤزر کا ڈیٹا صاف کرنے سے یہ مٹ جائیں گے۔",
                )
              : t(
                  "Aap ka naam aur checklist ki progress sirf organizer dekh sakta hai.",
                  "آپ کا نام اور فہرست کی پیش رفت صرف منتظم دیکھ سکتا ہے۔",
                )}{" "}
            <b>{t("Mujhe manzoor hai.", "مجھے منظور ہے۔")}</b>
          </span>
        </label>
        {["error", "limit", "invalid"].includes(state) && (
          <p role="alert">{message}</p>
        )}
        <button
          className="primary"
          disabled={state === "loading" || !name.trim()}
        >
          {state === "loading"
            ? message
            : t("Checklist Shuru Karein", "فہرست شروع کریں")}{" "}
          <ArrowRight />
        </button>
        <small>
          <ShieldCheck />
          {t(
            "Email ya password ki zaroorat nahi",
            "ای میل یا پاس ورڈ کی ضرورت نہیں",
          )}
        </small>
      </form>
    </main>
  );
}
function Category({
  c,
  Icon,
  t,
  l,
  statuses,
  change,
  query,
  remaining,
  open,
  toggle,
}) {
  const s = stats(c.items, statuses);
  const visible = (i) =>
    (!remaining || !statuses[i.id]) &&
    [...Object.values(i.label), ...Object.values(c.title)].some((x) =>
      x.toLowerCase().includes(query),
    );
  const expanded = query ? open !== false : open === true;
  return (
    <section
      className={"panel category " + (c.items.some(visible) ? "" : "filtered")}
    >
      <button className="head" onClick={toggle} aria-expanded={expanded}>
        <span className="icon">
          <Icon />
        </span>
        <span className="grow">
          {c.title[l]}
          <progress max="100" value={s.pct ?? 0} />
        </span>
        <span className="count">
          {s.total ? s.ready + "/" + s.total : "N/A"}
        </span>
        <ChevronDown className={expanded ? "rotate" : ""} />
      </button>
      <div className={expanded ? "items" : "items closed"}>
        {c.note && <p className="note">{c.note[l]}</p>}
        {c.wholeSectionNa && (
          <button
            className="quiet"
            onClick={() => {
              if (
                confirm(
                  t(
                    "Poore hissay ki haalat badlein?",
                    "پورے حصے کی حالت بدلیں؟",
                  ),
                )
              )
                change(
                  Object.fromEntries(
                    c.items.map((i) => [i.id, s.total ? "na" : null]),
                  ),
                );
            }}
          >
            {s.total
              ? t("Poora hissa laagu nahi", "پورا حصہ لاگو نہیں")
              : t("Hissa wapas laayein", "حصہ واپس لائیں")}
          </button>
        )}
        {c.items.map((i) => {
          const v = statuses[i.id];
          return (
            <div
              key={i.id}
              className={"row " + (v || "") + (visible(i) ? "" : " filtered")}
            >
              <label>
                <input
                  type="checkbox"
                  checked={v === "done"}
                  onChange={() =>
                    change({ [i.id]: v === "done" ? null : "done" })
                  }
                />
                {i.label[l]}
              </label>
              <button
                className="naBtn"
                aria-pressed={v === "na"}
                aria-label={
                  i.label[l] +
                  " — " +
                  t("Mujhe zaroorat nahi", "مجھے ضرورت نہیں")
                }
                onClick={() => change({ [i.id]: v === "na" ? null : "na" })}
              >
                {v === "na"
                  ? "N/A ✓"
                  : t("Mujhe zaroorat nahi", "مجھے ضرورت نہیں")}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Checklist({ t, l, model, message }) {
  const {
    list: { name, statuses, token },
    state,
    change,
    retry,
    remove,
  } = model;
  const s = stats(PACK_ITEMS, statuses),
    v = stats(VERIFY_ITEMS, statuses);
  const [query, set] = useState(""),
    [remaining, filter] = useState(false),
    [opens, expand] = useState({ doc: true }),
    [copied, copy] = useState(false);
  const url = location.origin + "/#resume=" + token;
  return (
    <main className="wrap">
      <h1>
        {t("Assalam-o-Alaikum", "السلام علیکم")}، <bdi>{name}</bdi>
      </h1>
      <div className="sticky">
        <div className="flex">
          <strong>{t("Aap ki tayyari", "آپ کی تیاری")}</strong>
          <b aria-live="polite">{percent(s)}</b>
        </div>
        <progress
          value={s.pct ?? 0}
          max="100"
          aria-label={t("Tayyari", "تیاری")}
        />
        <div className="flex totals">
          <span>
            {s.ready} {t("tayyar", "تیار")}
          </span>
          <span>
            {s.left} {t("baqi", "باقی")}
          </span>
          <span>{s.na} N/A</span>
        </div>
        <div role="status">
          {state === "saved" && <CloudCheck size={18} />}
          {message}
          {["error", "offline"].includes(state) && (
            <button onClick={retry}>{t("Dobara", "دوبارہ")}</button>
          )}
        </div>
      </div>
      {s.pct === 100 && (
        <p className="panel note">
          {t(
            "Mubarak ho! Aap ki tayyari mukammal hai. Allah aap ka Umrah qubool farmaye.",
            "مبارک ہو! آپ کی تیاری مکمل ہے۔ اللہ آپ کا عمرہ قبول فرمائے۔",
          )}
        </p>
      )}
      <div className="tools">
        <div className="input">
          <Search />
          <input
            type="search"
            aria-label={t("Talaash", "تلاش")}
            placeholder={t("Koi cheez dhoondein…", "کوئی چیز تلاش کریں…")}
            value={query}
            onChange={(e) => {
              set(e.target.value);
              expand(e.target.value ? {} : { doc: true });
            }}
          />
        </div>
        <label className="flex">
          <input
            type="checkbox"
            checked={remaining}
            onChange={() => filter(!remaining)}
          />
          {t("Sirf baqi cheezein", "صرف باقی چیزیں")}
        </label>
      </div>
      <div className="groups">
        {CATEGORIES.map((c, i) => (
          <React.Fragment key={c.id}>
            {i === 11 && (
              <div className="verification">
                <h2>
                  {t("Aakhri jaanch", "آخری جانچ")} · {percent(v)}
                </h2>
                <p>
                  {t(
                    "Yeh dobara jaanch ke kaam hain. In ka hisaab tayyari se alag hai.",
                    "یہ دوبارہ جانچ کے کام ہیں۔ ان کا حساب تیاری سے الگ ہے۔",
                  )}
                </p>
              </div>
            )}
            <Category
              {...{
                c,
                Icon: icons[i],
                t,
                l,
                statuses,
                change,
                remaining,
                query: query.trim().toLowerCase(),
                open: opens[c.id],
                toggle: () =>
                  expand({
                    ...opens,
                    [c.id]: query ? opens[c.id] === false : !opens[c.id],
                  }),
              }}
            />
          </React.Fragment>
        ))}
        <p className="empty">
          {t("Koi cheez nahi mili.", "کوئی چیز نہیں ملی۔")}
        </p>
      </div>
      <div className="actions">
        <button className="primary" onClick={() => print("list")}>
          <Printer />
          {t(
            "Checklist print ya PDF save karein",
            "فہرست پرنٹ یا پی ڈی ایف محفوظ کریں",
          )}
        </button>
        {!personal && (
          <details className="panel extra">
            <summary>
              <Link2 />
              {t("Doosre phone par kholein", "دوسرے فون پر کھولیں")}
            </summary>
            <p>
              {t(
                "Yeh link private hai. Kisi ko na dein. Is se aap ki checklist badli ya delete ki ja sakti hai.",
                "یہ نجی لنک کسی کو نہ دیں۔ اس سے فہرست بدلی یا حذف کی جا سکتی ہے۔",
              )}
            </p>
            <input
              dir="ltr"
              aria-label="Private link"
              readOnly
              onFocus={(e) => e.target.select()}
              value={url}
            />
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url);
                  copy(true);
                } catch {
                  alert(
                    t(
                      "Link select karke copy karein",
                      "لنک منتخب کر کے کاپی کریں",
                    ),
                  );
                }
              }}
            >
              {copied
                ? t("Copy ho gaya", "کاپی ہو گیا")
                : t("Link copy karein", "لنک کاپی کریں")}
            </button>
          </details>
        )}
        <Guidance t={t} />
      </div>
      <Stickers t={t} name={name} />
      <div className="actions flex">
        <button
          onClick={() => {
            if (confirm(t("Saare nishaan hata dein?", "تمام نشان ہٹا دیں؟")))
              change(Object.fromEntries(ALL_ITEMS.map((i) => [i.id, null])));
          }}
        >
          {t("Reset karein", "دوبارہ شروع کریں")}
        </button>
        <button
          className="danger"
          onClick={() => {
            if (
              confirm(
                t(
                  "Naam aur checklist hamesha ke liye mita dein?",
                  "نام اور فہرست ہمیشہ کے لیے مٹا دیں؟",
                ),
              )
            )
              remove();
          }}
        >
          {t("Checklist mita dein", "فہرست حذف کریں")}
        </button>
      </div>
    </main>
  );
}
function App() {
  const model = useChecklist();
  const [l, set] = useState("ro"),
    t = (a, b) => (l === "ro" ? a : b);
  const message = {
    loading: t("Khul rahi hai…", "کھل رہی ہے…"),
    saving: t("Save ho raha hai…", "محفوظ ہو رہا ہے…"),
    deviceError: t(
      "Browser mein save nahi hua. PDF bana lein.",
      "براؤزر میں محفوظ نہیں ہوا۔ پی ڈی ایف بنا لیں۔",
    ),
    saved: personal
      ? t("Isi browser mein save ho gaya", "اسی براؤزر میں محفوظ ہو گیا")
      : t("Save ho gaya", "محفوظ ہو گیا"),
    error: t(
      "Rabita nahi hua. Dobara koshish karein.",
      "رابطہ نہیں ہوا۔ دوبارہ کوشش کریں۔",
    ),
    offline: t(
      "Offline. Internet aane par save hoga.",
      "انٹرنیٹ آنے پر محفوظ ہو گا۔",
    ),
    invalid: t(
      "Link ghalat hai ya checklist mit chuki hai.",
      "لنک غلط ہے یا فہرست حذف ہو چکی ہے۔",
    ),
    limit: t(
      "Ek minute baad dobara koshish karein.",
      "ایک منٹ بعد دوبارہ کوشش کریں۔",
    ),
    storage: t(
      "Browser mein save nahi hua. Private link sambhalein.",
      "براؤزر میں محفوظ نہیں ہوا۔ نجی لنک سنبھالیں۔",
    ),
    deleteError: t(
      "Delete nahi hua. Dobara koshish karein.",
      "حذف نہیں ہوا۔ دوبارہ کوشش کریں۔",
    ),
  }[model.state];
  return (
    <div
      dir={t("ltr", "rtl")}
      lang={t("ur-Latn", "ur")}
      className={model.list ? "active" : ""}
    >
      <header>
        <div>
          <img width="38" src="/mark.svg" alt="" />
          {t("Umrah Ki Tayyari", "عمرہ کی تیاری")}
        </div>
        <button onClick={() => set(t("ur", "ro"))}>
          <Languages size={20} />
          {t("اردو", "Roman Urdu")}
        </button>
      </header>
      {model.list ? (
        <Checklist {...{ l, t, message, model }} />
      ) : (
        <Welcome {...{ t, message, ...model }} />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  !personal && /^\/admin\/?$/.test(location.pathname) ? <Admin /> : <App />,
);
