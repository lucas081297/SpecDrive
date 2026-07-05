export type SyncTargetConvention = "speckit" | "opencode";
export type SyncCheckState = "unknown" | "synchronized" | "out-of-sync" | "missing-target" | "conflict" | "failed";
export type SyncProgressState = "idle" | "verifying" | "synchronizing" | "succeeded" | "failed";
export type SyncVisibility = "hidden" | "visible";
export type SyncOperationState = "queued" | "running" | "succeeded" | "failed" | "canceled";

export interface SyncTargetMapping {
  targetConvention: SyncTargetConvention;
  sourceRoot: string;
  targetRoot: string;
  sourceSpec: string;
  targetSpec: string;
  artifactMappings: Array<{
    sourcePath: string;
    targetPath: string;
  }>;
}

export interface SynchronizationCheck {
  artifactSetId: string;
  checkedAt: number;
  state: SyncCheckState;
  comparedSpecs: Array<{
    sourcePath: string;
    targetPath: string;
    targetConvention: SyncTargetConvention;
    equal: boolean;
  }>;
  differences: string[];
  failures: string[];
}

export interface SyncActionState {
  visibility: SyncVisibility;
  enabled: boolean;
  label: "Sincronizar" | "Sincronizado";
  progress: SyncProgressState;
  message?: string;
  showRotatingArrow: boolean;
}

export interface SynchronizationOperation {
  operationId: string;
  artifactSetId: string;
  startedAt: number;
  completedAt?: number;
  targets: SyncTargetConvention[];
  state: SyncOperationState;
  copiedArtifacts: Array<{
    sourcePath: string;
    targetPath: string;
  }>;
  errors: string[];
}

export function deriveSyncActionState(check: SynchronizationCheck | undefined, running = false): SyncActionState {
  if (!check) {
    return {
      visibility: "hidden",
      enabled: false,
      label: "Sincronizar",
      progress: running ? "verifying" : "idle",
      showRotatingArrow: false
    };
  }

  if (running) {
    return {
      visibility: "visible",
      enabled: false,
      label: "Sincronizar",
      progress: "synchronizing",
      message: "Sincronizacao em andamento",
      showRotatingArrow: true
    };
  }

  if (check.state === "synchronized") {
    return {
      visibility: "visible",
      enabled: false,
      label: "Sincronizado",
      progress: "succeeded",
      message: "Specs sincronizadas",
      showRotatingArrow: false
    };
  }

  return {
    visibility: "visible",
    enabled: check.state !== "conflict" && check.state !== "failed",
    label: "Sincronizar",
    progress: check.state === "failed" ? "failed" : "idle",
    message: [...check.differences, ...check.failures].join("; "),
    showRotatingArrow: false
  };
}
