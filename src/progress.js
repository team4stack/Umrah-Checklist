import { ITEM_IDS } from "./catalog.ts";

export const progressKey = "umrah.ticks.v2";

// Store only recognized, non-empty checklist answers. Never copy form fields.
export function ticks(data) {
  return Object.fromEntries(
    Object.entries(data ?? {}).filter(
      ([id, value]) => ITEM_IDS.has(id) && (value === "done" || value === "na"),
    ),
  );
}
export function readProgress(storage) {
  const previous = "umrah.personal.v1";
  storage.removeItem("umrah.personal.draft");
  storage.removeItem("umrah.group.draft");
  const saved = storage.getItem(progressKey);
  const legacy = storage.getItem(previous);
  if (saved !== null) {
    if (legacy !== null) storage.removeItem(previous);
    return ticks(JSON.parse(saved));
  }
  if (legacy === null) return null;
  const answers = ticks(JSON.parse(legacy)?.statuses);
  storage.setItem(progressKey, JSON.stringify(answers));
  storage.removeItem(previous);
  return answers;
}

export const dateKey = "umrah.updated.v1";
export function makeBackup(statuses, updatedAt) {
  return JSON.stringify(
    {
      app: "umrah-checklist",
      version: 1,
      updatedAt: updatedAt ?? null,
      statuses: ticks(statuses),
    },
    null,
    2,
  );
}
export function parseBackup(text) {
  if (text.length > 32000) throw Error("Backup too large");
  const data = JSON.parse(text);
  if (
    data?.app !== "umrah-checklist" ||
    data.version !== 1 ||
    !data.statuses ||
    typeof data.statuses !== "object" ||
    Array.isArray(data.statuses)
  )
    throw Error("Invalid backup");
  const clean = ticks(data.statuses);
  if (Object.keys(clean).length !== Object.keys(data.statuses).length)
    throw Error("Unknown item or status");
  return clean;
}
const shoppingIds = new Set([
  "doc-21",
  "fam-01",
  "fam-02",
  "fam-04",
  "fam-05",
  "fam-06",
  "fam-07",
]);
export function shoppingItem({ id }) {
  const [group, num] = id.split("-");
  return (
    shoppingIds.has(id) ||
    ["men", "wom", "car", "day"].includes(group) ||
    (group === "bag" && +num <= 19) ||
    (group === "ele" && +num <= 8) ||
    (group === "iba" && [1, 2, 3, 5, 6].includes(+num)) ||
    (group === "med" && ![2, 3, 20].includes(+num))
  );
}
