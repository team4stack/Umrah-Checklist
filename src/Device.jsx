import React, { useEffect, useState } from "react";
import { Smartphone, WifiOff, CheckCircle2, Clock3 } from "lucide-react";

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
              "iPhone par Safari mein Share dabayein, phir “Add to Home Screen” aur “Add”.",
              "آئی فون پر سفاری میں شیئر دبائیں، پھر “Add to Home Screen” اور “Add”۔",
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
