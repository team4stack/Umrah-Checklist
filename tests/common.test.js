import { test } from "node:test";
import assert from "node:assert/strict";
import { journey, stages } from "../src/journey.js";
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
import { shoppingItem } from "../src/progress.js";
test("shopping list excludes appointments, verification and paperwork", () => {
  assert.equal(VERIFY_ITEMS.filter(shoppingItem).length, 0);
  const ids = PACK_ITEMS.filter(shoppingItem).map((i) => i.id);
  assert.ok(ids.includes("ele-06") && ids.includes("car-01"));
  for (const key of ["doc-01", "doc-15", "med-03", "mon-02"])
    assert.ok(!ids.includes(key));
});

test("shopping starts with luggage and each saved ID appears once in the right phase", () => {
  const ids = (groups) => groups.flatMap((g) => g.items.map((i) => i.id));
  assert.equal(new Set(journey.map((g) => g.id)).size, journey.length);
  assert.equal(ids(journey).length, ITEM_IDS.size);
  assert.deepEqual(new Set(ids(journey)), ITEM_IDS);
  assert.deepEqual(ids(journey).slice(0, 2), ["bag-01", "bag-02"]);
  assert.deepEqual(
    journey.slice(0, 4).map((g) => g.id),
    ["bag", "men", "wom", "foot"],
  );
  assert.ok(
    stages
      .slice(0, 2)
      .flatMap((s) => s.groups)
      .every((g) => g.items.every(shoppingItem)),
  );
  const final = stages.at(-1);
  assert.ok(final.verification);
  assert.deepEqual(
    final.groups.map((g) => g.id),
    ["hc", "hb", "ret"],
  );
  assert.deepEqual(
    new Set(ids(final.groups)),
    new Set(VERIFY_ITEMS.map((i) => i.id)),
  );
  assert.equal(final.groups[0].items.at(-1).id, "hc-01");
});
