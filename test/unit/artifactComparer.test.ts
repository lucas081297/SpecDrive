import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { compareSpecFiles } from "../../src/sync/artifactComparer";

test("compares normalized spec content", async () => {
  const root = path.resolve("test/fixtures/kiro-synced");
  const source = path.join(root, ".kiro", "specs", "add-login", "requirements.md");
  const target = path.join(root, "specs", "add-login", "spec.md");
  const result = await compareSpecFiles(source, target);

  assert.equal(result.equal, true);
  assert.equal(result.missing, false);
});

test("reports different spec content", async () => {
  const root = path.resolve("test/fixtures/kiro-out-of-sync");
  const source = path.join(root, ".kiro", "specs", "add-login", "requirements.md");
  const target = path.join(root, "specs", "add-login", "spec.md");
  const result = await compareSpecFiles(source, target);

  assert.equal(result.equal, false);
  assert.equal(result.missing, false);
});

test("reports missing target spec", async () => {
  const root = path.resolve("test/fixtures/kiro-missing-targets");
  const source = path.join(root, ".kiro", "specs", "add-login", "requirements.md");
  const target = path.join(root, "specs", "add-login", "spec.md");
  const result = await compareSpecFiles(source, target);

  assert.equal(result.equal, false);
  assert.equal(result.missing, true);
});
