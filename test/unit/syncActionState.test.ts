import test from "node:test";
import assert from "node:assert/strict";
import { deriveSyncActionState, type SynchronizationCheck } from "../../src/model/sync";

const baseCheck: SynchronizationCheck = {
  artifactSetId: "add-login",
  checkedAt: 1,
  state: "synchronized",
  comparedSpecs: [],
  differences: [],
  failures: []
};

test("hides sync action before verification", () => {
  const state = deriveSyncActionState(undefined);
  assert.equal(state.visibility, "hidden");
});

test("renders synchronized state as disabled", () => {
  const state = deriveSyncActionState(baseCheck);
  assert.equal(state.visibility, "visible");
  assert.equal(state.enabled, false);
  assert.equal(state.label, "Sincronizado");
});

test("renders out-of-sync state as enabled", () => {
  const state = deriveSyncActionState({ ...baseCheck, state: "out-of-sync", differences: ["changed"] });
  assert.equal(state.visibility, "visible");
  assert.equal(state.enabled, true);
  assert.equal(state.label, "Sincronizar");
});

test("renders running state with rotating arrow", () => {
  const state = deriveSyncActionState({ ...baseCheck, state: "out-of-sync" }, true);
  assert.equal(state.enabled, false);
  assert.equal(state.showRotatingArrow, true);
});
