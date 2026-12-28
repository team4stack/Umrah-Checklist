import React, { useState } from "react";
import { Tags, Printer } from "lucide-react";
export function print(mode) {
  document.body.dataset.print = mode;
  window.print();
  delete document.body.dataset.print;
}
export function Stickers({ t, name }) {
  const [values, update] = useState([name, "", "", ""]),
    [count, set] = useState("1");
  const fields = ["Name", "Contact / WhatsApp", "Saudi Contact", "Group No"];
  function card(i) {
    return (
      <div key={i} className="tag" dir="ltr">
        <strong>UMRAH PILGRIM – PAKISTAN</strong>
        {fields.map((label, j) => (
          <div key={j}>
            {label}: <bdi>{values[j]}</bdi>
          </div>
        ))}
        {i > 0 && (
          <div>
            Bag No: {i} of {Number(count) || 1}
          </div>
        )}
        <center>
          If found, please call.
          <br />
          <span lang="ar">إذا وجدت هذه الحقيبة، يرجى الاتصال</span>
        </center>
      </div>
    );
  }
  return (
    <details className="panel extra">
      <summary>
        <Tags />
        {t("Bag stickers aur ID card", "بیگ اسٹیکر اور شناختی کارڈ")}
      </summary>
      <p>
        {t(
          "Sirf print ke liye. Yeh maloomat server par nahi jaati. Passport, CNIC ya ghar ka pata na likhein.",
          "صرف پرنٹ کے لیے۔ یہ معلومات سرور پر نہیں جاتیں۔ پاسپورٹ، شناختی کارڈ نمبر یا گھر کا پتہ نہ لکھیں۔",
        )}
      </p>
      {fields.map((f, i) => (
        <label key={i}>
          {t(f, ["نام", "رابطہ / واٹس ایپ", "سعودی رابطہ", "گروپ نمبر"][i])}
          <input
            autoComplete="off"
            maxLength={40}
            value={values[i]}
            onChange={(e) =>
              update(values.map((v, j) => (j === i ? e.target.value : v)))
            }
          />
        </label>
      ))}
      <label>
        {t("Bags ki tadaad", "بیگوں کی تعداد")}
        <select value={count} onChange={(e) => set(e.target.value)}>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i}>{i + 1}</option>
          ))}
        </select>
      </label>
      <div className="bags">
        {Array.from({ length: +count }, (_, i) => card(i + 1))}
      </div>
      <button onClick={() => print("bags")}>
        <Printer />
        {t("Stickers print karein", "اسٹیکر پرنٹ کریں")}
      </button>
      <div className="idcard">{card(0)}</div>
      <button onClick={() => print("card")}>
        <Printer />
        {t("ID card print karein", "کارڈ پرنٹ کریں")}
      </button>
    </details>
  );
}
