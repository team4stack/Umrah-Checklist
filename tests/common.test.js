import { test } from "node:test";
import assert from "node:assert/strict";
import { stats, percent } from "../src/common.js";
import {
  ALL_ITEMS,
  PACK_ITEMS,
  VERIFY_ITEMS,
  ITEM_IDS,
  CATEGORIES,
} from "../src/catalog.ts";
test("stable, bilingual checklist separates packing and verification", () => {
  assert.deepEqual(
    [
      CATEGORIES.length,
      ALL_ITEMS.length,
      ITEM_IDS.size,
      PACK_ITEMS.length,
      VERIFY_ITEMS.length,
    ],
    [14, 188, 188, 157, 31],
  );
  for (const { label } of ALL_ITEMS)
    assert.ok(label.ro && /[\u0600-\u06ff]/.test(label.ur));
});
test("percentage excludes N/A and never reports a false completion", () => {
  const items = PACK_ITEMS.slice(0, 3);
  const s = { "doc-01": "done", "doc-03": "na" };
  assert.equal(percent(stats(items, s)), "50%");
  s["doc-02"] = "done";
  assert.equal(percent(stats(items, s)), "100%");
  s["doc-01"] = s["doc-02"] = "na";
  assert.equal(percent(stats(items, s)), "N/A");
  assert.equal(stats(items, {}).left, 3);
});
import { ticks, progressKey, readProgress } from "../src/progress.js";
test("migration drops names and draft input and retains only valid ticks", () => {
  const m = new Map([
    [
      "umrah.personal.v1",
      JSON.stringify({
        name: "Private",
        statuses: {
          "doc-01": "done",
          "ele-01": "na",
          "men-01": null,
          other: "done",
          "med-01": "Private",
        },
      }),
    ],
    ["umrah.personal.draft", "Private"],
  ]);
  const browser = {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => m.set(k, v),
    removeItem: (k) => m.delete(k),
  };
  const expected = { "doc-01": "done", "ele-01": "na" };
  assert.deepEqual(readProgress(browser), expected);
  assert.deepEqual([...m], [[progressKey, JSON.stringify(expected)]]);
  assert.deepEqual(ticks({ ...expected, "ele-01": null }), {
    "doc-01": "done",
  });
});
import { makeBackup, parseBackup, shoppingItem } from "../src/progress.js";
test("backup roundtrip strips form data and rejects unsupported or malformed selections", () => {
  const original = { "doc-12": "done", "car-01": "na" };
  const text = makeBackup({ ...original, name: "Private" }, 123);
  assert.ok(!text.includes("Private"));
  assert.deepEqual(parseBackup(text), original);
  for (const broken of [
    "{}",
    "not json",
    text.replace('"done"', '"yes"'),
    text.replace("doc-12", "doc-99"),
    text.replace('"version": 1', '"version": 9'),
  ])
    assert.throws(() => parseBackup(broken));
});
test("shopping list excludes appointments, verification and paperwork", () => {
  assert.equal(VERIFY_ITEMS.filter(shoppingItem).length, 0);
  const ids = PACK_ITEMS.filter(shoppingItem).map((i) => i.id);
  assert.ok(ids.includes("ele-06") && ids.includes("car-01"));
  for (const key of ["doc-01", "doc-15", "med-03", "mon-02"])
    assert.ok(!ids.includes(key));
});
