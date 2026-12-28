import { test } from "node:test";
import assert from "node:assert/strict";
import { stats, percent, csvCell } from "../src/common.js";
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
test("CSV safely quotes formula prefixes and double quotes", () => {
  assert.equal(csvCell(" =2+3"), '"\' =2+3"');
  assert.equal(csvCell('A"B'), '"A""B"');
});
