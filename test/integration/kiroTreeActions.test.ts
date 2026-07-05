import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("tree provider exposes Kiro synchronization actions below specs", async () => {
  const providerSource = await readFile("src/tree/specTreeDataProvider.ts", "utf8");
  const itemSource = await readFile("src/tree/treeItems.ts", "utf8");

  assert.match(providerSource, /element\.project\.format !== "kiro"/);
  assert.match(providerSource, /flatMap/);
  assert.match(providerSource, /VerifySyncTreeItem/);
  assert.match(providerSource, /artifact\.path\.toLowerCase\(\)\.endsWith\("\.md"\)/);
  assert.match(itemSource, /SyncActionTreeItem/);
  assert.match(itemSource, /\$\{state\.label\} \$\{feature\.name\}/);
  assert.match(itemSource, /Verificar sincronizacao \$\{feature\.name\}/);
  assert.match(itemSource, /charts\.blue/);
  assert.match(itemSource, /charts\.green/);
  assert.match(itemSource, /charts\.orange/);
  assert.match(itemSource, /sync~spin/);
});
