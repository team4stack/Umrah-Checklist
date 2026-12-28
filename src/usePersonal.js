import { useState } from "react";
import { progressKey, readProgress, ticks } from "./progress";
function restore() {
  try {
    const statuses = readProgress(localStorage);
    return { list: statuses ? { statuses, name: "" } : null, state: "saved" };
  } catch {
    return { list: null, state: "deviceError" };
  }
}
export function usePersonal() {
  const [{ list, state }, set] = useState(restore);
  function save(value) {
    try {
      if (value)
        localStorage.setItem(progressKey, JSON.stringify(value.statuses));
      else localStorage.removeItem(progressKey);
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
    start: (name) => save({ name, statuses: {} }),
    change: (patch) =>
      save({ ...list, statuses: ticks({ ...list.statuses, ...patch }) }),
    remove: () => save(null),
  };
}
