# Implementation Plan: Kiro Artifact Sync

**Branch**: `002-kiro-artifact-sync` | **Date**: 2026-07-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-kiro-artifact-sync/spec.md`

## Summary

Extend SpecDrive so Kiro-generated specs and artifacts are detected as a first-class source, surfaced in the existing VS Code tree, checked for synchronization against SpecKit and OpenCode destinations, and synchronized on explicit user action. The implementation will add a Kiro detector/provider, synchronization state models, explicit verify/sync commands, tree action states, and local filesystem copy/compare behavior while preserving the existing local-first VS Code extension architecture.

## Technical Context

**Language/Version**: TypeScript targeting the active VS Code extension host runtime

**Primary Dependencies**: VS Code Extension API, Node.js filesystem/path utilities, existing SpecDrive detection/tree/command modules; no additional runtime dependency required for planning

**Storage**: Workspace files plus in-memory synchronization status derived from explicit verification; no separate database

**Testing**: Unit tests with Node test runner for detection, comparison, state derivation, and synchronization planning; integration tests for VS Code command registration and tree/action behavior

**Target Platform**: VS Code desktop workspaces on Windows, macOS, and Linux

**Project Type**: Desktop editor extension

**Performance Goals**: Kiro detection and verification complete within 5 seconds for typical repositories; visible action state updates within 1 second when verification or synchronization starts/completes

**Constraints**: Must not modify Kiro source artifacts; "Sincronizar" must be hidden until verification runs; synchronization must be explicit; paths with spaces and non-English characters must work; overlapping sync operations for the same Kiro artifact set must be prevented

**Scale/Scope**: Multiple workspace folders, multiple Kiro artifact sets per workspace, synchronization to local SpecKit and OpenCode folder conventions only

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The project constitution currently contains unresolved template placeholders and does not define enforceable principles, constraints, or gates. No constitution violations are identified for this plan. This should be revisited after the constitution is finalized.

Post-design re-check: PASS under the same constraint. The design remains local-first, explicit about artifact mutation, and testable through focused model, command, and tree contracts.

## Project Structure

### Documentation (this feature)

```text
specs/002-kiro-artifact-sync/
|-- spec.md
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
|-- contracts/
|   |-- detection-contract.md
|   |-- sync-command-contract.md
|   `-- tree-action-contract.md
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
|   |-- openspecDetector.ts
|   `-- kiroDetector.ts
|-- model/
|   |-- artifact.ts
|   |-- feature.ts
|   |-- project.ts
|   |-- status.ts
|   `-- sync.ts
|-- sync/
|   |-- artifactComparer.ts
|   |-- artifactMapper.ts
|   `-- kiroSyncService.ts
|-- tree/
|   |-- specTreeDataProvider.ts
|   `-- treeItems.ts
|-- commands/
|   |-- commandRegistry.ts
|   |-- refreshCommand.ts
|   |-- verifySyncCommand.ts
|   `-- syncArtifactsCommand.ts
|-- watchers/
|   `-- artifactWatcher.ts
|-- output/
|   `-- workflowOutput.ts
`-- config/
    `-- extensionConfig.ts

test/
|-- unit/
|   |-- kiroDetector.test.ts
|   |-- artifactComparer.test.ts
|   |-- artifactMapper.test.ts
|   |-- kiroSyncService.test.ts
|   `-- syncActionState.test.ts
|-- fixtures/
|   |-- kiro-basic/
|   |-- kiro-synced/
|   |-- kiro-out-of-sync/
|   `-- kiro-missing-targets/
`-- integration/
    |-- kiroTreeActions.test.ts
    `-- kiroSyncCommands.test.ts
```

**Structure Decision**: Keep the existing single VS Code extension structure and add focused Kiro/sync modules beside the current SpecKit/OpenSpec modules. This avoids a second application surface and keeps artifact mutation behind explicit VS Code commands.

## Phase 0: Research Summary

See [research.md](./research.md).

Key decisions:

- Treat Kiro as a third detected project format and artifact source.
- Store verification results in extension runtime state and recompute on explicit verification.
- Compare normalized spec content first, then report missing or differing destination artifacts.
- Synchronize by copying source artifacts into deterministic SpecKit and OpenCode target paths without modifying Kiro sources.
- Represent sync controls as command/action tree nodes because the current UI is a native VS Code tree.

## Phase 1: Design Summary

Design artifacts generated:

- [data-model.md](./data-model.md)
- [contracts/detection-contract.md](./contracts/detection-contract.md)
- [contracts/sync-command-contract.md](./contracts/sync-command-contract.md)
- [contracts/tree-action-contract.md](./contracts/tree-action-contract.md)
- [quickstart.md](./quickstart.md)

Agent context update: no repository script for agent context updates exists under `.specify/scripts` in this workspace, so no context update command was run.

## Complexity Tracking

No constitution violations or intentional complexity exceptions are currently required.
