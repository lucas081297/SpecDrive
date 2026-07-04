import test from "node:test";
import assert from "node:assert/strict";
import { isCommandAvailable } from "../../src/commands/commandRegistry";

test("unavailable command does not pass availability checks", () => {
  assert.equal(isCommandAvailable({ id: "x", label: "X", format: "any", scope: "workspace", commandLine: "" }), false);
});
