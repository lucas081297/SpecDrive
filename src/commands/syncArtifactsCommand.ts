import * as vscode from "vscode";
import { KiroSyncService } from "../sync/kiroSyncService";
import type { FeatureTreeItem, SyncActionTreeItem } from "../tree/treeItems";
import type { WorkflowOutput } from "../output/workflowOutput";

export class SyncArtifactsCommand {
  constructor(
    private readonly syncService: KiroSyncService,
    private readonly output: WorkflowOutput,
    private readonly refresh: () => Promise<void> | void
  ) {}

  async run(item?: FeatureTreeItem | SyncActionTreeItem): Promise<void> {
    const feature = "feature" in (item || {}) ? item?.feature : undefined;
    if (!feature || feature.format !== "kiro") {
      await vscode.window.showWarningMessage("Select a Kiro artifact set to synchronize.");
      return;
    }

    try {
      await this.refresh();
      const operation = await this.syncService.synchronize(feature);
      this.output.append(`Synchronized ${feature.name}: ${operation.copiedArtifacts.length} artifact(s) copied`);
      for (const artifact of operation.copiedArtifacts) {
        this.output.append(`- ${artifact.sourcePath} -> ${artifact.targetPath}`);
      }
    } catch (error) {
      this.output.append(`Synchronization failed for ${feature.name}: ${error instanceof Error ? error.message : String(error)}`);
      await vscode.window.showErrorMessage("Kiro artifact synchronization failed.");
    } finally {
      await this.refresh();
    }
  }
}
