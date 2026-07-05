# Quickstart: Kiro Artifact Sync

## Prerequisites

- Install project dependencies with `npm install` if they are not already present.
- Use VS Code 1.90 or newer.
- Open this repository as the workspace.

## Validation Scenario 1: Kiro Artifacts Are Detected

1. Create or use a fixture workspace containing Kiro-generated specs and related artifacts.
2. Run `npm run compile`.
3. Run the unit test suite for Kiro detection.
4. Open the extension view with the fixture workspace.

**Expected outcome**: Kiro artifact sets appear in the SpecDrive tree and are visibly identified as Kiro-originated.

## Validation Scenario 2: Sync Button Is Hidden Before Verification

1. Open a Kiro fixture that has not had synchronization verification run in the current session.
2. Inspect the Kiro artifact set action area.

**Expected outcome**: `Verificar sincronizacao` is available and `Sincronizar` is not displayed.

## Validation Scenario 3: Synchronized State

1. Use a fixture where the Kiro source spec and target SpecKit/OpenCode specs have equivalent content.
2. Run `Verificar sincronizacao` for the Kiro artifact set.

**Expected outcome**: The sync action appears disabled with the label `Sincronizado`.

## Validation Scenario 4: Out-of-Sync State

1. Use a fixture where the Kiro source spec differs from at least one target spec or the target spec is missing.
2. Run `Verificar sincronizacao` for the Kiro artifact set.

**Expected outcome**: The sync action appears enabled with the label `Sincronizar`.

## Validation Scenario 5: Synchronization Copies Artifacts

1. Start from an out-of-sync Kiro fixture.
2. Run `Verificar sincronizacao`.
3. Run `Sincronizar`.
4. Verify the target SpecKit and OpenCode folders.

**Expected outcome**: Kiro artifacts are copied into the expected target folder conventions, the Kiro source files are unchanged, and a subsequent verification reports synchronized.

## Validation Scenario 6: Running Feedback and Concurrency

1. Start synchronization for a Kiro artifact set.
2. Attempt to start synchronization again for the same artifact set before the first run completes.

**Expected outcome**: The sync action is disabled, shows rotating arrow feedback, and no overlapping synchronization starts for the same artifact set.

## Suggested Commands

```powershell
npm run compile
npm run test:unit
```

Run VS Code integration tests for Kiro tree actions and sync commands after those tests are added in the implementation phase.
