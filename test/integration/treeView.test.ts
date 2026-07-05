import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("tree provider includes empty states and command group", async () => {
  const source = await readFile("src/tree/specTreeDataProvider.ts", "utf8");
  assert.match(source, /Open a folder to inspect specifications/);
  assert.match(source, /No SpecKit, OpenSpec, or Kiro project detected/);
  assert.match(source, /Commands/);
});
