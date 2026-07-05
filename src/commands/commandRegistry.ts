import type { Feature } from "../model/feature";
import type { Artifact } from "../model/artifact";
import type { ProjectFormat } from "../model/project";
import type { WorkflowCommand } from "../model/workflowCommand";
import type { ExtensionConfig } from "../config/extensionConfig";

const defaultSpeckit: WorkflowCommand[] = [
  { id: "speckit.specify", label: "Specify Feature", format: "speckit", scope: "project", commandLine: "speckit specify", requiresFeature: false },
  { id: "speckit.clarify", label: "Clarify Specification", format: "speckit", scope: "feature", commandLine: "speckit clarify", requiresFeature: true },
  { id: "speckit.plan", label: "Generate Plan", format: "speckit", scope: "feature", commandLine: "speckit plan", requiresFeature: true },
  { id: "speckit.tasks", label: "Generate Tasks", format: "speckit", scope: "feature", commandLine: "speckit tasks", requiresFeature: true },
  { id: "speckit.analyze", label: "Analyze Artifacts", format: "speckit", scope: "feature", commandLine: "speckit analyze", requiresFeature: true },
  { id: "speckit.implement", label: "Implement Tasks", format: "speckit", scope: "feature", commandLine: "speckit implement", requiresFeature: true }
];

const defaultOpenSpec: WorkflowCommand[] = [
  { id: "openspec.validate", label: "Validate OpenSpec", format: "openspec", scope: "project", commandLine: "openspec validate", requiresFeature: false },
  { id: "openspec.check", label: "Check Change", format: "openspec", scope: "feature", commandLine: "openspec check", requiresFeature: true }
];

const defaultKiro: WorkflowCommand[] = [
  { id: "kiro.verifySync", label: "Verificar sincronizacao", format: "kiro", scope: "feature", commandLine: "specdrive.internal.verifySync", requiresFeature: true },
  { id: "kiro.syncArtifacts", label: "Sincronizar", format: "kiro", scope: "feature", commandLine: "specdrive.internal.syncArtifacts", requiresFeature: true }
];

export function getDefaultCommands(format: ProjectFormat, config?: ExtensionConfig): WorkflowCommand[] {
  const commands = format === "speckit" ? defaultSpeckit : format === "openspec" ? defaultOpenSpec : format === "kiro" ? defaultKiro : [];
  const overrides = format === "speckit" ? config?.speckitCommands : format === "openspec" ? config?.openspecCommands : config?.kiroCommands;

  return commands.map((command) => ({
    ...command,
    commandLine: overrides?.[command.id] || command.commandLine
  }));
}

export interface CommandContext {
  workspacePath: string;
  projectRoot: string;
  feature?: Feature;
  artifact?: Artifact;
}

export function resolveCommandLine(command: WorkflowCommand, context: CommandContext): string {
  let resolved = command.commandLine;
  const replacements: Record<string, string> = {
    workspace: context.workspacePath,
    project: context.projectRoot,
    feature: context.feature?.path || "",
    featureId: context.feature?.id || "",
    artifact: context.artifact?.path || ""
  };

  for (const [key, value] of Object.entries(replacements)) {
    resolved = resolved.replaceAll(`{${key}}`, quote(value));
  }

  return resolved;
}

export function isCommandAvailable(command: WorkflowCommand): boolean {
  return command.commandLine.trim().length > 0;
}

function quote(value: string): string {
  if (!value) return "";
  return /\s/.test(value) ? `"${value.replaceAll('"', '\\"')}"` : value;
}
