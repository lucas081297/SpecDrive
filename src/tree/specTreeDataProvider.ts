import * as vscode from "vscode";
import type { WorkspaceState } from "../model/project";
import type { ArtifactKind } from "../model/artifact";
import { deriveSyncActionState } from "../model/sync";
import {
  ArtifactTreeItem,
  CommandTreeItem,
  EmptyTreeItem,
  FeatureTreeItem,
  GroupTreeItem,
  ProjectTreeItem,
  SyncActionTreeItem,
  StatusTreeItem,
  VerifySyncTreeItem,
  type SpecTreeItem
} from "./treeItems";

const groupKinds: Record<string, ArtifactKind[]> = {
  Specifications: ["spec"],
  Planning: ["plan", "research", "data-model", "quickstart"],
  Tasks: ["tasks"],
  Checklists: ["checklist"],
  Contracts: ["contract"]
  ,
  "Kiro Sources": ["kiro-source"],
  "Sync Targets": ["sync-target"]
};

type StateTransformer = (state: WorkspaceState) => WorkspaceState;

export class SpecTreeDataProvider implements vscode.TreeDataProvider<SpecTreeItem> {
  private state: WorkspaceState = { id: "", folders: [], projects: [] };
  private readonly changed = new vscode.EventEmitter<SpecTreeItem | undefined | null | void>();
  readonly onDidChangeTreeData = this.changed.event;

  constructor(private readonly transformState?: StateTransformer) {}

  setState(state: WorkspaceState): void {
    this.state = this.transformState ? this.transformState(state) : state;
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
        return [new EmptyTreeItem("No SpecKit, OpenSpec, or Kiro project detected")];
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
        ...(element.feature.format === "kiro" ? [new GroupTreeItem("Synchronization", element.feature)] : []),
        new GroupTreeItem("Commands", element.feature)
      ];
    }

    if (element instanceof GroupTreeItem) {
      if (element.labelText === "Commands") {
        return element.feature.commands.map((command) => new CommandTreeItem(command, element.feature));
      }
      if (element.labelText === "Synchronization") {
        const action = element.feature.sync?.actionState || deriveSyncActionState(element.feature.sync?.check);
        return [
          ...(action.visibility === "visible" ? [new SyncActionTreeItem(element.feature)] : []),
          new VerifySyncTreeItem(element.feature)
        ];
      }
      const kinds = groupKinds[element.labelText] || [];
      return element.feature.artifacts
        .filter((artifact) => kinds.includes(artifact.kind))
        .map((artifact) => new ArtifactTreeItem(artifact));
    }

    return [];
  }
}
