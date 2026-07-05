import type { Artifact } from "./artifact";
import type { ArtifactStatus } from "./status";
import type { ProjectFormat } from "./project";
import type { SyncActionState, SyncTargetMapping, SynchronizationCheck, SynchronizationOperation } from "./sync";
import type { WorkflowCommand } from "./workflowCommand";

export interface Feature {
  id: string;
  name: string;
  projectRoot: string;
  format: ProjectFormat;
  path: string;
  artifacts: Artifact[];
  status: ArtifactStatus;
  nextActions: string[];
  commands: WorkflowCommand[];
  sync?: {
    sourceRoot: string;
    targetMappings: SyncTargetMapping[];
    check?: SynchronizationCheck;
    actionState?: SyncActionState;
    operation?: SynchronizationOperation;
  };
}
