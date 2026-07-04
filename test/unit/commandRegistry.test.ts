import test from "node:test";
import assert from "node:assert/strict";
import { getDefaultCommands, resolveCommandLine, isCommandAvailable } from "../../src/commands/commandRegistry";

test("returns default SpecKit commands with overrides", () => {
  const commands = getDefaultCommands("speckit", {
    enabledFormats: ["speckit", "openspec"],
    includePatterns: [],
    excludePatterns: [],
    speckitCommands: { "speckit.plan": "custom plan {feature}" },
    openspecCommands: {},
    confirmConcurrentRuns: true,
    autoRefresh: true
  });

  assert.equal(commands.find((command) => command.id === "speckit.plan")?.commandLine, "custom plan {feature}");
});

test("resolves command templates with quoted paths", () => {
  const line = resolveCommandLine(
    { id: "x", label: "X", format: "speckit", scope: "feature", commandLine: "run {feature}" },
    {
      workspacePath: "C:/Repo",
      projectRoot: "C:/Repo",
      feature: {
        id: "001-alpha",
        name: "Alpha",
        projectRoot: "C:/Repo",
        format: "speckit",
        path: "C:/Repo/specs/001 alpha",
        artifacts: [],
        status: { state: "ready", message: "ready", severity: "info" },
        nextActions: [],
        commands: []
      }
    }
  );
  assert.equal(line, 'run "C:/Repo/specs/001 alpha"');
});

test("empty command templates are unavailable", () => {
  assert.equal(isCommandAvailable({ id: "x", label: "X", format: "any", scope: "workspace", commandLine: " " }), false);
});
