# Quickstart: Visual Spec Manager

## Prerequisites

- VS Code installed.
- A local checkout of this repository.
- Node.js and the package manager chosen by the extension project.
- At least one sample SpecKit workspace and one sample OpenSpec workspace for validation.

## Setup

1. Install project dependencies.
2. Build the extension.
3. Launch the extension development host.
4. Open a workspace containing supported spec-driven artifacts.

## Validation Scenarios

### Scenario 0: Confirm native VS Code extension surface

1. Inspect the extension contribution points and source structure.
2. Confirm the visual manager is implemented with VS Code views, tree data providers, commands, menus, output, terminal integration, configuration, and file watchers.
3. Confirm no Angular, React, Vue, Svelte, or similar frontend framework is required to run the extension.

**Expected Outcome**: The extension uses only VS Code extension development capabilities for the UI and command workflow.

### Scenario 1: Browse a SpecKit workspace

1. Open a workspace containing `specs/001-visual-spec-manager/spec.md`.
2. Open the Visual Spec Manager view.
3. Confirm the workspace is detected as SpecKit.
4. Confirm the feature appears with spec, plan, checklist, research, data model, quickstart, and contracts when present.
5. Select `spec.md` from the tree.

**Expected Outcome**: The feature hierarchy is visible and selecting the artifact opens the file in the editor.

### Scenario 2: Browse an OpenSpec workspace

1. Open a fixture workspace that follows OpenSpec conventions.
2. Open the Visual Spec Manager view.
3. Confirm the workspace is detected as OpenSpec.
4. Confirm available specs or changes are grouped visually.

**Expected Outcome**: OpenSpec artifacts are detected without requiring manual configuration.

### Scenario 3: Identify missing artifacts

1. Open a feature folder that has a specification but no plan or tasks.
2. Refresh the Visual Spec Manager view.
3. Inspect the feature status.

**Expected Outcome**: The feature remains visible and planning/task artifacts are shown as missing or next actions.

### Scenario 4: Execute a workflow command

1. Select a detected feature.
2. Run a supported planning or analysis command from the feature context.
3. Watch the output area for command progress.
4. Let the command complete.

**Expected Outcome**: The command runs in the correct workspace context, output is visible, final status is shown, and the tree refreshes afterward.

### Scenario 5: Handle unavailable commands

1. Configure a command path that does not exist.
2. Select a feature and attempt to run the command.

**Expected Outcome**: The extension reports the command as unavailable and does not modify artifacts.

## Relevant Contracts

- [Tree View Contract](./contracts/tree-view-contract.md)
- [Workflow Command Contract](./contracts/command-contract.md)
- [Configuration Contract](./contracts/configuration-contract.md)

## Completion Criteria

- All validation scenarios pass in extension development host.
- Unit tests cover project detection, status derivation, and command availability.
- Integration tests cover activation, tree rendering, artifact opening, and command execution status.
