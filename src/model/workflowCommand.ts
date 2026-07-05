export type WorkflowFormat = "speckit" | "openspec" | "kiro" | "any";
export type WorkflowScope = "workspace" | "project" | "feature" | "artifact";
export type WorkflowRunState = "idle" | "running" | "succeeded" | "failed" | "canceled" | "unavailable";

export interface WorkflowCommand {
  id: string;
  label: string;
  format: WorkflowFormat;
  scope: WorkflowScope;
  commandLine: string;
  workingDirectory?: string;
  requiresFeature?: boolean;
  requiresConfirmation?: boolean;
  runState?: WorkflowRunState;
  lastOutput?: string;
}
