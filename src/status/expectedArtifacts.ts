import * as path from "path";
import { promises as fs } from "fs";
import type { Artifact, ArtifactKind } from "../model/artifact";
import { readChecklistCompletion } from "./checklistStatus";

const speckitFiles: Array<[ArtifactKind, string]> = [
  ["spec", "spec.md"],
  ["plan", "plan.md"],
  ["tasks", "tasks.md"],
  ["research", "research.md"],
  ["data-model", "data-model.md"],
  ["quickstart", "quickstart.md"]
];

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function fileChanged(filePath: string): Promise<number | undefined> {
  try {
    return (await fs.stat(filePath)).mtimeMs;
  } catch {
    return undefined;
  }
}

export async function buildArtifact(kind: ArtifactKind, label: string, filePath: string): Promise<Artifact> {
  const fileExists = await exists(filePath);
  const artifact: Artifact = {
    id: `${kind}:${filePath}`,
    kind,
    label,
    path: filePath,
    exists: fileExists,
    lastChanged: await fileChanged(filePath)
  };

  if (fileExists && kind === "checklist") {
    artifact.completion = await readChecklistCompletion(filePath);
  }

  return artifact;
}

export async function expectedSpeckitArtifacts(featurePath: string): Promise<Artifact[]> {
  const artifacts = await Promise.all(
    speckitFiles.map(([kind, file]) => buildArtifact(kind, file, path.join(featurePath, file)))
  );

  const checklistDir = path.join(featurePath, "checklists");
  if (await exists(checklistDir)) {
    const entries = await fs.readdir(checklistDir);
    for (const entry of entries.filter((name) => name.endsWith(".md"))) {
      artifacts.push(await buildArtifact("checklist", entry, path.join(checklistDir, entry)));
    }
  }

  const contractsDir = path.join(featurePath, "contracts");
  if (await exists(contractsDir)) {
    const entries = await fs.readdir(contractsDir);
    for (const entry of entries.filter((name) => name.endsWith(".md"))) {
      artifacts.push(await buildArtifact("contract", entry, path.join(contractsDir, entry)));
    }
  }

  return artifacts;
}

export async function openspecArtifacts(changePath: string): Promise<Artifact[]> {
  const artifacts: Artifact[] = [];
  const proposal = path.join(changePath, "proposal.md");
  const tasks = path.join(changePath, "tasks.md");
  artifacts.push(await buildArtifact("spec", "proposal.md", proposal));
  artifacts.push(await buildArtifact("tasks", "tasks.md", tasks));

  const specsDir = path.join(changePath, "specs");
  if (await exists(specsDir)) {
    const domains = await fs.readdir(specsDir);
    for (const domain of domains) {
      const specFile = path.join(specsDir, domain, "spec.md");
      artifacts.push(await buildArtifact("spec", `${domain}/spec.md`, specFile));
    }
  }

  return artifacts;
}
