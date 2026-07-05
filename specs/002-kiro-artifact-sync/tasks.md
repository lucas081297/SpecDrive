# Tasks: Kiro Artifact Sync

**Input**: Design documents from `/specs/002-kiro-artifact-sync/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included because the implementation plan and quickstart require unit and integration coverage for Kiro detection, synchronization comparison, tree action states, command registration, copy behavior, and concurrency.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare configuration, command surface, and fixtures needed by all Kiro sync stories.

- [X] T001 Add `kiro` to the detected format configuration enum and defaults in package.json
- [X] T002 Add Kiro command contributions for verify and sync actions in package.json
- [X] T003 [P] Add Kiro fixture root with representative source specs and artifacts in test/fixtures/kiro-basic/
- [X] T004 [P] Add synchronized Kiro fixture with matching SpecKit and OpenCode targets in test/fixtures/kiro-synced/
- [X] T005 [P] Add out-of-sync Kiro fixture with differing or missing target specs in test/fixtures/kiro-out-of-sync/
- [X] T006 [P] Add missing-target Kiro fixture for destination creation scenarios in test/fixtures/kiro-missing-targets/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define shared Kiro and synchronization models/services that all user stories depend on.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Extend ProjectFormat and SpecProject typing with `kiro` support in src/model/project.ts
- [X] T008 [P] Define synchronization check, action state, target mapping, and operation types in src/model/sync.ts
- [X] T009 [P] Extend Feature typing to carry optional Kiro synchronization state in src/model/feature.ts
- [X] T010 [P] Extend ArtifactKind or artifact metadata for Kiro source and synchronized target artifacts in src/model/artifact.ts
- [X] T011 Implement deterministic Kiro-to-SpecKit/OpenCode target mapping in src/sync/artifactMapper.ts
- [X] T012 [P] Add unit tests for target mapping, conflicts, and path handling in test/unit/artifactMapper.test.ts
- [X] T013 Implement normalized spec comparison helpers in src/sync/artifactComparer.ts
- [X] T014 [P] Add unit tests for equal, different, missing, unreadable, and non-English path comparisons in test/unit/artifactComparer.test.ts

**Checkpoint**: Shared Kiro sync data types, mapping, and comparison primitives are ready.

---

## Phase 3: User Story 1 - Discover Kiro artifacts (Priority: P1) MVP

**Goal**: Developers can see Kiro-generated specs and artifacts in the existing SpecDrive tree, distinct from SpecKit and OpenSpec sources.

**Independent Test**: Open or detect a workspace containing Kiro artifacts and confirm the tree lists Kiro artifact sets with their origin and artifacts without requiring synchronization.

### Tests for User Story 1

- [X] T015 [P] [US1] Add unit tests for Kiro marker and artifact-set discovery in test/unit/kiroDetector.test.ts
- [X] T016 [P] [US1] Add unit tests for mixed SpecKit/OpenSpec/Kiro detection behavior in test/unit/projectDetector.test.ts
- [X] T017 [P] [US1] Add integration test for Kiro project and artifact rendering in test/integration/kiroTreeActions.test.ts

### Implementation for User Story 1

- [X] T018 [P] [US1] Implement Kiro marker and artifact discovery in src/detection/kiroDetector.ts
- [X] T019 [US1] Register Kiro detection beside SpecKit and OpenSpec detection in src/detection/projectDetector.ts
- [X] T020 [US1] Add default Kiro verify and sync command descriptors in src/commands/commandRegistry.ts
- [X] T021 [US1] Render Kiro project and feature origin labels in src/tree/treeItems.ts
- [X] T022 [US1] Include Kiro artifacts in existing tree artifact groups in src/tree/specTreeDataProvider.ts
- [X] T023 [US1] Update no-supported-project empty state to mention Kiro in src/tree/specTreeDataProvider.ts
- [X] T024 [US1] Wire Kiro-enabled detection configuration loading in src/config/extensionConfig.ts

**Checkpoint**: User Story 1 is independently functional and testable as the MVP.

---

## Phase 4: User Story 2 - Check synchronization state (Priority: P2)

**Goal**: Developers can explicitly verify whether Kiro artifacts match SpecKit and OpenCode copies, and the sync action appears only after verification.

**Independent Test**: Use Kiro fixtures with unknown, synchronized, out-of-sync, and missing-target states; verify that only the verification action appears before checking and that the sync state updates after verification.

### Tests for User Story 2

- [X] T025 [P] [US2] Add unit tests for synchronization action state derivation in test/unit/syncActionState.test.ts
- [X] T026 [P] [US2] Add unit tests for verification service outcomes in test/unit/kiroSyncService.test.ts
- [X] T027 [P] [US2] Add integration test for hidden sync action before verification in test/integration/kiroTreeActions.test.ts
- [X] T028 [P] [US2] Add integration test for `Sincronizado` and `Sincronizar` states after verification in test/integration/kiroSyncCommands.test.ts

### Implementation for User Story 2

- [X] T029 [US2] Implement verification and runtime check storage in src/sync/kiroSyncService.ts
- [X] T030 [US2] Implement synchronization check invalidation after relevant file changes in src/watchers/artifactWatcher.ts
- [X] T031 [US2] Implement verify synchronization command handler in src/commands/verifySyncCommand.ts
- [X] T032 [US2] Register verify synchronization command and refresh callback in src/extension.ts
- [X] T033 [US2] Add tree item support for hidden, synchronized, out-of-sync, missing-target, and failed action states in src/tree/treeItems.ts
- [X] T034 [US2] Render `Verificar sincronizacao` below the sync action area for Kiro artifact sets in src/tree/specTreeDataProvider.ts
- [X] T035 [US2] Hide the sync action before verification and render `Sincronizado` or `Sincronizar` after verification in src/tree/specTreeDataProvider.ts
- [X] T036 [US2] Report verification failures and affected paths through src/output/workflowOutput.ts

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Synchronize Kiro artifacts (Priority: P3)

**Goal**: Developers can copy verified out-of-sync Kiro artifacts into SpecKit and OpenCode folder conventions with disabled running state and rotating arrow feedback.

**Independent Test**: Run synchronization on an out-of-sync Kiro artifact set, confirm target folders and files are created or updated, confirm Kiro source artifacts are unchanged, and confirm overlapping sync runs are blocked.

### Tests for User Story 3

- [X] T037 [P] [US3] Add unit tests for copy planning, source immutability, and missing target folder creation in test/unit/kiroSyncService.test.ts
- [X] T038 [P] [US3] Add unit tests for same-artifact-set synchronization concurrency in test/unit/kiroSyncService.test.ts
- [X] T039 [P] [US3] Add integration test for successful Kiro sync command behavior in test/integration/kiroSyncCommands.test.ts
- [X] T040 [P] [US3] Add integration test for disabled sync action and rotating arrow state during synchronization in test/integration/kiroTreeActions.test.ts

### Implementation for User Story 3

- [X] T041 [US3] Implement filesystem copy operation and source immutability checks in src/sync/kiroSyncService.ts
- [X] T042 [US3] Implement same-artifact-set synchronization concurrency guard in src/sync/kiroSyncService.ts
- [X] T043 [US3] Implement synchronize artifacts command handler in src/commands/syncArtifactsCommand.ts
- [X] T044 [US3] Register synchronize artifacts command and completion refresh in src/extension.ts
- [X] T045 [US3] Add disabled running state and rotating arrow theme icon behavior for sync action items in src/tree/treeItems.ts
- [X] T046 [US3] Refresh tree state after sync success or failure in src/tree/specTreeDataProvider.ts
- [X] T047 [US3] Report sync success, failure, copied paths, and skipped source mutations in src/output/workflowOutput.ts
- [X] T048 [US3] Verify post-sync comparison updates synchronized state in src/sync/kiroSyncService.ts

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation, and quality passes across all Kiro sync stories.

- [X] T049 [P] Run quickstart Scenario 1 from specs/002-kiro-artifact-sync/quickstart.md against Kiro detection fixtures
- [X] T050 [P] Run quickstart Scenarios 2, 3, and 4 from specs/002-kiro-artifact-sync/quickstart.md against sync-state fixtures
- [X] T051 [P] Run quickstart Scenarios 5 and 6 from specs/002-kiro-artifact-sync/quickstart.md against synchronization fixtures
- [X] T052 Update README.md with concise Kiro detection, verification, and synchronization workflow notes
- [X] T053 Review package.json command titles, menus, and configuration descriptions for Kiro user-facing clarity
- [X] T054 Review tree labels, tooltips, disabled states, and running feedback for accessibility in src/tree/treeItems.ts
- [X] T055 Run `npm run compile` and `npm run test:unit` and record validation results in README.md if behavior or workflow notes changed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user story phases.
- **User Story 1 (Phase 3)**: Depends on Foundational; MVP scope.
- **User Story 2 (Phase 4)**: Depends on Foundational and integrates with Kiro detection from US1 for the visual workflow.
- **User Story 3 (Phase 5)**: Depends on US2 verification state because sync is unavailable before verification.
- **Polish (Phase 6)**: Depends on whichever user stories are included in the release.

### User Story Dependencies

- **US1 - Discover Kiro artifacts**: Required for MVP and for all visible Kiro sync workflows.
- **US2 - Check synchronization state**: Requires Kiro artifact sets from US1; enables the sync action contract.
- **US3 - Synchronize Kiro artifacts**: Requires US2 verification states; performs explicit artifact writes.

### Parallel Opportunities

- Setup fixture tasks T003-T006 can run in parallel.
- Foundational model tasks T008-T010, mapping tests T012, and comparer tests T014 can run in parallel after T007 is understood.
- US1 tests T015-T017 can run in parallel before implementation.
- US1 implementation T018 and T020 can run in parallel before detector orchestration.
- US2 tests T025-T028 can run in parallel.
- US2 tree rendering tasks T033-T035 can run after T029-T032 and can be split by file.
- US3 tests T037-T040 can run in parallel.
- US3 command, tree, and output tasks T043-T047 can run in parallel after T041-T042.
- Polish validation tasks T049-T051 can run in parallel.

---

## Parallel Example: User Story 1

```text
Task: "T015 [P] [US1] Add unit tests for Kiro marker and artifact-set discovery in test/unit/kiroDetector.test.ts"
Task: "T016 [P] [US1] Add unit tests for mixed SpecKit/OpenSpec/Kiro detection behavior in test/unit/projectDetector.test.ts"
Task: "T017 [P] [US1] Add integration test for Kiro project and artifact rendering in test/integration/kiroTreeActions.test.ts"
Task: "T018 [P] [US1] Implement Kiro marker and artifact discovery in src/detection/kiroDetector.ts"
```

## Parallel Example: User Story 2

```text
Task: "T025 [P] [US2] Add unit tests for synchronization action state derivation in test/unit/syncActionState.test.ts"
Task: "T026 [P] [US2] Add unit tests for verification service outcomes in test/unit/kiroSyncService.test.ts"
Task: "T027 [P] [US2] Add integration test for hidden sync action before verification in test/integration/kiroTreeActions.test.ts"
Task: "T028 [P] [US2] Add integration test for `Sincronizado` and `Sincronizar` states after verification in test/integration/kiroSyncCommands.test.ts"
```

## Parallel Example: User Story 3

```text
Task: "T037 [P] [US3] Add unit tests for copy planning, source immutability, and missing target folder creation in test/unit/kiroSyncService.test.ts"
Task: "T039 [P] [US3] Add integration test for successful Kiro sync command behavior in test/integration/kiroSyncCommands.test.ts"
Task: "T043 [US3] Implement synchronize artifacts command handler in src/commands/syncArtifactsCommand.ts"
Task: "T045 [US3] Add disabled running state and rotating arrow theme icon behavior for sync action items in src/tree/treeItems.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Stop and validate that Kiro artifacts are visible and distinguishable in the tree.
5. Demo Kiro browsing without any artifact writes.

### Incremental Delivery

1. Deliver US1 as read-only Kiro artifact discovery.
2. Add US2 explicit synchronization verification and sync action state.
3. Add US3 copy-based synchronization with running feedback and concurrency guard.
4. Run quickstart scenarios after each increment.

### Parallel Team Strategy

1. Team completes Setup and Foundational phases together.
2. One developer owns Kiro detection and fixtures for US1.
3. One developer owns comparison and verification state for US2.
4. One developer owns filesystem copy, command handling, and running feedback for US3.
5. Integrate through shared sync models and the tree provider.

## Notes

- [P] tasks use different files or fixtures and can be completed independently.
- User story labels map tasks back to spec.md priorities.
- The sync action must remain hidden until verification completes.
- Verification must not write repository files.
- Synchronization must never modify Kiro source artifacts.
- README.md updates are required after completed implementation tasks that change setup, commands, behavior, validation, extension usage, or user workflow.
