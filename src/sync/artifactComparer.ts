import { promises as fs } from "fs";

export interface SpecComparison {
  sourcePath: string;
  targetPath: string;
  equal: boolean;
  missing: boolean;
  error?: string;
}

function normalize(content: string): string {
  return content.replace(/\r\n/g, "\n").trim();
}

export async function compareSpecFiles(sourcePath: string, targetPath: string): Promise<SpecComparison> {
  try {
    const source = normalize(await fs.readFile(sourcePath, "utf8"));
    const target = normalize(await fs.readFile(targetPath, "utf8"));
    return {
      sourcePath,
      targetPath,
      equal: source === target,
      missing: false
    };
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? String((error as { code: unknown }).code) : "";
    return {
      sourcePath,
      targetPath,
      equal: false,
      missing: code === "ENOENT",
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
