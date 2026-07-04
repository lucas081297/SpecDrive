import * as vscode from "vscode";
import { getExtensionConfig } from "./config/extensionConfig";
import { detectProjects } from "./detection/projectDetector";
import { WorkflowOutput } from "./output/workflowOutput";
import { openArtifactCommand } from "./commands/openArtifactCommand";
import { RefreshCommand } from "./commands/refreshCommand";
import { WorkflowCommandRunner } from "./commands/workflowCommandRunner";
import { SpecTreeDataProvider } from "./tree/specTreeDataProvider";
import { ArtifactWatcher } from "./watchers/artifactWatcher";
import { CommandTreeItem } from "./tree/treeItems";

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  const output = new WorkflowOutput();
  const provider = new SpecTreeDataProvider();
  let config = getExtensionConfig();

  async function refresh(): Promise<void> {
    config = getExtensionConfig();
    const state = await detectProjects(vscode.workspace.workspaceFolders, config);
    provider.setState(state);
  }

  const runner = new WorkflowCommandRunner(output, config, refresh);
  const watcher = new ArtifactWatcher(refresh);
  const refreshCommand = new RefreshCommand(refresh);

  context.subscriptions.push(
    output,
    watcher,
    vscode.window.registerTreeDataProvider("specdrive.views.specExplorer", provider),
    vscode.commands.registerCommand("specdrive.refresh", () => refreshCommand.run()),
    vscode.commands.registerCommand("specdrive.openArtifact", openArtifactCommand),
    vscode.commands.registerCommand("specdrive.configureCommands", async () => {
      await vscode.commands.executeCommand("workbench.action.openSettings", "specdrive.commands");
    }),
    vscode.commands.registerCommand("specdrive.runWorkflowCommand", async (item?: CommandTreeItem) => {
      if (!item) {
        await vscode.window.showWarningMessage("Select a SpecDrive command from the tree.");
        return;
      }

      await runner.run(item.workflowCommand, {
        workspacePath: item.feature.projectRoot,
        projectRoot: item.feature.projectRoot,
        feature: item.feature
      });
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("specdrive")) {
        void refresh();
      }
    })
  );

  await refresh();
  if (config.autoRefresh) {
    watcher.start();
  }
}

export function deactivate(): void {
  // Disposables are registered on the extension context.
}
