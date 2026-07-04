import * as vscode from "vscode";

export class ArtifactWatcher implements vscode.Disposable {
  private readonly watchers: vscode.FileSystemWatcher[] = [];

  constructor(private readonly onChange: () => Promise<void> | void) {}

  start(): void {
    this.dispose();
    const patterns = [
      "**/specs/**/*.md",
      "**/openspec/**/*.md",
      "**/.specify/feature.json"
    ];
    for (const pattern of patterns) {
      const watcher = vscode.workspace.createFileSystemWatcher(pattern);
      watcher.onDidCreate(() => this.onChange());
      watcher.onDidChange(() => this.onChange());
      watcher.onDidDelete(() => this.onChange());
      this.watchers.push(watcher);
    }
  }

  dispose(): void {
    while (this.watchers.length > 0) {
      this.watchers.pop()?.dispose();
    }
  }
}
