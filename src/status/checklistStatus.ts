import { promises as fs } from "fs";
import type { ArtifactCompletion } from "../model/artifact";

const checklistItemPattern = /^- \[( |x|X)\]/gm;

export function parseChecklistCompletion(markdown: string): ArtifactCompletion {
  let total = 0;
  let completed = 0;
  let incomplete = 0;
  let match: RegExpExecArray | null;

  while ((match = checklistItemPattern.exec(markdown)) !== null) {
    total += 1;
    if (match[1].toLowerCase() === "x") {
      completed += 1;
    } else {
      incomplete += 1;
    }
  }

  return { total, completed, incomplete };
}

export async function readChecklistCompletion(path: string): Promise<ArtifactCompletion> {
  const markdown = await fs.readFile(path, "utf8");
  return parseChecklistCompletion(markdown);
}
