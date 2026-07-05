import * as vscode from "vscode";
import type { SyncCheckState } from "../model/sync";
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
      await vscode.window.showInformationMessage(verificationMessage(item.feature.name, check.state));
    } catch (error) {
      this.output.append(`Verification failed for ${item.feature.name}: ${error instanceof Error ? error.message : String(error)}`);
      await vscode.window.showErrorMessage("Kiro synchronization verification failed.");
    } finally {
      await this.refresh();
    }
  }
}

function verificationMessage(featureName: string, state: SyncCheckState): string {
  switch (state) {
    case "synchronized":
      return `${featureName} sincronizado`;
    case "out-of-sync":
    case "missing-target":
      return `${featureName} precisa sincronizar`;
    case "conflict":
      return `${featureName} tem conflito de sincronizacao`;
    case "failed":
      return `Nao foi possivel verificar ${featureName}`;
    default:
      return `Verificacao de ${featureName} concluida`;
  }
}
