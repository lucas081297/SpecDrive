import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { detectSpeckitProject } from "../../src/detection/speckitDetector";

const config = {
  enabledFormats: ["speckit", "openspec"] as Array<"speckit" | "openspec">,
  includePatterns: [],
  excludePatterns: [],
  speckitCommands: {},
  openspecCommands: {},
  confirmConcurrentRuns: true,
  autoRefresh: true
};

test("detects SpecKit feature artifacts", async () => {
  const root = path.resolve("test/fixtures/speckit-basic");
  const project = await detectSpeckitProject(root, config);
  assert.equal(project?.format, "speckit");
  assert.ok(project?.features.some((feature) => feature.id === "001-alpha"));
});

test("detects SpecKit feature paths with spaces and non-English characters", async () => {
  const root = path.resolve("test/fixtures/speckit-basic");
  const project = await detectSpeckitProject(root, config);
  assert.ok(project?.features.some((feature) => feature.id === "004-caminho com espaço ç"));
});
