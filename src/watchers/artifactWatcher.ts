import * as vscode from "vscode";

export class ArtifactWatcher implements vscode.Disposable {
  private readonly watchers: vscode.FileSystemWatcher[] = [];

  constructor(
    private readonly onChange: () => Promise<void> | void,
    private readonly onInvalidate?: () => void
  ) {}

  start(): void {
    this.dispose();
    const patterns = [
      "**/specs/**/*.md",
      "**/openspec/**/*.md",
      "**/.kiro/**/*.md",
      "**/kiro/**/*.md",
      "**/opencode/**/*.md",
      "**/.specify/feature.json"
    ];
    for (const pattern of patterns) {
      const watcher = vscode.workspace.createFileSystemWatcher(pattern);
      watcher.onDidCreate(() => this.changed());
      watcher.onDidChange(() => this.changed());
      watcher.onDidDelete(() => this.changed());
      this.watchers.push(watcher);
    }
  }

  private changed(): void {
    this.onInvalidate?.();
    void this.onChange();
  }

  dispose(): void {
    while (this.watchers.length > 0) {
      this.watchers.pop()?.dispose();
    }
  }
}
