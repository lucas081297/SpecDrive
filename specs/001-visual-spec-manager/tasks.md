# Tasks: Visual Spec Manager

**Input**: Design documents from `/specs/001-visual-spec-manager/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included because the implementation plan and quickstart require unit and integration coverage for detection, status logic, command availability, activation, tree rendering, artifact opening, and command execution status.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize a native VS Code extension project with TypeScript and no frontend framework.

- [X] T001 Create VS Code extension manifest in package.json with activation events, views, commands, configuration keys, and no Angular/React/Vue/Svelte dependencies
- [X] T002 Create TypeScript project configuration in tsconfig.json for the VS Code extension host runtime
- [X] T003 Create extension development launch configuration in .vscode/launch.json
- [X] T004 [P] Create extension test configuration in .vscode/tasks.json
- [X] T005 [P] Create source directory structure in src/ matching plan.md
- [X] T006 [P] Create test directory structure in test/ matching plan.md
- [X] T007 [P] Add project README with native VS Code extension scope and quickstart reference in README.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define shared models, configuration, and extension activation required before user stories.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T008 Define Artifact, ArtifactKind, and ArtifactCompletion types in src/model/artifact.ts
- [X] T009 [P] Define WorkspaceState and SpecProject types in src/model/project.ts
- [X] T010 [P] Define Feature type and next-action fields in src/model/feature.ts
- [X] T011 [P] Define ArtifactStatus, StatusState, and StatusSeverity types in src/model/status.ts
- [X] T012 [P] Define WorkflowCommand and WorkflowRunState types in src/model/workflowCommand.ts
- [X] T013 Implement extension configuration reader for detection, commands, and refresh settings in src/config/extensionConfig.ts
- [X] T014 Create output channel wrapper for diagnostics and workflow messages in src/output/workflowOutput.ts
- [X] T015 Register extension activation, disposables, output channel, configuration loading, and placeholder commands in src/extension.ts
- [X] T016 [P] Add unit tests for configuration defaults in test/unit/extensionConfig.test.ts
- [X] T017 [P] Add integration test for extension activation without a workspace in test/integration/extensionActivation.test.ts

**Checkpoint**: Shared extension shell, models, and configuration are ready.

---

## Phase 3: User Story 1 - Browse specification workspace visually (Priority: P1) MVP

**Goal**: Developers can open a dedicated VS Code view that detects SpecKit/OpenSpec workspaces and groups features and artifacts visually.

**Independent Test**: Open a supported workspace and confirm the Visual Spec Manager view shows each feature and recognized artifacts in a structured hierarchy, then open an artifact from the tree.

### Tests for User Story 1

- [X] T018 [P] [US1] Add SpecKit fixture with specs, checklists, contracts, plan, research, data model, and quickstart files in test/fixtures/speckit-basic/
- [X] T019 [P] [US1] Add OpenSpec fixture with representative specs or changes in test/fixtures/openspec-basic/
- [X] T020 [P] [US1] Add mixed workspace fixture with SpecKit and OpenSpec markers in test/fixtures/mixed-workspace/
- [X] T021 [P] [US1] Add unit tests for SpecKit detection in test/unit/speckitDetector.test.ts
- [X] T022 [P] [US1] Add unit tests for OpenSpec detection in test/unit/openspecDetector.test.ts
- [X] T023 [P] [US1] Add unit tests for project format ambiguity handling in test/unit/projectDetector.test.ts
- [X] T024 [P] [US1] Add integration test for tree rendering and artifact opening in test/integration/treeView.test.ts

### Implementation for User Story 1

- [X] T025 [P] [US1] Implement SpecKit marker and feature artifact discovery in src/detection/speckitDetector.ts
- [X] T026 [P] [US1] Implement OpenSpec marker and artifact discovery in src/detection/openspecDetector.ts
- [X] T027 [US1] Implement project detector orchestration and ambiguity reporting in src/detection/projectDetector.ts
- [X] T028 [P] [US1] Implement tree item classes for workspace, project, feature, group, artifact, status, and command nodes in src/tree/treeItems.ts
- [X] T029 [US1] Implement SpecTreeDataProvider hierarchy from WorkspaceState and SpecProject data in src/tree/specTreeDataProvider.ts
- [X] T030 [US1] Register Visual Spec Manager tree view and bind it to SpecTreeDataProvider in src/extension.ts
- [X] T031 [US1] Implement artifact open command using VS Code editor APIs in src/commands/openArtifactCommand.ts
- [X] T032 [US1] Register artifact open command and tree context values in package.json
- [X] T033 [US1] Add empty states for no workspace and no supported project in src/tree/specTreeDataProvider.ts

**Checkpoint**: User Story 1 is independently functional and testable as the MVP.

---

## Phase 4: User Story 2 - Understand artifact status at a glance (Priority: P2)

**Goal**: Developers can see missing, incomplete, ready, changed, or unknown status for features and artifacts.

**Independent Test**: Use complete and incomplete fixtures and verify status labels, warnings, checklist completion, and next actions match the files present.

### Tests for User Story 2

- [X] T034 [P] [US2] Add fixture feature with missing plan and tasks artifacts in test/fixtures/speckit-basic/specs/002-missing-artifacts/
- [X] T035 [P] [US2] Add fixture checklist with unchecked items in test/fixtures/speckit-basic/specs/003-incomplete-checklist/checklists/requirements.md
- [X] T036 [P] [US2] Add unit tests for artifact status derivation in test/unit/status.test.ts
- [X] T037 [P] [US2] Add unit tests for checklist completion parsing in test/unit/checklistStatus.test.ts
- [X] T038 [P] [US2] Add integration test for refresh after fixture file changes in test/integration/artifactWatcher.test.ts

### Implementation for User Story 2

- [X] T039 [P] [US2] Implement checklist completion parser in src/status/checklistStatus.ts
- [X] T040 [P] [US2] Implement expected artifact rules for SpecKit and OpenSpec features in src/status/expectedArtifacts.ts
- [X] T041 [US2] Implement feature and artifact status derivation in src/model/status.ts
- [X] T042 [US2] Add next-action calculation for missing workflow artifacts in src/status/nextActions.ts
- [X] T043 [US2] Render status icons, labels, descriptions, and tooltips in src/tree/treeItems.ts
- [X] T044 [US2] Implement manual refresh command in src/commands/refreshCommand.ts
- [X] T045 [US2] Implement filesystem watcher for recognized artifact changes in src/watchers/artifactWatcher.ts
- [X] T046 [US2] Wire refresh command and artifact watcher into src/extension.ts
- [X] T047 [US2] Add refresh command contribution and view/title menu entry in package.json

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Execute related workflow commands (Priority: P3)

**Goal**: Developers can run supported SpecKit or OpenSpec commands from selected feature or artifact context and inspect progress, success, failure, and output inside VS Code.

**Independent Test**: Select a supported feature, run a configured workflow command, verify the command starts in the right context, observe output, and confirm the tree refreshes after completion.

### Tests for User Story 3

- [X] T048 [P] [US3] Add unit tests for default command descriptors and custom command configuration in test/unit/commandRegistry.test.ts
- [X] T049 [P] [US3] Add unit tests for command availability when executables or templates are missing in test/unit/workflowCommandRunner.test.ts
- [X] T050 [P] [US3] Add unit tests for same-feature concurrent command confirmation rules in test/unit/commandConcurrency.test.ts
- [X] T051 [P] [US3] Add integration test for command execution success and output visibility in test/integration/workflowCommand.test.ts
- [X] T052 [P] [US3] Add integration test for unavailable command handling in test/integration/unavailableCommand.test.ts

### Implementation for User Story 3

- [X] T053 [P] [US3] Implement default SpecKit and OpenSpec workflow command descriptors in src/commands/commandRegistry.ts
- [X] T054 [US3] Implement command template resolution from workspace, project, feature, and artifact context in src/commands/commandRegistry.ts
- [X] T055 [US3] Implement workflow command runner using VS Code terminal or task execution in src/commands/workflowCommandRunner.ts
- [X] T056 [US3] Implement command progress, success, failure, canceled, and unavailable output reporting in src/output/workflowOutput.ts
- [X] T057 [US3] Implement same-feature concurrency guard and confirmation flow in src/commands/workflowCommandRunner.ts
- [X] T058 [US3] Add command nodes and context actions to the tree provider in src/tree/specTreeDataProvider.ts
- [X] T059 [US3] Register workflow command contributions, context menus, and configuration schema in package.json
- [X] T060 [US3] Trigger project or feature refresh after workflow command completion in src/commands/workflowCommandRunner.ts

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation, and quality passes across all stories.

- [X] T061 [P] Run Scenario 0 from specs/001-visual-spec-manager/quickstart.md and document no-framework validation in README.md
- [X] T062 [P] Run Scenario 1 and Scenario 2 from specs/001-visual-spec-manager/quickstart.md against test fixtures
- [X] T063 [P] Run Scenario 3 from specs/001-visual-spec-manager/quickstart.md against incomplete fixtures
- [X] T064 [P] Run Scenario 4 and Scenario 5 from specs/001-visual-spec-manager/quickstart.md against command fixtures
- [X] T065 Review package.json to confirm no Angular, React, Vue, Svelte, webview app runtime, or unrelated UI framework dependencies are present
- [X] T066 Run full unit and integration test suite and record results in README.md
- [X] T067 Update user-facing command and setting descriptions in package.json for clarity
- [X] T068 Review tree labels, tooltips, context values, and empty states for accessibility and VS Code convention alignment in src/tree/treeItems.ts
- [X] T069 Verify path handling with spaces and non-English characters using fixture paths in test/fixtures/

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user story phases.
- **User Story 1 (Phase 3)**: Depends on Foundational; MVP scope.
- **User Story 2 (Phase 4)**: Depends on Foundational and benefits from US1 tree rendering, but status logic can be developed independently against fixtures.
- **User Story 3 (Phase 5)**: Depends on Foundational and benefits from US1 context nodes, but command registry and runner can be developed independently.
- **Polish (Phase 6)**: Depends on whichever user stories are included in the release.

### User Story Dependencies

- **US1 - Browse specification workspace visually**: Required for MVP and for the final integrated visual experience.
- **US2 - Understand artifact status at a glance**: Can be implemented after Foundation; integrates into tree nodes from US1.
- **US3 - Execute related workflow commands**: Can be implemented after Foundation; integrates into feature/artifact context from US1 and refresh behavior from US2.

### Parallel Opportunities

- Setup tasks T004-T007 can run in parallel after T001-T003 are understood.
- Foundational model tasks T009-T012 and tests T016-T017 can run in parallel.
- US1 fixtures and detector tests T018-T024 can run in parallel.
- US1 detectors T025-T026 and tree item classes T028 can run in parallel before orchestration.
- US2 fixtures and tests T034-T038 can run in parallel.
- US2 checklist parsing T039 and expected artifact rules T040 can run in parallel.
- US3 tests T048-T052 can run in parallel.
- US3 command registry T053 and output reporting T056 can run in parallel before runner integration.
- Polish validation tasks T061-T064 can run in parallel.

---

## Parallel Example: User Story 1

```text
Task: "T018 [P] [US1] Add SpecKit fixture with specs, checklists, contracts, plan, research, data model, and quickstart files in test/fixtures/speckit-basic/"
Task: "T019 [P] [US1] Add OpenSpec fixture with representative specs or changes in test/fixtures/openspec-basic/"
Task: "T021 [P] [US1] Add unit tests for SpecKit detection in test/unit/speckitDetector.test.ts"
Task: "T022 [P] [US1] Add unit tests for OpenSpec detection in test/unit/openspecDetector.test.ts"
```

## Parallel Example: User Story 2

```text
Task: "T036 [P] [US2] Add unit tests for artifact status derivation in test/unit/status.test.ts"
Task: "T037 [P] [US2] Add unit tests for checklist completion parsing in test/unit/checklistStatus.test.ts"
Task: "T039 [P] [US2] Implement checklist completion parser in src/status/checklistStatus.ts"
Task: "T040 [P] [US2] Implement expected artifact rules for SpecKit and OpenSpec features in src/status/expectedArtifacts.ts"
```

## Parallel Example: User Story 3

```text
Task: "T048 [P] [US3] Add unit tests for default command descriptors and custom command configuration in test/unit/commandRegistry.test.ts"
Task: "T049 [P] [US3] Add unit tests for command availability when executables or templates are missing in test/unit/workflowCommandRunner.test.ts"
Task: "T053 [P] [US3] Implement default SpecKit and OpenSpec workflow command descriptors in src/commands/commandRegistry.ts"
Task: "T056 [US3] Implement command progress, success, failure, canceled, and unavailable output reporting in src/output/workflowOutput.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Stop and validate tree rendering, SpecKit/OpenSpec detection, empty states, and artifact opening.
5. Demo the Visual Spec Manager as a read-only native VS Code tree view.

### Incremental Delivery

1. Deliver US1 as a read-only visual navigator.
2. Add US2 status derivation, refresh, and watchers.
3. Add US3 command execution and output.
4. Run quickstart scenarios after each increment.

### Parallel Team Strategy

1. Team completes Setup and Foundational phases together.
2. One developer owns detection/tree rendering for US1.
3. One developer owns status/checklist/refresh logic for US2.
4. One developer owns command registry/runner/output for US3.
5. Integrate through the shared models and tree provider.

## Notes

- [P] tasks use different files or fixtures and can be completed independently.
- User story labels map tasks back to spec.md priorities.
- The implementation must remain a native VS Code extension without frontend frameworks.
- Commands must run only after explicit developer action.
- Artifact files must not be modified except by explicit workflow command execution.
