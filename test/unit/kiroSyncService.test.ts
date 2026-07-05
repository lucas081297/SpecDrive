import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { promises as fs } from "node:fs";
import { KiroSyncService } from "../../src/sync/kiroSyncService";
import { mapKiroTargets } from "../../src/sync/artifactMapper";
import type { Feature } from "../../src/model/feature";

async function feature(root: string): Promise<Feature> {
  const sourceRoot = path.join(root, ".kiro", "specs", "add-login");
  return {
    id: "add-login",
    name: "add-login",
    projectRoot: root,
    format: "kiro",
    path: sourceRoot,
    artifacts: [],
    status: { state: "ready", message: "ready", severity: "info" },
    nextActions: [],
    commands: [],
    sync: {
      sourceRoot,
      targetMappings: await mapKiroTargets(root, sourceRoot)
    }
  };
}

test("verifies synchronized Kiro artifact set", async () => {
  const root = path.resolve("test/fixtures/kiro-synced");
  const service = new KiroSyncService();
  const check = await service.verify(await feature(root));

  assert.equal(check.state, "synchronized");
});

test("verifies out-of-sync Kiro artifact set", async () => {
  const root = path.resolve("test/fixtures/kiro-out-of-sync");
  const service = new KiroSyncService();
  const check = await service.verify(await feature(root));

  assert.equal(check.state, "out-of-sync");
});

test("copies missing targets without modifying Kiro source", async () => {
  const sourceFixture = path.resolve("test/fixtures/kiro-missing-targets");
  const tempRoot = path.resolve("test/fixtures/.tmp-kiro-sync");
  await fs.rm(tempRoot, { recursive: true, force: true });
  await fs.cp(sourceFixture, tempRoot, { recursive: true });

  const service = new KiroSyncService();
  const item = await feature(tempRoot);
  const before = await fs.readFile(path.join(item.path, "requirements.md"), "utf8");
  const check = await service.verify(item);
  assert.equal(check.state, "missing-target");

  const operation = await service.synchronize(item);
  const after = await fs.readFile(path.join(item.path, "requirements.md"), "utf8");

  assert.equal(operation.state, "succeeded");
  assert.equal(after, before);
  assert.equal((await service.verify(item)).state, "synchronized");

  await fs.rm(tempRoot, { recursive: true, force: true });
});

test("requires verification before synchronization", async () => {
  const root = path.resolve("test/fixtures/kiro-missing-targets");
  const service = new KiroSyncService();
  const item = await feature(root);

  await assert.rejects(() => service.synchronize(item), /Run verification/);
});
