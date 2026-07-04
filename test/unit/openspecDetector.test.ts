import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { detectOpenSpecProject } from "../../src/detection/openspecDetector";

const config = {
  enabledFormats: ["speckit", "openspec"] as Array<"speckit" | "openspec">,
  includePatterns: [],
  excludePatterns: [],
  speckitCommands: {},
  openspecCommands: {},
  confirmConcurrentRuns: true,
  autoRefresh: true
};

test("detects OpenSpec changes", async () => {
  const root = path.resolve("test/fixtures/openspec-basic");
  const project = await detectOpenSpecProject(root, config);
  assert.equal(project?.format, "openspec");
  assert.ok(project?.features.some((feature) => feature.id === "add-login"));
});
