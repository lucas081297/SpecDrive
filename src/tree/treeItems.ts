import * as path from "path";
import * as vscode from "vscode";
import type { Artifact } from "../model/artifact";
import type { Feature } from "../model/feature";
import type { SpecProject } from "../model/project";
import { deriveSyncActionState, type SyncActionState } from "../model/sync";
import type { WorkflowCommand } from "../model/workflowCommand";

export type SpecTreeItem =
  | EmptyTreeItem
  | ProjectSectionTreeItem
  | ProjectTreeItem
  | FeatureTreeItem
  | GroupTreeItem
  | ArtifactTreeItem
  | StatusTreeItem
  | CommandTreeItem
  | SyncActionTreeItem
  | VerifySyncTreeItem;

export class EmptyTreeItem extends vscode.TreeItem {
  constructor(message: string) {
    super(message, vscode.TreeItemCollapsibleState.None);
    this.contextValue = "specdrive.empty";
    this.iconPath = new vscode.ThemeIcon("info");
  }
}

export class ProjectSectionTreeItem extends vscode.TreeItem {
  constructor(
    public readonly labelText: string,
    public readonly projects: SpecProject[],
    icon: string
  ) {
    super(labelText, vscode.TreeItemCollapsibleState.Expanded);
    this.description = `${projects.length}`;
    this.contextValue = "specdrive.projectSection";
    this.iconPath = new vscode.ThemeIcon(icon);
  }
}

export class ProjectTreeItem extends vscode.TreeItem {
  constructor(public readonly project: SpecProject) {
    super(`${path.basename(project.rootPath)} (${project.format})`, vscode.TreeItemCollapsibleState.Expanded);
    this.description = project.ambiguous ? "ambiguous format" : project.rootPath;
    this.tooltip = project.markers.join(", ");
    this.contextValue = "specdrive.project";
    this.iconPath = new vscode.ThemeIcon(project.ambiguous ? "warning" : "repo");
  }
}

export class FeatureTreeItem extends vscode.TreeItem {
  constructor(public readonly feature: Feature) {
    super(feature.name, vscode.TreeItemCollapsibleState.Expanded);
    this.description = feature.status.state;
    this.tooltip = feature.status.message;
    this.contextValue = "specdrive.feature";
    this.iconPath = new vscode.ThemeIcon(iconForStatus(feature.status.state));
  }
}

export class SyncActionTreeItem extends vscode.TreeItem {
  public readonly state: SyncActionState;

  constructor(public readonly feature: Feature) {
    const state = feature.sync?.actionState || deriveSyncActionState(feature.sync?.check);
    super(state.label, vscode.TreeItemCollapsibleState.None);
    this.state = state;
    this.contextValue = state.enabled ? "specdrive.kiro.sync" : "specdrive.kiro.sync.disabled";
    this.description = feature.name;
    this.tooltip = state.message || `${state.label}: ${feature.name}`;
    this.iconPath = syncIconForState(state);
    if (state.enabled) {
      this.command = {
        command: "specdrive.syncArtifacts",
        title: "Sincronizar",
        arguments: [this]
      };
    }
  }
}

export class VerifySyncTreeItem extends vscode.TreeItem {
  constructor(public readonly feature: Feature) {
    super("Verificar sincronizacao", vscode.TreeItemCollapsibleState.None);
    this.contextValue = "specdrive.kiro.verify";
    this.description = feature.name;
    this.tooltip = `Verificar sincronizacao dos artefatos Kiro: ${feature.name}`;
    this.iconPath = new vscode.ThemeIcon("refresh", new vscode.ThemeColor("charts.blue"));
    this.command = {
      command: "specdrive.verifySync",
      title: "Verificar sincronizacao",
      arguments: [new FeatureTreeItem(feature)]
    };
  }
}

export class GroupTreeItem extends vscode.TreeItem {
  constructor(public readonly labelText: string, public readonly feature: Feature) {
    super(labelText, vscode.TreeItemCollapsibleState.Expanded);
    this.contextValue = "specdrive.group";
    this.iconPath = new vscode.ThemeIcon("folder");
  }
}

export class ArtifactTreeItem extends vscode.TreeItem {
  constructor(public readonly artifact: Artifact) {
    super(artifact.label, vscode.TreeItemCollapsibleState.None);
    this.description = artifact.exists ? artifact.kind : "missing";
    this.tooltip = artifact.path;
    this.contextValue = "specdrive.artifact";
    this.iconPath = new vscode.ThemeIcon(artifact.exists ? "file" : "warning");
    if (artifact.exists) {
      this.command = {
        command: "specdrive.openArtifact",
        title: "Open Artifact",
        arguments: [this]
      };
    }
  }
}

export class StatusTreeItem extends vscode.TreeItem {
  constructor(public readonly feature: Feature) {
    super(feature.status.message, vscode.TreeItemCollapsibleState.None);
    this.contextValue = "specdrive.status";
    this.description = feature.nextActions.join(", ");
    this.iconPath = new vscode.ThemeIcon(iconForStatus(feature.status.state));
  }
}

export class CommandTreeItem extends vscode.TreeItem {
  constructor(public readonly workflowCommand: WorkflowCommand, public readonly feature: Feature) {
    super(workflowCommand.label, vscode.TreeItemCollapsibleState.None);
    this.contextValue = "specdrive.command";
    this.description = workflowCommand.scope;
    this.iconPath = new vscode.ThemeIcon("terminal");
    this.command = {
      command: "specdrive.runWorkflowCommand",
      title: "Run Workflow Command",
      arguments: [this]
    };
  }
}

function syncIconForState(state: SyncActionState): vscode.ThemeIcon {
  if (state.showRotatingArrow) {
    return new vscode.ThemeIcon("sync~spin", new vscode.ThemeColor("charts.blue"));
  }
  if (state.label === "Sincronizado") {
    return new vscode.ThemeIcon("pass-filled", new vscode.ThemeColor("charts.green"));
  }
  if (state.enabled) {
    return new vscode.ThemeIcon("sync", new vscode.ThemeColor("charts.orange"));
  }
  return new vscode.ThemeIcon("circle-slash", new vscode.ThemeColor("disabledForeground"));
}

function iconForStatus(state: string): string {
  switch (state) {
    case "ready":
      return "pass";
    case "missing":
    case "incomplete":
      return "warning";
    case "changed":
      return "sync";
    default:
      return "question";
  }
}
