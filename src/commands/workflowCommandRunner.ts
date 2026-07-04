import * as vscode from "vscode";
import { exec } from "child_process";
import type { Feature } from "../model/feature";
import type { WorkflowCommand } from "../model/workflowCommand";
import type { ExtensionConfig } from "../config/extensionConfig";
import { WorkflowOutput } from "../output/workflowOutput";
import { isCommandAvailable, resolveCommandLine, type CommandContext } from "./commandRegistry";

export class WorkflowCommandRunner {
  private readonly runningByFeature = new Set<string>();

  constructor(
    private readonly output: WorkflowOutput,
    private readonly config: ExtensionConfig,
    private readonly onComplete: () => Promise<void> | void
  ) {}

  isRunning(feature: Feature): boolean {
    return this.runningByFeature.has(feature.id);
  }

  async run(command: WorkflowCommand, context: CommandContext): Promise<boolean> {
    if (!isCommandAvailable(command)) {
      this.output.report(command.label, "unavailable", "Command template is empty");
      this.output.show();
      return false;
    }

    if (command.requiresFeature && !context.feature) {
      this.output.report(command.label, "unavailable", "A feature context is required");
      this.output.show();
      return false;
    }

    const featureKey = context.feature?.id;
    if (featureKey && this.runningByFeature.has(featureKey) && this.config.confirmConcurrentRuns) {
      const answer = await vscode.window.showWarningMessage(
        `A SpecDrive command is already running for ${context.feature?.name}. Start another one?`,
        "Start",
        "Cancel"
      );
      if (answer !== "Start") {
        this.output.report(command.label, "canceled", "Concurrent run canceled by user");
        return false;
      }
    }

    if (featureKey) this.runningByFeature.add(featureKey);
    const commandLine = resolveCommandLine(command, context);
    this.output.report(command.label, "running", commandLine);
    this.output.show();

    const succeeded = await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: `SpecDrive: ${command.label}`,
        cancellable: false
      },
      () => this.execute(commandLine, command.workingDirectory || context.projectRoot, command.label)
    );

    if (featureKey) this.runningByFeature.delete(featureKey);
    await this.onComplete();
    return succeeded;
  }

  private execute(commandLine: string, cwd: string, label: string): Promise<boolean> {
    return new Promise((resolve) => {
      exec(commandLine, { cwd, windowsHide: true }, (error, stdout, stderr) => {
        if (stdout.trim()) {
          this.output.append(stdout.trim());
        }
        if (stderr.trim()) {
          this.output.append(stderr.trim());
        }
        if (error) {
          this.output.report(label, "failed", error.message);
          resolve(false);
          return;
        }
        this.output.report(label, "succeeded");
        resolve(true);
      });
    });
  }
}
