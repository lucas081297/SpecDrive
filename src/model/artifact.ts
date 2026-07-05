export type ArtifactKind =
  | "spec"
  | "plan"
  | "tasks"
  | "checklist"
  | "contract"
  | "research"
  | "data-model"
  | "quickstart"
  | "kiro-source"
  | "sync-target"
  | "other";

export interface ArtifactCompletion {
  total: number;
  completed: number;
  incomplete: number;
}

export interface Artifact {
  id: string;
  kind: ArtifactKind;
  label: string;
  path: string;
  exists: boolean;
  origin?: "speckit" | "openspec" | "kiro" | "opencode";
  targetConvention?: "speckit" | "opencode";
  completion?: ArtifactCompletion;
  lastChanged?: number;
}
