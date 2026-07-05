import * as path from "path";
import { promises as fs } from "fs";
import type { Feature } from "../model/feature";
import type { SpecProject } from "../model/project";
import { deriveFeatureStatus } from "../model/status";
import { getDefaultCommands } from "../commands/commandRegistry";
import type { ExtensionConfig } from "../config/extensionConfig";
import { mapKiroTargets } from "../sync/artifactMapper";

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.stat(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function isKiroProject(rootPath: string): Promise<boolean> {
  return (await exists(path.join(rootPath, ".kiro"))) || (await exists(path.join(rootPath, "kiro")));
}

export async function detectKiroProject(rootPath: string, config: ExtensionConfig): Promise<SpecProject | undefined> {
  if (!config.enabledFormats.includes("kiro") || !(await isKiroProject(rootPath))) {
    return undefined;
  }

  const nestedSpecsPath = path.join(rootPath, ".kiro", "specs");
  const rootSpecsPath = path.join(rootPath, "kiro", "specs");
  const specsPath = (await exists(nestedSpecsPath)) ? nestedSpecsPath : rootSpecsPath;
  const features: Feature[] = [];

  if (await exists(specsPath)) {
    const entries = await fs.readdir(specsPath, { withFileTypes: true });
    for (const entry of entries.filter((item) => item.isDirectory())) {
      const featurePath = path.join(specsPath, entry.name);
      const artifacts = await kiroArtifacts(featurePath);
      const commands = getDefaultCommands("kiro", config);
      const targetMappings = await mapKiroTargets(rootPath, featurePath);
      features.push({
        id: entry.name,
        name: entry.name,
        projectRoot: rootPath,
        format: "kiro",
        path: featurePath,
        artifacts,
        status: deriveFeatureStatus(artifacts),
        nextActions: ["Verificar sincronizacao"],
        commands,
        sync: {
          sourceRoot: featurePath,
          targetMappings
        }
      });
    }
  }

  return {
    rootPath,
    format: "kiro",
    markers: [await exists(path.join(rootPath, ".kiro")) ? ".kiro" : "kiro"],
    features,
    availableCommands: getDefaultCommands("kiro", config)
  };
}

async function kiroArtifacts(featurePath: string) {
  const known = [
    { name: "spec.md", kind: "spec" as const, label: "Kiro Spec" },
    { name: "requirements.md", kind: "kiro-source" as const, label: "Kiro Requirements" },
    { name: "design.md", kind: "kiro-source" as const, label: "Kiro Design" },
    { name: "tasks.md", kind: "tasks" as const, label: "Kiro Tasks" }
  ];

  return Promise.all(known.map(async (item) => {
    const artifactPath = path.join(featurePath, item.name);
    let lastChanged: number | undefined;
    let artifactExists = false;
    try {
      const stat = await fs.stat(artifactPath);
      artifactExists = true;
      lastChanged = stat.mtimeMs;
    } catch {
      artifactExists = false;
    }
    return {
      id: item.name,
      kind: item.kind,
      label: item.label,
      path: artifactPath,
      exists: artifactExists,
      origin: "kiro" as const,
      lastChanged
    };
  }));
}
