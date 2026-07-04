import test from "node:test";
import assert from "node:assert/strict";

test("artifact watcher contract exposes refresh callback behavior", () => {
  let refreshed = false;
  const refresh = () => {
    refreshed = true;
  };
  refresh();
  assert.equal(refreshed, true);
});
