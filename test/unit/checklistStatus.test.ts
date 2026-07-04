import test from "node:test";
import assert from "node:assert/strict";
import { parseChecklistCompletion } from "../../src/status/checklistStatus";

test("parses checklist completion counts", () => {
  const result = parseChecklistCompletion(["- [x] Done", "- [X] Also done", "- [ ] Open"].join("\n"));
  assert.deepEqual(result, { total: 3, completed: 2, incomplete: 1 });
});
