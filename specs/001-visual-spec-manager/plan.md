# Implementation Plan: Visual Spec Manager

**Branch**: `001-visual-spec-manager` | **Date**: 2026-07-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-visual-spec-manager/spec.md`

## Summary

Build a VS Code extension that detects SpecKit and OpenSpec workspaces, presents specifications and generated artifacts in a visual feature-oriented tree, derives readiness/status from files and checklists, and lets developers run relevant workflow commands from the selected feature or artifact context. The implementation will use native VS Code extension points for tree views, commands, configuration, file watching, output, and terminal-backed command execution, without Angular, React, Vue, Svelte, or any other UI framework.

## Technical Context

**Language/Version**: TypeScript targeting the active VS Code extension host runtime

**Primary Dependencies**: VS Code Extension API, Node.js filesystem/path utilities, project test tooling for VS Code extensions; no frontend frameworks or custom web application runtime

**Storage**: Workspace files plus VS Code workspace/user settings; no separate database

**Testing**: Unit tests for detection/status logic plus VS Code extension integration tests for commands and tree view behavior

**Target Platform**: VS Code desktop workspaces on Windows, macOS, and Linux

**Project Type**: Desktop editor extension

**Performance Goals**: Initial workspace scan completes within 5 seconds for typical repositories; tree refresh after file changes completes within 5 seconds; command launch requires no more than 3 user interactions

**Constraints**: Must not modify artifacts except through explicit user-triggered workflow commands; must handle paths with spaces and non-English characters; must support missing local workflow tools gracefully; must use only VS Code extension development capabilities for UI and interaction surfaces

**Scale/Scope**: Multiple workspace folders, multiple features per workspace, SpecKit and OpenSpec project layouts, local command execution only for v1

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The project constitution currently contains unresolved template placeholders and does not define enforceable principles, constraints, or gates. No constitution violations are identified for this plan. This should be revisited after the constitution is finalized.

Post-design re-check: PASS under the same constraint. The design remains simple, local-first, testable, and explicit about user-triggered artifact mutation.

## Project Structure

### Documentation (this feature)

```text
specs/001-visual-spec-manager/
|-- spec.md
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
|-- contracts/
|   |-- command-contract.md
|   |-- tree-view-contract.md
|   `-- configuration-contract.md
`-- checklists/
    `-- requirements.md
```

### Source Code (repository root)

```text
package.json
tsconfig.json
src/
|-- extension.ts
|-- detection/
|   |-- projectDetector.ts
|   |-- speckitDetector.ts
|   `-- openspecDetector.ts
|-- model/
|   |-- artifact.ts
|   |-- feature.ts
|   |-- project.ts
|   `-- status.ts
|-- tree/
|   |-- specTreeDataProvider.ts
|   `-- treeItems.ts
|-- commands/
|   |-- commandRegistry.ts
|   |-- workflowCommandRunner.ts
|   `-- refreshCommand.ts
|-- watchers/
|   `-- artifactWatcher.ts
|-- output/
|   `-- workflowOutput.ts
`-- config/
    `-- extensionConfig.ts

test/
|-- unit/
|   |-- projectDetector.test.ts
|   |-- status.test.ts
|   `-- commandRegistry.test.ts
|-- fixtures/
|   |-- speckit-basic/
|   |-- openspec-basic/
|   `-- mixed-workspace/
`-- integration/
    |-- extensionActivation.test.ts
    |-- treeView.test.ts
    `-- workflowCommand.test.ts
```

**Structure Decision**: Use a single VS Code extension project with focused modules for detection, model derivation, tree rendering, command execution, file watching, output, and configuration. This keeps the v1 local extension cohesive while preserving clear seams for future providers or richer views.

## Complexity Tracking

No constitution violations or intentional complexity exceptions are currently required.
