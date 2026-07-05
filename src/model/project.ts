import type { Feature } from "./feature";
import type { WorkflowCommand } from "./workflowCommand";

export type ProjectFormat = "speckit" | "openspec" | "kiro" | "unknown";

export interface SpecProject {
  rootPath: string;
  format: ProjectFormat;
  markers: string[];
  features: Feature[];
  availableCommands: WorkflowCommand[];
  ambiguous?: boolean;
}

export interface WorkspaceState {
  id: string;
  folders: string[];
  projects: SpecProject[];
}
