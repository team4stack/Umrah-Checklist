import React, { useEffect, useState, useRef } from "react";
import {
  Download,
  Upload,
  Smartphone,
  WifiOff,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { makeBackup, parseBackup } from "./progress";

const hosted = !!document.querySelector("link[rel=manifest]");
let installation;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installation = e;
});
export function Install({ t }) {
  const [standalone, setInstalled] = useState(
    () =>
      matchMedia("(display-mode: standalone)").matches || navigator.standalone,
  );
  const [network, online] = useState(navigator.onLine);
  const [info, show] = useState(false);
  const [cache, ready] = useState("waiting");
  useEffect(() => {
    const installed = () => {
      installation = null;
      setInstalled(true);
    };
    const update = () => online(navigator.onLine);
    window.addEventListener("appinstalled", installed);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    if (hosted && import.meta.env.PROD && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./", updateViaCache: "none" })
        .then(() => navigator.serviceWorker.ready)
        .then(() => ready("ready"))
        .catch(() => ready("failed"));
    } else ready("failed");
    return () => {
      window.removeEventListener("appinstalled", installed);
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  if (!hosted) return null;
  async function install() {
    if (!installation) {
      show(!info);
      return;
    }
    const event = installation;
    installation = null;
    try {
      await event.prompt();
      await event.userChoice;
    } catch {
      show(true);
    }
  }
  return (
    <div className="device">
      <div className="connection">
        {!network ? (
          <WifiOff size={17} />
        ) : cache === "ready" ? (
          <CheckCircle2 size={17} />
        ) : null}
        {!network
          ? t("Offline", "آف لائن")
          : cache === "ready"
            ? t("Offline bhi tayyar", "آف لائن بھی تیار")
            : cache === "waiting"
              ? t("Offline ke liye tayyari…", "آف لائن کی تیاری…")
              : t("Offline save nahi hua", "آف لائن محفوظ نہیں ہوا")}
      </div>
      {!standalone && (
        <button type="button" onClick={install}>
          <Smartphone size={18} />
          {t("App install karein", "ایپ انسٹال کریں")}
        </button>
      )}
      {info && !standalone && (
        <div className="installHelp">
          <p>
            {t(
              "Android par Chrome ka ⋮ menu kholein. “Add to Home screen” ya “Install app” chunein.",
              "اینڈرائیڈ پر کروم کا ⋮ مینو کھولیں۔ “Add to Home screen” یا “Install app” منتخب کریں۔",
            )}
          </p>
          <p>
            {t(
              "iPhone par Safari mein Share dabayein, phir “Add to Home Screen” aur “Add”. Pehle backup rakh lein.",
              "آئی فون پر سفاری میں شیئر دبائیں، پھر “Add to Home Screen” اور “Add”۔ پہلے بیک اپ رکھ لیں۔",
            )}
          </p>
        </div>
      )}
    </div>
  );
}

export function Updated({ time, t, l }) {
  if (!time) return null;
  return (
    <small className="updated">
      <Clock3 size={16} />
      {t("Aakhri tabdeeli", "آخری تبدیلی")}{" "}
      <time dateTime={new Date(time).toISOString()}>
        {new Intl.DateTimeFormat(l === "ur" ? "ur-PK" : "en-PK", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(time)}
      </time>
    </small>
  );
}

export function Backup({ t, model }) {
  const input = useRef(null);
  const [report, set] = useState("");
  function download() {
    const blob = new Blob(
      [makeBackup(model.list.statuses, model.list.updatedAt)],
      { type: "application/json" },
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "umrah-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    set("download");
  }
  async function load(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 32000) throw Error();
      const data = parseBackup(await file.text());
      const done = Object.values(data).filter((v) => v === "done").length;
      const counts =
        done +
        t(" tayyar", " تیار") +
        " · " +
        (Object.keys(data).length - done) +
        " N/A";
      if (
        !confirm(
          counts +
            "\n" +
            (model.list
              ? t(
                  "Maujooda nishaan is backup se badal dein?",
                  "موجودہ نشان اس بیک اپ سے بدل دیں؟",
                )
              : t("Yeh checklist kholein?", "یہ فہرست کھولیں؟")),
        )
      )
        return;
      model.replace(data);
      set("restored");
    } catch {
      set("invalid");
    }
  }
  return (
    <div className="backup">
      {model.list && (
        <button type="button" onClick={download}>
          <Download size={19} />
          {t("Backup lein", "بیک اپ لیں")}
        </button>
      )}
      <input
        ref={input}
        hidden
        type="file"
        accept=".json,application/json"
        onChange={load}
      />
      <button
        type="button"
        onClick={() => {
          set("");
          input.current.click();
        }}
      >
        <Upload size={19} />
        {model.list
          ? t("Restore karein", "بحال کریں")
          : t("Purana backup kholein", "پرانا بیک اپ کھولیں")}
      </button>
      {report && (
        <span role={report === "invalid" ? "alert" : "status"}>
          {
            {
              invalid: t(
                "File durust nahi. Umrah checklist ki JSON file chunein.",
                "فائل درست نہیں۔ عمرہ فہرست کی JSON فائل چنیں۔",
              ),
              download: t(
                "Downloads mein JSON file dekhein. Doosre phone par yahi file restore karein.",
                "ڈاؤن لوڈز میں JSON فائل دیکھیں۔ دوسرے فون پر یہی فائل بحال کریں۔",
              ),
              restored:
                model.state === "saved"
                  ? t("Backup bahal ho gaya.", "بیک اپ بحال ہو گیا۔")
                  : t(
                      "Backup khula lekin save nahi hua.",
                      "بیک اپ کھلا لیکن محفوظ نہیں ہوا۔",
                    ),
            }[report]
          }
        </span>
      )}
    </div>
  );
}
