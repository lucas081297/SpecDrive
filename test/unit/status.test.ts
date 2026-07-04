import test from "node:test";
import assert from "node:assert/strict";
import { deriveArtifactStatus, deriveFeatureStatus } from "../../src/model/status";
import type { Artifact } from "../../src/model/artifact";

test("marks missing artifact as warning", () => {
  const artifact: Artifact = { id: "spec:a", kind: "spec", label: "spec.md", path: "a/spec.md", exists: false };
  assert.equal(deriveArtifactStatus(artifact).state, "missing");
});

test("marks feature incomplete when checklist has open items", () => {
  const artifacts: Artifact[] = [
    { id: "spec:a", kind: "spec", label: "spec.md", path: "a/spec.md", exists: true },
    {
      id: "checklist:a",
      kind: "checklist",
      label: "requirements.md",
      path: "a/checklists/requirements.md",
      exists: true,
      completion: { total: 2, completed: 1, incomplete: 1 }
    }
  ];
  assert.equal(deriveFeatureStatus(artifacts).state, "incomplete");
});
