import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { detectProjects } from "../../src/detection/projectDetector";

const config = {
  enabledFormats: ["speckit", "openspec"] as Array<"speckit" | "openspec">,
  includePatterns: [],
  excludePatterns: [],
  speckitCommands: {},
  openspecCommands: {},
  confirmConcurrentRuns: true,
  autoRefresh: true
};

test("marks mixed format workspace as ambiguous", async () => {
  const root = path.resolve("test/fixtures/mixed-workspace");
  const folders = [{ uri: { fsPath: root, toString: () => root }, name: "mixed", index: 0 }] as any;
  const state = await detectProjects(folders, config);
  assert.equal(state.projects.length, 2);
  assert.ok(state.projects.every((project) => project.ambiguous));
});
