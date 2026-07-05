import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { detectKiroProject } from "../../src/detection/kiroDetector";

const config = {
  enabledFormats: ["speckit", "openspec", "kiro"] as Array<"speckit" | "openspec" | "kiro">,
  includePatterns: [],
  excludePatterns: [],
  speckitCommands: {},
  openspecCommands: {},
  kiroCommands: {},
  confirmConcurrentRuns: true,
  autoRefresh: true
};

test("detects Kiro artifact sets", async () => {
  const root = path.resolve("test/fixtures/kiro-basic");
  const project = await detectKiroProject(root, config);

  assert.equal(project?.format, "kiro");
  assert.ok(project?.features.some((feature) => feature.id === "add-login"));
  assert.equal(project?.features[0].sync?.targetMappings.length, 1);
  assert.equal(project?.features[0].sync?.targetMappings[0].targetConvention, "speckit");
});

test("does not detect Kiro when format is disabled", async () => {
  const root = path.resolve("test/fixtures/kiro-basic");
  const project = await detectKiroProject(root, { ...config, enabledFormats: ["speckit", "openspec"] });

  assert.equal(project, undefined);
});
