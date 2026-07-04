import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

test("extension activation module exports activate", async () => {
  const source = await readFile("src/extension.ts", "utf8");
  assert.match(source, /export async function activate/);
});

test("package main points to compiled extension entrypoint", async () => {
  const manifest = JSON.parse(await readFile("package.json", "utf8")) as { main: string };
  assert.equal(manifest.main, "./dist/src/extension.js");
  assert.equal(existsSync(manifest.main), true);
});
