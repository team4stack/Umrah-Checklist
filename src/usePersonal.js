import { useState } from "react";
const key = "umrah.personal.v1";
function restore() {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
export function usePersonal() {
  const [list, set] = useState(restore),
    [state, status] = useState("saved");
  function save(value) {
    try {
      if (value) localStorage.setItem(key, JSON.stringify(value));
      else localStorage.removeItem(key);
      status("saved");
    } catch {
      if (!value) {
        status("deleteError");
        return;
      }
      status("deviceError");
    }
    set(value);
  }
  return {
    list,
    state,
    start: (name) => save({ name, statuses: {} }),
    change: (patch) =>
      save({ ...list, statuses: { ...list.statuses, ...patch } }),
    remove: () => save(null),
  };
}
