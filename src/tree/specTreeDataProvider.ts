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
  ProjectSectionTreeItem,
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
      const kiroProjects = this.state.projects.filter((project) => project.format === "kiro");
      const otherProjects = this.state.projects.filter((project) => project.format !== "kiro");
      return [
        ...(kiroProjects.length ? [new ProjectSectionTreeItem("Kiro", kiroProjects, "sparkle")] : []),
        ...(otherProjects.length ? [new ProjectSectionTreeItem("SpecKit / OpenSpec", otherProjects, "repo")] : [])
      ];
    }

    if (element instanceof ProjectSectionTreeItem) {
      return element.projects.map((project) => new ProjectTreeItem(project));
    }

    if (element instanceof ProjectTreeItem) {
      const features = element.project.features.map((feature) => new FeatureTreeItem(feature));
      if (element.project.format !== "kiro") {
        return features;
      }

      return [
        ...features,
        ...element.project.features.flatMap((feature) => {
          const action = feature.sync?.actionState || deriveSyncActionState(feature.sync?.check);
          return [
            ...(action.visibility === "visible" ? [new SyncActionTreeItem(feature)] : []),
            new VerifySyncTreeItem(feature)
          ];
        })
      ];
    }

    if (element instanceof FeatureTreeItem) {
      if (element.feature.format === "kiro") {
        return element.feature.artifacts
          .filter((artifact) => artifact.exists && artifact.path.toLowerCase().endsWith(".md"))
          .map((artifact) => new ArtifactTreeItem(artifact));
      }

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
