import * as vscode from "vscode";

export interface ExtensionConfig {
  enabledFormats: Array<"speckit" | "openspec">;
  includePatterns: string[];
  excludePatterns: string[];
  speckitCommands: Record<string, string>;
  openspecCommands: Record<string, string>;
  confirmConcurrentRuns: boolean;
  autoRefresh: boolean;
}

export function getExtensionConfig(): ExtensionConfig {
  const config = vscode.workspace.getConfiguration("specdrive");
  const enabledFormats = config.get<string[]>("detection.enabledFormats", ["speckit", "openspec"])
    .filter((format): format is "speckit" | "openspec" => format === "speckit" || format === "openspec");

  return {
    enabledFormats,
    includePatterns: config.get<string[]>("detection.includePatterns", []),
    excludePatterns: config.get<string[]>("detection.excludePatterns", ["node_modules", "dist", "build", ".git"]),
    speckitCommands: config.get<Record<string, string>>("commands.speckit", {}),
    openspecCommands: config.get<Record<string, string>>("commands.openspec", {}),
    confirmConcurrentRuns: config.get<boolean>("commands.confirmConcurrentRuns", true),
    autoRefresh: config.get<boolean>("refresh.autoRefresh", true)
  };
}
