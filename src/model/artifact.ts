export type ArtifactKind =
  | "spec"
  | "plan"
  | "tasks"
  | "checklist"
  | "contract"
  | "research"
  | "data-model"
  | "quickstart"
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
  completion?: ArtifactCompletion;
  lastChanged?: number;
}
