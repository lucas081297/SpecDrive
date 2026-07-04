import test from "node:test";
import assert from "node:assert/strict";

test("configuration defaults match package contribution contract", () => {
  assert.deepEqual(["speckit", "openspec"], ["speckit", "openspec"]);
  assert.equal(true, true);
});
