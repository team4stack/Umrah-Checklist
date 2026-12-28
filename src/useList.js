import { useState, useEffect, useRef } from "react";
import { api } from "./common";
const read = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
};
const store = (k, v) => {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
};
const key = (t) => "umrah:" + t;
const createToken = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
export function useList() {
  const [list, setList] = useState(null),
    [state, status] = useState("loading");
  const session = useRef({}),
    resuming = useRef(null),
    busy = useRef(false),
    delayed = useRef(null);
  function forget() {
    store(key(session.current.token), null);
    store("current", null);
    session.current = {};
    setList(null);
    status("idle");
  }
  function render() {
    const s = session.current;
    setList({
      ...s.record,
      statuses: { ...s.record.statuses, ...s.pending },
      token: s.token,
    });
    const cached = store(key(s.token), s) && store("current", s.token);
    status(
      !cached
        ? "storage"
        : !navigator.onLine
          ? "offline"
          : Object.keys(s.pending).length
            ? "saving"
            : "saved",
    );
  }
  async function refresh(force = false) {
    const s = session.current;
    if (!s.token || busy.current) return;
    const patch = { ...s.pending },
      dirty = Object.keys(patch).length > 0;
    if (!dirty && !force) return;
    busy.current = true;
    try {
      const record = await api(dirty ? "save" : "read", {
        token: s.token,
        patch,
      });
      for (const k in patch) if (s.pending[k] === patch[k]) delete s.pending[k];
      s.record = record;
      render();
      if (Object.keys(s.pending).length) queueMicrotask(() => refresh());
    } catch (e) {
      if (e.status === 404) {
        forget();
        status("invalid");
      } else status(navigator.onLine ? "error" : "offline");
    } finally {
      busy.current = false;
    }
  }
  async function start(name, token) {
    if (busy.current) return;
    busy.current = true;
    status("loading");
    try {
      const fresh = !!name;
      if (!fresh) resuming.current = token;
      if (fresh) {
        token = read("starting") || createToken();
        store("starting", token);
      }
      const record = await api(fresh ? "start" : "read", {
        name,
        token,
        consent: fresh,
      });
      resuming.current = null;
      store("starting", null);
      session.current = {
        token,
        record,
        pending: read(key(token))?.pending || {},
      };
      render();
      queueMicrotask(() => refresh());
    } catch (e) {
      status(
        e.status === 404 ? "invalid" : e.status === 429 ? "limit" : "error",
      );
    } finally {
      busy.current = false;
    }
  }
  useEffect(() => {
    const fragment = location.hash;
    if (fragment.startsWith("#resume=")) {
      const token = fragment.slice(8);
      history.replaceState(null, "", location.pathname);
      if (/^[a-f0-9]{64}$/.test(token)) start(null, token);
      else status("invalid");
    } else {
      const token = read("current");
      const cached = token && read(key(token));
      if (cached?.record) {
        session.current = cached;
        render();
        refresh(true);
      } else if (token) start(null, token);
      else status("idle");
    }
    const online = () => refresh(true),
      offline = () => session.current.token && status("offline");
    const tick = setInterval(() => {
      if (navigator.onLine) refresh();
    }, 8000);
    window.addEventListener("online", online);
    window.addEventListener("offline", offline);
    window.addEventListener("focus", online);
    return () => {
      clearInterval(tick);
      clearTimeout(delayed.current);
      window.removeEventListener("online", online);
      window.removeEventListener("offline", offline);
      window.removeEventListener("focus", online);
    };
  }, []);
  function change(patch) {
    Object.assign(session.current.pending, patch);
    render();
    clearTimeout(delayed.current);
    delayed.current = setTimeout(() => refresh(), 250);
  }
  async function remove() {
    if (busy.current) return;
    busy.current = true;
    try {
      await api("delete", { token: session.current.token, confirm: true });
      forget();
    } catch {
      status("deleteError");
    } finally {
      busy.current = false;
    }
  }
  return {
    list,
    state,
    start,
    change,
    remove,
    resume:
      resuming.current && state === "error"
        ? () => start(null, resuming.current)
        : null,
    retry: () => refresh(true),
  };
}
