import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("tree provider exposes Kiro synchronization action area", async () => {
  const providerSource = await readFile("src/tree/specTreeDataProvider.ts", "utf8");
  const itemSource = await readFile("src/tree/treeItems.ts", "utf8");

  assert.match(providerSource, /Synchronization/);
  assert.match(providerSource, /VerifySyncTreeItem/);
  assert.match(itemSource, /SyncActionTreeItem/);
  assert.match(itemSource, /sync~spin/);
});
