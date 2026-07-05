import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("extension registers Kiro verify and sync commands", async () => {
  const manifest = await readFile("package.json", "utf8");
  const extensionSource = await readFile("src/extension.ts", "utf8");

  assert.match(manifest, /specdrive\.verifySync/);
  assert.match(manifest, /specdrive\.syncArtifacts/);
  assert.match(extensionSource, /VerifySyncCommand/);
  assert.match(extensionSource, /SyncArtifactsCommand/);
});
