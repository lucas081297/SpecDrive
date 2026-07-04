# Tree View Contract

## Purpose

Define the visible hierarchy and interactions exposed by the extension's primary visual view.

## Tree Hierarchy

```text
Workspace Folder
`-- Spec Project
    `-- Feature
        |-- Status
        |-- Specifications
        |-- Planning
        |-- Tasks
        |-- Checklists
        |-- Contracts
        `-- Commands
```

## Node Types

| Node | Required Data | Primary Action | Context Actions |
|------|---------------|----------------|-----------------|
| Workspace Folder | Folder label and path | Expand | Refresh detection |
| Spec Project | Format and root path | Expand | Refresh project, configure commands |
| Feature | Feature name and status | Expand | Run workflow command, reveal folder |
| Artifact | Kind, path, exists flag | Open file when present | Reveal, refresh status |
| Status | State and message | Show details | Refresh status |
| Command | Label and availability | Execute command | Configure command |

## Behavior Requirements

- Selecting an existing artifact opens it in the editor.
- Missing artifacts may be shown as disabled/status nodes.
- Feature nodes expose status through icon, label, tooltip, or description.
- Tree content refreshes after explicit refresh, command completion, or relevant file changes.
- Ambiguous project format is visible to the user and command execution is blocked until resolved.

## Error States

- No workspace: show an empty state indicating that a folder must be opened.
- No supported project: show an empty state indicating that no SpecKit or OpenSpec project was detected.
- Malformed artifacts: keep the feature visible and show status as unknown or incomplete.
