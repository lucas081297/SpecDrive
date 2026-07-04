import * as path from "path";
import { promises as fs } from "fs";
import type { Feature } from "../model/feature";
import type { SpecProject } from "../model/project";
import { deriveFeatureStatus } from "../model/status";
import { getDefaultCommands } from "../commands/commandRegistry";
import type { ExtensionConfig } from "../config/extensionConfig";
import { expectedSpeckitArtifacts } from "../status/expectedArtifacts";
import { calculateNextActions } from "../status/nextActions";

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.stat(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function isSpeckitProject(rootPath: string): Promise<boolean> {
  return (await exists(path.join(rootPath, ".specify"))) || (await exists(path.join(rootPath, "specs")));
}

export async function detectSpeckitProject(rootPath: string, config: ExtensionConfig): Promise<SpecProject | undefined> {
  if (!config.enabledFormats.includes("speckit") || !(await isSpeckitProject(rootPath))) {
    return undefined;
  }

  const specsPath = path.join(rootPath, "specs");
  const features: Feature[] = [];

  if (await exists(specsPath)) {
    const entries = await fs.readdir(specsPath, { withFileTypes: true });
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const featurePath = path.join(specsPath, entry.name);
      const artifacts = await expectedSpeckitArtifacts(featurePath);
      const commands = getDefaultCommands("speckit", config);
      features.push({
        id: entry.name,
        name: entry.name,
        projectRoot: rootPath,
        format: "speckit",
        path: featurePath,
        artifacts,
        status: deriveFeatureStatus(artifacts),
        nextActions: calculateNextActions("speckit", artifacts),
        commands
      });
    }
  }

  return {
    rootPath,
    format: "speckit",
    markers: [".specify", "specs"].filter((marker) => marker === "specs" || marker === ".specify"),
    features,
    availableCommands: getDefaultCommands("speckit", config)
  };
}
