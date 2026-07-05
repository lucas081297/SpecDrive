import * as vscode from "vscode";
import { KiroSyncService } from "../sync/kiroSyncService";
import type { FeatureTreeItem } from "../tree/treeItems";
import type { WorkflowOutput } from "../output/workflowOutput";

export class VerifySyncCommand {
  constructor(
    private readonly syncService: KiroSyncService,
    private readonly output: WorkflowOutput,
    private readonly refresh: () => Promise<void> | void
  ) {}

  async run(item?: FeatureTreeItem): Promise<void> {
    if (!item || item.feature.format !== "kiro") {
      await vscode.window.showWarningMessage("Select a Kiro artifact set to verify synchronization.");
      return;
    }

    try {
      const check = await this.syncService.verify(item.feature);
      this.output.append(`Verified ${item.feature.name}: ${check.state}`);
      for (const detail of [...check.differences, ...check.failures]) {
        this.output.append(`- ${detail}`);
      }
    } catch (error) {
      this.output.append(`Verification failed for ${item.feature.name}: ${error instanceof Error ? error.message : String(error)}`);
      await vscode.window.showErrorMessage("Kiro synchronization verification failed.");
    } finally {
      await this.refresh();
    }
  }
}
