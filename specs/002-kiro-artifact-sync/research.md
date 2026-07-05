# Research: Kiro Artifact Sync

## Decision: Model Kiro as a first-class detected project format

**Rationale**: The existing extension already distinguishes SpecKit and OpenSpec using detector modules and project formats. Adding Kiro to the same detection path keeps the user's mental model simple: all spec-driven sources appear in the same tree, with the source format attached to each project or feature.

**Alternatives considered**:

- Treat Kiro as an import-only command: rejected because users need to browse Kiro specs and artifacts before syncing.
- Treat Kiro artifacts as generic files: rejected because sync behavior depends on knowing that the source is Kiro-generated.

## Decision: Require explicit verification before showing the sync button

**Rationale**: The feature specification states that "Sincronizar" cannot be displayed until synchronization verification has run. This makes verification a distinct state transition and prevents users from starting a sync based on stale or unknown comparison results.

**Alternatives considered**:

- Auto-run verification whenever a Kiro feature is rendered: rejected because it hides the user's explicit verification step and could produce surprising filesystem reads on large workspaces.
- Show "Sincronizar" disabled before verification: rejected because the requirement says the button cannot be displayed before verification.

## Decision: Store synchronization check state in runtime extension state

**Rationale**: Verification status is a derived view of current workspace files. Keeping it in memory avoids writing metadata into user repositories and makes stale checks easy to invalidate after file changes.

**Alternatives considered**:

- Persist verification state in a workspace file: rejected because it creates repository-facing artifacts unrelated to the user's specs.
- Recompute comparison on every tree refresh: rejected because the sync button state must reflect whether the user has explicitly run verification.

## Decision: Compare normalized spec content for equality

**Rationale**: The user requirement centers on "mesmas specs". A normalized content comparison supports stable equality checks across copied artifacts while avoiding implementation-specific metadata as the source of truth.

**Alternatives considered**:

- Compare file modification times: rejected because timestamps do not prove equivalent spec content.
- Compare all generated artifacts before marking synchronized: rejected for v1 because the requirement specifically calls out matching specs, while artifacts beyond specs are copied as part of synchronization.

## Decision: Synchronize by copying Kiro artifact sets to deterministic SpecKit and OpenCode destinations

**Rationale**: The sync action is described as cloning artifacts into folders that follow SpecKit and OpenCode conventions. Deterministic mapping allows tests to verify expected target folders and lets users find the resulting artifacts consistently.

**Alternatives considered**:

- Move Kiro artifacts: rejected because the source must remain intact.
- Prompt for destinations every time: rejected because it would make a routine sync slower and less predictable.

## Decision: Expose verify and sync as native VS Code tree commands

**Rationale**: The existing product surface is a native VS Code tree view with command nodes and context actions. Adding action nodes preserves consistency, supports disabled/running states, and avoids a separate custom webview solely for two actions.

**Alternatives considered**:

- Add a custom webview for sync controls: rejected because it adds UI complexity not required by the feature.
- Use only command palette entries: rejected because the requirement specifies a visible button relationship, with verification below synchronization.
