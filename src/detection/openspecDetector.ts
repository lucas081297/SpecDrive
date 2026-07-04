import * as path from "path";
import { promises as fs } from "fs";
import type { Feature } from "../model/feature";
import type { SpecProject } from "../model/project";
import { deriveFeatureStatus } from "../model/status";
import { getDefaultCommands } from "../commands/commandRegistry";
import type { ExtensionConfig } from "../config/extensionConfig";
import { openspecArtifacts } from "../status/expectedArtifacts";
import { calculateNextActions } from "../status/nextActions";

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.stat(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function isOpenSpecProject(rootPath: string): Promise<boolean> {
  return (await exists(path.join(rootPath, "openspec"))) || (await exists(path.join(rootPath, "openapi.yaml")));
}

export async function detectOpenSpecProject(rootPath: string, config: ExtensionConfig): Promise<SpecProject | undefined> {
  if (!config.enabledFormats.includes("openspec") || !(await isOpenSpecProject(rootPath))) {
    return undefined;
  }

  const nestedChangesPath = path.join(rootPath, "openspec", "changes");
  const rootChangesPath = path.join(rootPath, "changes");
  const changesPath = (await exists(nestedChangesPath)) ? nestedChangesPath : rootChangesPath;
  const features: Feature[] = [];

  if (await exists(changesPath)) {
    const entries = await fs.readdir(changesPath, { withFileTypes: true });
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const featurePath = path.join(changesPath, entry.name);
      const artifacts = await openspecArtifacts(featurePath);
      const commands = getDefaultCommands("openspec", config);
      features.push({
        id: entry.name,
        name: entry.name,
        projectRoot: rootPath,
        format: "openspec",
        path: featurePath,
        artifacts,
        status: deriveFeatureStatus(artifacts),
        nextActions: calculateNextActions("openspec", artifacts),
        commands
      });
    }
  }

  return {
    rootPath,
    format: "openspec",
    markers: ["openspec"],
    features,
    availableCommands: getDefaultCommands("openspec", config)
  };
}
