import type { Artifact } from "./artifact";

export type StatusState = "missing" | "incomplete" | "ready" | "changed" | "unknown";
export type StatusSeverity = "info" | "warning" | "error";

export interface ArtifactStatus {
  state: StatusState;
  source?: string;
  message: string;
  severity: StatusSeverity;
}

export function deriveArtifactStatus(artifact: Artifact): ArtifactStatus {
  if (!artifact.exists) {
    return {
      state: "missing",
      source: artifact.path,
      message: `${artifact.label} is missing`,
      severity: "warning"
    };
  }

  if (artifact.completion && artifact.completion.incomplete > 0) {
    return {
      state: "incomplete",
      source: artifact.path,
      message: `${artifact.completion.incomplete} checklist item(s) incomplete`,
      severity: "warning"
    };
  }

  return {
    state: "ready",
    source: artifact.path,
    message: `${artifact.label} is ready`,
    severity: "info"
  };
}

export function deriveFeatureStatus(artifacts: Artifact[]): ArtifactStatus {
  const missing = artifacts.find((artifact) => !artifact.exists);
  if (missing) {
    return deriveArtifactStatus(missing);
  }

  const incomplete = artifacts.find((artifact) => artifact.completion && artifact.completion.incomplete > 0);
  if (incomplete) {
    return deriveArtifactStatus(incomplete);
  }

  if (artifacts.length === 0) {
    return {
      state: "unknown",
      message: "No recognized artifacts",
      severity: "warning"
    };
  }

  return {
    state: "ready",
    message: "Recognized artifacts are ready",
    severity: "info"
  };
}
