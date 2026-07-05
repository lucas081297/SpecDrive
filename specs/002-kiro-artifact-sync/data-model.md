# Data Model: Kiro Artifact Sync

## Project Format

Represents the detected source convention for a spec-driven project.

**Fields**

- `format`: `speckit`, `openspec`, `kiro`, or `unknown`.
- `markers`: Files or folders that caused detection.
- `rootPath`: Workspace path containing the detected project.

**Validation Rules**

- Kiro must remain distinguishable from SpecKit and OpenCode/OpenSpec formats.
- Ambiguous detections must be surfaced instead of silently selecting a sync workflow.

## Kiro Artifact Set

Represents one Kiro-generated unit of spec-driven work.

**Fields**

- `id`: Stable identifier derived from Kiro feature or artifact naming.
- `name`: Human-readable feature name.
- `sourceRoot`: Root path for the Kiro artifact set.
- `sourceArtifacts`: Kiro-generated specs and related artifacts.
- `targetMappings`: Expected SpecKit and OpenCode destination paths.
- `syncCheck`: Latest explicit synchronization check, if any.
- `syncRunState`: Current synchronization run state.

**Validation Rules**

- A Kiro artifact set must include at least one source spec to be eligible for verification.
- Source artifacts must never be modified by verification or synchronization.
- Two Kiro artifact sets must not map to the same target destination without reporting a conflict.

## Synchronized Artifact Set

Represents the copied artifact set in a target convention.

**Fields**

- `targetConvention`: `speckit` or `opencode`.
- `targetRoot`: Destination folder path.
- `targetArtifacts`: Expected destination artifact paths.
- `exists`: Whether the target folder or required files currently exist.

**Validation Rules**

- A synchronized artifact set is incomplete when its required destination spec is missing.
- Destination paths must be deterministic from the source artifact set and target convention.

## Synchronization Check

Represents the result of the user's explicit verification action.

**Fields**

- `artifactSetId`: Kiro artifact set being checked.
- `checkedAt`: Time verification completed.
- `state`: `unknown`, `synchronized`, `out-of-sync`, `missing-target`, `conflict`, or `failed`.
- `comparedSpecs`: Source and destination spec paths included in the check.
- `differences`: Human-readable difference summaries.
- `failures`: Missing, unreadable, malformed, or conflicting paths.

**Validation Rules**

- `unknown` means no explicit verification has completed and must hide the sync action.
- `synchronized` is valid only when required destination specs exist and compare equal to the Kiro source spec.
- Any missing or differing required destination spec must produce a non-synchronized state.
- Checks must be invalidated when relevant source or destination files change.

## Synchronization Action State

Represents how sync controls appear to the user.

**Fields**

- `visibility`: `hidden` or `visible`.
- `enabled`: Whether the sync action can be selected.
- `label`: `Sincronizar` or `Sincronizado`.
- `progress`: `idle`, `verifying`, `synchronizing`, `succeeded`, or `failed`.
- `message`: Optional status or failure detail.
- `showRotatingArrow`: Whether the sync action shows the in-progress animation.

**Validation Rules**

- Before a synchronization check exists, `visibility` must be `hidden`.
- When synchronized, the action must be visible, disabled, and labeled `Sincronizado`.
- When out of sync, the action must be visible, enabled, and labeled `Sincronizar`.
- While synchronizing, the action must be visible, disabled, and show rotating arrow feedback.

## Synchronization Operation

Represents one user-triggered copy from Kiro to target conventions.

**Fields**

- `operationId`: Stable runtime id for the sync run.
- `artifactSetId`: Source Kiro artifact set.
- `startedAt`: Time synchronization started.
- `completedAt`: Time synchronization completed, if any.
- `targets`: Target conventions included in the operation.
- `state`: `queued`, `running`, `succeeded`, `failed`, or `canceled`.
- `copiedArtifacts`: Source-to-destination copy records.
- `errors`: Failure details, if any.

**Validation Rules**

- Only one synchronization operation may run for the same Kiro artifact set at a time.
- Synchronization may create missing target folders.
- Synchronization must not claim success unless all required target conventions were updated successfully.

## State Transitions

```text
Kiro detected -> Check unknown -> Verify requested -> Checking -> Synchronized
Kiro detected -> Check unknown -> Verify requested -> Checking -> Out of sync
Out of sync -> Sync requested -> Synchronizing -> Synchronized
Out of sync -> Sync requested -> Synchronizing -> Failed
Synchronized -> Relevant file changed -> Check unknown
Failed -> Verify requested -> Checking
```
