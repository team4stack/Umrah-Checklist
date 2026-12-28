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
