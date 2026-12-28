import { Install, Updated } from "./Device";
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
  Settings2,
  ArrowUpRight,
  CircleCheck,
  CircleDashed,
  MinusCircle,
  ListChecks,
} from "lucide-react";
import { stages } from "./journey";
import { PACK_ITEMS, VERIFY_ITEMS, ALL_ITEMS } from "./catalog.ts";
import { stats, percent } from "./common";
import { Guidance, Topic } from "./Guide";
import { Stickers, print } from "./extras";

import "./style.css";

const icons = {
  docs: FileText,
  bags: Luggage,
  men: Shirt,
  women: Flower,
  ibadat: BookOpen,
  care: Droplets,
  phone: Smartphone,
  medical: BriefcaseMedical,
  daily: Sun,
  money: Wallet,
  family: Users,
  handcarry: Backpack,
  haram: ShoppingBag,
  return: Plane,
};
function Welcome({ t, model }) {
  const [name, set] = useState("");
  return (
    <main className="welcome">
      <div className="intro">
        <img src="./makkah.webp" alt="" fetchPriority="high" />
        <div className="introText">
          <div className="bismillah" lang="ar">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </div>
          <h1>
            {t(
              <>
                Umrah Ki <em>Tayyari</em>
              </>,
              "عمرہ کی تیاری",
            )}
          </h1>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) model.start(name.trim());
        }}
      >
        <div className="kicker">
          <span /> <Plane size={19} /> <span />
        </div>
        <h2>{t("Bismillah karein", "بسم اللہ کریں")}</h2>
        <p>
          {t(
            "Allah aap ka safar aasaan kare aur aap ka Umrah qubool farmaye. Ameen.",
            "اللہ آپ کا سفر آسان کرے اور آپ کا عمرہ قبول فرمائے۔ آمین۔",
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
            "Tayyari isi browser mein save rahegi",
            "تیاری اسی براؤزر میں محفوظ رہے گی",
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
  shopping,
  open,
  toggle,
}) {
  const s = stats(c.items, statuses);
  const visible = (i) =>
    (!shopping || (shoppingItem(i) && !statuses[i.id])) &&
    (!remaining || !statuses[i.id]) &&
    [...Object.values(i.label), ...Object.values(c.title), ...c.keywords].some(
      (x) => x.toLowerCase().includes(query),
    );
  const expanded =
    query || shopping || remaining ? open !== false : open === true;
  return (
    <section
      data-group={c.id}
      data-icon={c.icon}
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
        <span className="count" dir="ltr">
          {s.total ? s.ready + "/" + s.total : "N/A"}
        </span>
        <ChevronDown className={expanded ? "rotate" : ""} />
      </button>
      <div className={expanded ? "items" : "items closed"}>
        {c.id !== "bag" && <Topic category={c.id} t={t} />}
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
              ? t("Sab N/A", "سب N/A")
              : t("Hissa wapas laayein", "حصہ واپس لائیں")}
          </button>
        )}
        {c.items.map((i) => {
          const v = statuses[i.id];
          return (
            <div
              key={i.id}
              data-item={i.id}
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
                dir="ltr"
                title={t("Is cheez ki zaroorat nahi", "اس چیز کی ضرورت نہیں")}
                aria-pressed={v === "na"}
                aria-label={
                  i.label[l] +
                  " — " +
                  t("N/A, zaroorat nahi", "N/A، ضرورت نہیں")
                }
                onClick={() => change({ [i.id]: v === "na" ? null : "na" })}
              >
                <span>N/A</span>
              </button>
            </div>
          );
        })}
        {c.id === "bag" && <Topic category={c.id} t={t} />}
        {c.note && <p className="note">{c.note[l]}</p>}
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
    [view, selectView] = useState("all"),
    [opens, expand] = useState({ bag: true });
  const shopping = view === "shopping",
    remaining = view === "remaining";
  function choose(next) {
    selectView(next);
    set("");
    expand(next === "all" ? { bag: true } : {});
  }
  return (
    <main className="wrap">
      <div className="overview">
        <section className="postcard">
          <img src="./makkah.webp" alt="" />
          <div className="postText">
            <h1>
              {name ? (
                <>
                  {t("Assalam-o-Alaikum,", "السلام علیکم،")} <bdi>{name}</bdi>
                </>
              ) : (
                t("Aap ki tayyari", "آپ کی تیاری")
              )}
            </h1>
            <div className="score">
              <strong aria-live="polite" dir="ltr">
                {percent(s)}
              </strong>
              <span>{t("mukammal", "مکمل")}</span>
            </div>
          </div>
        </section>
        <div className="sticky">
          <progress
            value={s.pct ?? 0}
            max="100"
            aria-label={t("Tayyari", "تیاری")}
          />
          <div className="totals">
            <span>
              <CircleCheck />
              <b>{s.ready}</b> {t("Tayyar", "تیار")}
            </span>
            <span>
              <CircleDashed />
              <b>{s.left}</b> {t("Baqi", "باقی")}
            </span>
            <span>
              <MinusCircle />
              <b>{s.na}</b> N/A
            </span>
          </div>
        </div>
        <div className="saveState" role="status">
          {state === "saved" && model.list.updatedAt ? (
            <Updated time={model.list.updatedAt} t={t} l={l} />
          ) : (
            message
          )}
        </div>
        {s.pct === 100 && (
          <p className="panel note">
            {t(
              "Mubarak ho! Aap ki tayyari mukammal hai. Allah aap ka Umrah qubool farmaye.",
              "مبارک ہو! آپ کی تیاری مکمل ہے۔ اللہ آپ کا عمرہ قبول فرمائے۔",
            )}
          </p>
        )}
        <Guidance t={t} />
      </div>
      <div className="packing">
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
                expand(
                  e.target.value || shopping || remaining ? {} : { bag: true },
                );
              }}
            />
          </div>
          <div
            className="views"
            role="group"
            aria-label={t("Checklist dekhein", "فہرست دیکھیں")}
          >
            <button aria-pressed={view === "all"} onClick={() => choose("all")}>
              <ListChecks size={18} />
              {t("Sab", "سب")}
            </button>
            <button
              aria-pressed={remaining}
              onClick={() => choose("remaining")}
            >
              <CircleDashed size={17} />
              {t("Sirf baqi", "صرف باقی")}
            </button>
            <button
              className="shop"
              aria-pressed={shopping}
              onClick={() => choose("shopping")}
            >
              <ShoppingBag size={17} />
              {t("Shopping", "خریداری")}
            </button>
          </div>
        </div>
        {shopping && (
          <p className="shoppingHint">
            <b>
              {
                PACK_ITEMS.filter((i) => shoppingItem(i) && !statuses[i.id])
                  .length
              }{" "}
              {t("baqi", "باقی")} ·{" "}
            </b>
            {t(
              "Sirf khareedari ki baqi cheezein. Tik lagane par cheez poori checklist mein bhi tayyar ho jayegi.",
              "صرف خریداری کی باقی چیزیں۔ نشان لگانے پر چیز پوری فہرست میں بھی تیار ہو جائے گی۔",
            )}
          </p>
        )}
        <div className={"groups" + (shopping ? " shopping" : "")}>
          {stages.map((stage, index) => (
            <div key={stage.title[0]} className="stage">
              <div className="stageHeading">
                {!shopping && (
                  <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                )}
                <h2>{t(...stage.title)}</h2>
                {stage.verification && <b>{percent(v)}</b>}
              </div>
              {stage.verification && (
                <p className="explain">
                  {t(
                    "In checks ka hisaab tayyari se alag hai.",
                    "ان مراحل کا حساب تیاری سے الگ ہے۔",
                  )}
                </p>
              )}
              {stage.groups.map((c) => (
                <Category
                  key={c.id}
                  {...{
                    c,
                    Icon: icons[c.icon],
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
                          query || shopping || remaining
                            ? opens[c.id] === false
                            : !opens[c.id],
                      }),
                  }}
                />
              ))}
            </div>
          ))}
          <p className="empty">
            {t("Koi cheez nahi mili.", "کوئی چیز نہیں ملی۔")}
          </p>
        </div>
      </div>
      <div className="actions">
        <button className="printAction" onClick={() => print("list")}>
          <Printer />
          {t(
            "Checklist print ya PDF save karein",
            "فہرست پرنٹ یا پی ڈی ایف محفوظ کریں",
          )}
        </button>
      </div>
      <Stickers t={t} name={name} />
      <details className="settings panel">
        <summary>
          <Settings2 size={20} />
          {t("Checklist ki settings", "فہرست کی ترتیبات")}
        </summary>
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
      </details>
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
      {model.list ? (
        <Checklist {...{ l, t, message, model }} />
      ) : (
        <Welcome t={t} model={model} />
      )}
      <footer>
        <Install t={t} />
        <div className="credit" dir="ltr" lang="en">
          Powered by{" "}
          <a
            href="https://www.team4stack.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Team4Stack
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
