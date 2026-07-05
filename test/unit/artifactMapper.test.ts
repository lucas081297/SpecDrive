import test from "node:test";
import assert from "node:assert/strict";
import * as path from "node:path";
import { mapKiroTargets, targetSlug } from "../../src/sync/artifactMapper";

test("maps Kiro source artifacts to SpecKit and OpenCode destinations", async () => {
  const root = path.resolve("test/fixtures/kiro-basic");
  const source = path.join(root, ".kiro", "specs", "add-login");
  const mappings = await mapKiroTargets(root, source);

  assert.equal(mappings.length, 2);
  assert.equal(mappings[0].targetConvention, "speckit");
  assert.equal(mappings[1].targetConvention, "opencode");
  assert.equal(mappings[0].targetSpec, path.join(root, "specs", "add-login", "spec.md"));
  assert.equal(mappings[1].targetSpec, path.join(root, "opencode", "features", "add-login", "spec.md"));
  assert.ok(mappings.every((mapping) => mapping.artifactMappings.some((artifact) => artifact.sourcePath.endsWith("requirements.md"))));
  assert.ok(mappings.every((mapping) => mapping.artifactMappings.some((artifact) => artifact.targetPath.endsWith("spec.md"))));
});

test("normalizes target slug from source folder name", () => {
  assert.equal(targetSlug(path.join("C:", "Repo", "My Feature")), "my-feature");
});
