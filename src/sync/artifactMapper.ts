import * as path from "path";
import { promises as fs } from "fs";
import type { SyncTargetMapping } from "../model/sync";

const artifactNames = ["requirements.md", "design.md", "tasks.md"];

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.stat(filePath);
    return true;
  } catch {
    return false;
  }
}

export function targetSlug(sourceRoot: string): string {
  return path.basename(sourceRoot).trim().replace(/\s+/g, "-").toLowerCase();
}

export async function mapKiroTargets(workspaceRoot: string, sourceRoot: string): Promise<SyncTargetMapping[]> {
  const slug = targetSlug(sourceRoot);
  const sourceSpec = await exists(path.join(sourceRoot, "requirements.md"))
    ? path.join(sourceRoot, "requirements.md")
    : path.join(sourceRoot, "spec.md");
  const sourceArtifacts = [];

  for (const name of artifactNames) {
    const sourcePath = path.join(sourceRoot, name);
    if (await exists(sourcePath)) {
      sourceArtifacts.push({ name, sourcePath });
    }
  }

  return [
    {
      targetConvention: "speckit",
      sourceRoot,
      targetRoot: path.join(workspaceRoot, "specs", slug),
      sourceSpec,
      targetSpec: path.join(workspaceRoot, "specs", slug, "spec.md"),
      artifactMappings: sourceArtifacts.map((artifact) => ({
        sourcePath: artifact.sourcePath,
        targetPath: path.join(workspaceRoot, "specs", slug, targetArtifactName(artifact.name))
      }))
    },
    {
      targetConvention: "opencode",
      sourceRoot,
      targetRoot: path.join(workspaceRoot, "opencode", "features", slug),
      sourceSpec,
      targetSpec: path.join(workspaceRoot, "opencode", "features", slug, "spec.md"),
      artifactMappings: sourceArtifacts.map((artifact) => ({
        sourcePath: artifact.sourcePath,
        targetPath: path.join(workspaceRoot, "opencode", "features", slug, targetArtifactName(artifact.name))
      }))
    }
  ];
}

function targetArtifactName(sourceName: string): string {
  return sourceName === "requirements.md" ? "spec.md" : sourceName;
}

export function findTargetConflicts(mappings: SyncTargetMapping[]): string[] {
  const seen = new Map<string, string>();
  const conflicts: string[] = [];

  for (const mapping of mappings) {
    const existing = seen.get(mapping.targetRoot);
    if (existing && existing !== mapping.sourceRoot) {
      conflicts.push(`${mapping.targetRoot} is mapped by multiple Kiro artifact sets`);
    }
    seen.set(mapping.targetRoot, mapping.sourceRoot);
  }

  return conflicts;
}
