import * as vscode from "vscode";
import type { ArtifactTreeItem } from "../tree/treeItems";

export async function openArtifactCommand(item?: ArtifactTreeItem): Promise<void> {
  const artifact = item?.artifact;
  if (!artifact || !artifact.exists) {
    await vscode.window.showWarningMessage("SpecDrive cannot open a missing artifact.");
    return;
  }

  const document = await vscode.workspace.openTextDocument(vscode.Uri.file(artifact.path));
  await vscode.window.showTextDocument(document);
}
