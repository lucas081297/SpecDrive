import * as vscode from "vscode";
import type { WorkspaceState } from "../model/project";
import type { ArtifactKind } from "../model/artifact";
import {
  ArtifactTreeItem,
  CommandTreeItem,
  EmptyTreeItem,
  FeatureTreeItem,
  GroupTreeItem,
  ProjectTreeItem,
  StatusTreeItem,
  type SpecTreeItem
} from "./treeItems";

const groupKinds: Record<string, ArtifactKind[]> = {
  Specifications: ["spec"],
  Planning: ["plan", "research", "data-model", "quickstart"],
  Tasks: ["tasks"],
  Checklists: ["checklist"],
  Contracts: ["contract"]
};

export class SpecTreeDataProvider implements vscode.TreeDataProvider<SpecTreeItem> {
  private state: WorkspaceState = { id: "", folders: [], projects: [] };
  private readonly changed = new vscode.EventEmitter<SpecTreeItem | undefined | null | void>();
  readonly onDidChangeTreeData = this.changed.event;

  setState(state: WorkspaceState): void {
    this.state = state;
    this.changed.fire();
  }

  refresh(): void {
    this.changed.fire();
  }

  getTreeItem(element: SpecTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: SpecTreeItem): SpecTreeItem[] {
    if (!element) {
      if (this.state.folders.length === 0) {
        return [new EmptyTreeItem("Open a folder to inspect specifications")];
      }
      if (this.state.projects.length === 0) {
        return [new EmptyTreeItem("No SpecKit or OpenSpec project detected")];
      }
      return this.state.projects.map((project) => new ProjectTreeItem(project));
    }

    if (element instanceof ProjectTreeItem) {
      return element.project.features.map((feature) => new FeatureTreeItem(feature));
    }

    if (element instanceof FeatureTreeItem) {
      return [
        new StatusTreeItem(element.feature),
        ...Object.keys(groupKinds).map((group) => new GroupTreeItem(group, element.feature)),
        new GroupTreeItem("Commands", element.feature)
      ];
    }

    if (element instanceof GroupTreeItem) {
      if (element.labelText === "Commands") {
        return element.feature.commands.map((command) => new CommandTreeItem(command, element.feature));
      }
      const kinds = groupKinds[element.labelText] || [];
      return element.feature.artifacts
        .filter((artifact) => kinds.includes(artifact.kind))
        .map((artifact) => new ArtifactTreeItem(artifact));
    }

    return [];
  }
}
