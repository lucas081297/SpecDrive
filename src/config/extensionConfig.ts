import * as vscode from "vscode";

export interface ExtensionConfig {
  enabledFormats: Array<"speckit" | "openspec" | "kiro">;
  includePatterns: string[];
  excludePatterns: string[];
  speckitCommands: Record<string, string>;
  openspecCommands: Record<string, string>;
  kiroCommands?: Record<string, string>;
  confirmConcurrentRuns: boolean;
  autoRefresh: boolean;
}

export function getExtensionConfig(): ExtensionConfig {
  const config = vscode.workspace.getConfiguration("specdrive");
  const enabledFormats = config.get<string[]>("detection.enabledFormats", ["speckit", "openspec", "kiro"])
    .filter((format): format is "speckit" | "openspec" | "kiro" => format === "speckit" || format === "openspec" || format === "kiro");

  return {
    enabledFormats,
    includePatterns: config.get<string[]>("detection.includePatterns", []),
    excludePatterns: config.get<string[]>("detection.excludePatterns", ["node_modules", "dist", "build", ".git"]),
    speckitCommands: config.get<Record<string, string>>("commands.speckit", {}),
    openspecCommands: config.get<Record<string, string>>("commands.openspec", {}),
    kiroCommands: config.get<Record<string, string>>("commands.kiro", {}),
    confirmConcurrentRuns: config.get<boolean>("commands.confirmConcurrentRuns", true),
    autoRefresh: config.get<boolean>("refresh.autoRefresh", true)
  };
}
