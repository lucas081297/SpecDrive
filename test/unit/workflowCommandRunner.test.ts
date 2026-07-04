import test from "node:test";
import assert from "node:assert/strict";
import { isCommandAvailable } from "../../src/commands/commandRegistry";

test("unavailable workflow commands have empty command lines", () => {
  assert.equal(isCommandAvailable({ id: "missing", label: "Missing", format: "any", scope: "workspace", commandLine: "" }), false);
});
