// A first test, to show how node:test works. Add your own tests for Ali's report next to it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the sales export has the columns the README describes", async () => {
  const text = await readFile(new URL("../data/sales.csv", import.meta.url), "utf8");
  const header = text.split("\n")[0].trim();
  assert.equal(header, "date,receipt_no,product,category,quantity,unit_price");
});
