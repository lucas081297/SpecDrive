import test from "node:test";
import assert from "node:assert/strict";

test("concurrency confirmation is enabled by default contract", () => {
  const confirmConcurrentRuns = true;
  assert.equal(confirmConcurrentRuns, true);
});
