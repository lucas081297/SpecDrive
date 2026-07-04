import * as vscode from "vscode";
import type { WorkflowRunState } from "../model/workflowCommand";

export class WorkflowOutput {
  private readonly channel: vscode.OutputChannel;

  constructor(channel = vscode.window.createOutputChannel("SpecDrive")) {
    this.channel = channel;
  }

  append(message: string): void {
    this.channel.appendLine(message);
  }

  show(): void {
    this.channel.show(true);
  }

  report(commandLabel: string, state: WorkflowRunState, detail?: string): void {
    const suffix = detail ? ` - ${detail}` : "";
    this.append(`[${state}] ${commandLabel}${suffix}`);
  }

  dispose(): void {
    this.channel.dispose();
  }
}
