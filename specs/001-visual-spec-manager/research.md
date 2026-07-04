# Research: Visual Spec Manager

## Decision: Build as a native VS Code extension

**Rationale**: The feature is explicitly centered on VS Code workflows. Native extension points provide the expected UX for activity bar views, tree navigation, commands, configuration, file watching, output channels, and terminal execution without requiring an external service.

**Alternatives considered**: A standalone desktop app would duplicate editor navigation and command context. A CLI-only helper would not satisfy the visual management requirement.

## Decision: Use a Tree View as the primary visual surface

**Rationale**: A feature/artifact hierarchy maps naturally to project root, feature, artifact group, artifact, and action nodes. It supports quick opening of files and contextual commands while staying consistent with VS Code conventions.

**Alternatives considered**: A custom webview dashboard could be more visually rich but would add more state synchronization, accessibility, and navigation complexity for v1. A status bar-only interface would be too limited for multi-feature browsing.

## Decision: Do not use frontend frameworks

**Rationale**: The extension should rely on VS Code's native extension development capabilities: TreeDataProvider, commands, menus, configuration, output channels, terminals, file watchers, and editor opening APIs. This keeps the extension lightweight, predictable, and aligned with VS Code UX conventions.

**Alternatives considered**: Angular, React, Vue, Svelte, and custom webview application shells were rejected because the requested experience can be delivered through native VS Code extension surfaces without carrying a frontend framework runtime.

## Decision: Detect project format from local markers

**Rationale**: SpecKit and OpenSpec workspaces can be recognized from local folders and files. Local detection keeps the extension fast, offline-capable, and compatible with private repositories.

**Alternatives considered**: Requiring manual configuration would slow first use. Calling external tools for every scan would be fragile when tools are not installed.

## Decision: Derive status from artifact presence and checklist state

**Rationale**: The feature asks developers to understand generated artifacts and next actions. Presence of known files plus checklist completion gives a practical v1 signal without inventing a new workflow state machine.

**Alternatives considered**: Persisting status separately risks drift from the actual repository. Parsing every artifact semantically would be too broad for v1.

## Decision: Execute workflow commands through the local VS Code environment

**Rationale**: Developers expect command output and failures inside the editor. Running commands from the selected workspace and feature context keeps execution transparent and respects local tool installation.

**Alternatives considered**: Embedding tool implementations would make the extension responsible for SpecKit/OpenSpec behavior. Shelling out invisibly would reduce trust and make failures harder to inspect.

## Decision: Provide configurable command mappings

**Rationale**: Users may install tools differently or use aliases. Defaults should work for common cases, while settings allow non-standard command names or paths.

**Alternatives considered**: Hard-coded command names are simpler but brittle. Fully manual setup would weaken first-run experience.

## Decision: Prevent overlapping commands per feature by default

**Rationale**: Spec-driven commands may create or rewrite artifacts. Guarding same-feature concurrency protects users from accidental conflicting writes while still allowing explicit override.

**Alternatives considered**: Global command locking is too restrictive. No locking risks confusing artifact states.
