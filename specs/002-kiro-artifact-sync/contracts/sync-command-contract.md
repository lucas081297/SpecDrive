# Synchronization Command Contract

## Purpose

Define user-triggered commands for verifying and synchronizing Kiro artifact sets.

## Commands

### Verify Synchronization

**User-visible label**: `Verificar sincronizacao`

**Input**

- Selected Kiro artifact set.
- Current workspace filesystem state.
- Target mapping for SpecKit and OpenCode conventions.

**Expected Result**

- A synchronization check is recorded for the selected Kiro artifact set.
- The tree refreshes to show one of these states:
  - sync action hidden only if verification did not complete
  - `Sincronizado` disabled when required specs match
  - `Sincronizar` enabled when required specs are missing or different
  - failure state when comparison cannot complete

**Failure Conditions**

- No Kiro artifact set is selected.
- Source spec is missing or unreadable.
- Destination mapping has conflicts.
- A required destination spec cannot be read.

### Synchronize Artifacts

**User-visible label**: `Sincronizar`

**Input**

- Selected Kiro artifact set.
- Completed synchronization check indicating the set is not synchronized.
- Target mapping for SpecKit and OpenCode conventions.

**Expected Result**

- Missing target folders are created as needed.
- Kiro source artifacts are copied to SpecKit and OpenCode destination conventions.
- The sync action is disabled while the operation runs.
- A rotating arrow animation is visible while the operation runs.
- After success, the tree refreshes and the artifact set can be verified as synchronized.

**Failure Conditions**

- Verification has not completed for the selected artifact set.
- Latest verification says the artifact set is already synchronized.
- Another synchronization operation is already running for the same artifact set.
- Source artifacts changed or became unreadable before copy.
- One or more target destinations cannot be written.

## Invariants

- Verification never writes repository files.
- Synchronization never modifies Kiro source artifacts.
- The sync action is never displayed before verification completes.
- The verification action remains available after synchronized, out-of-sync, and failed states.
