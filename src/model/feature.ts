import type { Artifact } from "./artifact";
import type { ArtifactStatus } from "./status";
import type { WorkflowCommand } from "./workflowCommand";

export interface Feature {
  id: string;
  name: string;
  projectRoot: string;
  format: "speckit" | "openspec" | "unknown";
  path: string;
  artifacts: Artifact[];
  status: ArtifactStatus;
  nextActions: string[];
  commands: WorkflowCommand[];
}
