import type { WorkspaceFolder } from "vscode";
import type { ExtensionConfig } from "../config/extensionConfig";
import type { SpecProject, WorkspaceState } from "../model/project";
import { detectSpeckitProject } from "./speckitDetector";
import { detectOpenSpecProject } from "./openspecDetector";
import { detectKiroProject } from "./kiroDetector";

export async function detectProjects(folders: readonly WorkspaceFolder[] | undefined, config: ExtensionConfig): Promise<WorkspaceState> {
  const workspaceFolders = folders || [];
  const projects: SpecProject[] = [];

  for (const folder of workspaceFolders) {
    const rootPath = folder.uri.fsPath;
    const detected = await Promise.all([
      detectSpeckitProject(rootPath, config),
      detectOpenSpecProject(rootPath, config),
      detectKiroProject(rootPath, config)
    ]);
    const present = detected.filter((project): project is SpecProject => Boolean(project));

    if (present.length > 1) {
      present.forEach((project) => {
        project.ambiguous = true;
        project.format = "unknown";
      });
    }

    projects.push(...present);
  }

  return {
    id: workspaceFolders.map((folder) => folder.uri.toString()).join(";"),
    folders: workspaceFolders.map((folder) => folder.uri.fsPath),
    projects
  };
}
