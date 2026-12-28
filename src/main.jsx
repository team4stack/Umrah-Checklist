import { Install, Backup, Updated } from "./Device";
import { shoppingItem } from "./progress";
import { usePersonal } from "./usePersonal";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Languages,
  ArrowRight,
  ShieldCheck,
  UserRound,
  Printer,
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
  CheckCheck,
  ClipboardCheck,
} from "lucide-react";
import { CATEGORIES, PACK_ITEMS, VERIFY_ITEMS, ALL_ITEMS } from "./catalog.ts";
import { stats, percent } from "./common";
import { Guidance, Topic } from "./Guide";
import { Stickers, print } from "./extras";

import "./style.css";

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
function Welcome({ t, model }) {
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
        <img src="./haram.svg" alt="" />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) model.start(name.trim());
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
        <label htmlFor="name">{t("Apna Naam Likhein", "اپنا نام لکھیں")}</label>
        <div className="input">
          <UserRound />
          <input
            id="name"
            value={name}
            required
            autoComplete="off"
            maxLength="60"
            onChange={(e) => set(e.target.value)}
            placeholder={t("Aap ka naam", "آپ کا نام")}
          />
        </div>
        <button className="primary" disabled={!name.trim()}>
          {t("Checklist Shuru Karein", "فہرست شروع کریں")} <ArrowRight />
        </button>
        <small>
          <ShieldCheck />
          {t(
            "Nishaan aur waqt isi browser mein save honge",
            "نشان اور وقت اسی براؤزر میں محفوظ ہوں گے",
          )}
        </small>
        <Backup t={t} model={model} />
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
  shopping,
  open,
  toggle,
}) {
  const s = stats(c.items, statuses);
  const visible = (i) =>
    (!shopping || (shoppingItem(i) && !statuses[i.id])) &&
    (!remaining || !statuses[i.id]) &&
    [...Object.values(i.label), ...Object.values(c.title)].some((x) =>
      x.toLowerCase().includes(query),
    );
  const expanded = query || shopping ? open !== false : open === true;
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
        <Topic category={c.id} t={t} />
        {c.note && <p className="note">{c.note[l]}</p>}
        {!shopping && c.wholeSectionNa && (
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
    list: { name, statuses },
    state,
    change,

    remove,
  } = model;
  const s = stats(PACK_ITEMS, statuses),
    v = stats(VERIFY_ITEMS, statuses);
  const [query, set] = useState(""),
    [remaining, filter] = useState(false),
    [shopping, shop] = useState(false),
    [opens, expand] = useState({ doc: true });
  return (
    <main className="wrap">
      <h1>
        {name ? (
          <>
            {t("Assalam-o-Alaikum", "السلام علیکم")}، <bdi>{name}</bdi>
          </>
        ) : (
          t("Aap ki checklist", "آپ کی فہرست")
        )}
      </h1>
      <Updated time={model.list.updatedAt} t={t} l={l} />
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
          {state === "saved" && <CheckCheck size={18} />}
          {message}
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
      <Backup t={t} model={model} />
      <Guidance t={t} />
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
              expand(e.target.value || shopping ? {} : { doc: true });
            }}
          />
        </div>
        <button
          type="button"
          className="shop"
          aria-pressed={shopping}
          onClick={() => {
            shop(!shopping);
            set("");
            filter(false);
            expand(shopping ? { doc: true } : {});
          }}
        >
          <ShoppingBag size={19} />
          {shopping
            ? t("Poori checklist", "پوری فہرست")
            : t("Shopping list", "خریداری کی فہرست")}
          {!shopping &&
            " · " +
              PACK_ITEMS.filter((i) => shoppingItem(i) && !statuses[i.id])
                .length}
        </button>
        {!shopping && (
          <label className="flex">
            <input
              type="checkbox"
              checked={remaining}
              onChange={() => filter(!remaining)}
            />
            {t("Sirf baqi cheezein", "صرف باقی چیزیں")}
          </label>
        )}
      </div>
      {shopping && (
        <p className="shoppingHint">
          {t(
            "Sirf khareedari ki baqi cheezein. Tik lagane par cheez poori checklist mein bhi tayyar ho jayegi.",
            "صرف خریداری کی باقی چیزیں۔ نشان لگانے پر چیز پوری فہرست میں بھی تیار ہو جائے گی۔",
          )}
        </p>
      )}
      <div className={"groups" + (shopping ? " shopping" : "")}>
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
                shopping,
                query: query.trim().toLowerCase(),
                open: opens[c.id],
                toggle: () =>
                  expand({
                    ...opens,
                    [c.id]:
                      query || shopping ? opens[c.id] === false : !opens[c.id],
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
                  "Is browser se checklist mita dein?",
                  "اس براؤزر سے فہرست حذف کریں؟",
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
  const model = usePersonal();
  const [l, set] = useState("ro"),
    t = (a, b) => (l === "ro" ? a : b);
  const message = {
    deviceError: t(
      "Browser mein save nahi hua. PDF bana lein.",
      "براؤزر میں محفوظ نہیں ہوا۔ پی ڈی ایف بنا لیں۔",
    ),
    saved: t(
      "Nishaan isi browser mein save hain",
      "نشان اسی براؤزر میں محفوظ ہیں",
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
          <img width="38" src="./mark.svg" alt="" />
          {t("Umrah Ki Tayyari", "عمرہ کی تیاری")}
        </div>
        <button onClick={() => set(t("ur", "ro"))}>
          <Languages size={20} />
          {t("اردو", "Roman Urdu")}
        </button>
      </header>
      <Install t={t} />
      {model.list ? (
        <Checklist {...{ l, t, message, model }} />
      ) : (
        <Welcome t={t} model={model} />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
