import { useEffect, useState } from "react";
import { progressKey, dateKey, readProgress, ticks } from "./progress";
function restore() {
  try {
    const statuses = readProgress(localStorage);
    const date = Number(localStorage.getItem(dateKey));
    return {
      list: statuses
        ? {
            statuses,
            name: "",
            updatedAt:
              date > 0 && Number.isFinite(new Date(date).getTime())
                ? date
                : null,
          }
        : null,
      state: "saved",
    };
  } catch {
    return { list: null, state: "deviceError" };
  }
}
export function usePersonal() {
  const [{ list, state }, set] = useState(restore);
  useEffect(() => {
    const sync = (e) => {
      if (e.key !== progressKey && e.key !== dateKey && e.key !== null) return;
      const current = restore();
      set((prev) =>
        current.list && prev.list
          ? { ...current, list: { ...current.list, name: prev.list.name } }
          : current,
      );
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function save(value) {
    try {
      if (value) {
        localStorage.setItem(progressKey, JSON.stringify(value.statuses));
        localStorage.setItem(dateKey, String(value.updatedAt));
      } else {
        localStorage.removeItem(progressKey);
        localStorage.removeItem(dateKey);
      }
      set({ list: value, state: "saved" });
    } catch {
      set(
        value
          ? { list: value, state: "deviceError" }
          : { list, state: "deleteError" },
      );
    }
  }
  return {
    list,
    state,
    start: (name) => save({ name, statuses: {}, updatedAt: Date.now() }),
    change: (patch) =>
      save({
        ...list,
        statuses: ticks({ ...list.statuses, ...patch }),
        updatedAt: Date.now(),
      }),
    replace: (statuses) =>
      save({ name: list?.name || "", statuses, updatedAt: Date.now() }),
    remove: () => save(null),
  };
}
