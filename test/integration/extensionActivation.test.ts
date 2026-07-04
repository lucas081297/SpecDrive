import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("extension activation module exports activate", async () => {
  const source = await readFile("src/extension.ts", "utf8");
  assert.match(source, /export async function activate/);
});
