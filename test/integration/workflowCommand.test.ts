import test from "node:test";
import assert from "node:assert/strict";
import { resolveCommandLine } from "../../src/commands/commandRegistry";

test("workflow command can resolve a feature context", () => {
  const result = resolveCommandLine(
    { id: "x", label: "X", format: "speckit", scope: "feature", commandLine: "speckit plan {featureId}" },
    {
      workspacePath: "repo",
      projectRoot: "repo",
      feature: {
        id: "001-alpha",
        name: "Alpha",
        projectRoot: "repo",
        format: "speckit",
        path: "repo/specs/001-alpha",
        artifacts: [],
        status: { state: "ready", message: "ready", severity: "info" },
        nextActions: [],
        commands: []
      }
    }
  );
  assert.equal(result, "speckit plan 001-alpha");
});
