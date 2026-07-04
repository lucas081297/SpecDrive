import type { Artifact } from "../model/artifact";
import type { ProjectFormat } from "../model/project";

export function calculateNextActions(format: ProjectFormat, artifacts: Artifact[]): string[] {
  const missingKinds = new Set(artifacts.filter((artifact) => !artifact.exists).map((artifact) => artifact.kind));
  const actions: string[] = [];

  if (format === "speckit") {
    if (missingKinds.has("plan")) actions.push("Generate plan");
    if (missingKinds.has("tasks")) actions.push("Generate tasks");
    if (missingKinds.has("research") || missingKinds.has("data-model")) actions.push("Run planning workflow");
  }

  if (format === "openspec") {
    if (missingKinds.has("spec")) actions.push("Add or update OpenSpec proposal/spec");
    if (missingKinds.has("tasks")) actions.push("Add OpenSpec task list");
  }

  const incomplete = artifacts.find((artifact) => artifact.completion && artifact.completion.incomplete > 0);
  if (incomplete) {
    actions.push(`Complete ${incomplete.label}`);
  }

  return actions;
}
