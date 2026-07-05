# SpecDrive

SpecDrive is a native VS Code extension for visually managing SpecKit, OpenSpec, and Kiro artifacts. It uses VS Code extension development capabilities only: tree views, commands, menus, configuration, output channels, terminals, file watchers, and editor APIs.

No Angular, React, Vue, Svelte, custom webview application runtime, or frontend framework is required.

## Features

- Detects SpecKit, OpenSpec, and Kiro workspaces from local project markers.
- Groups specifications, plans, tasks, checklists, contracts, research notes, data models, and quickstarts by feature.
- Opens recognized artifacts directly from the SpecDrive tree.
- Shows missing, incomplete, ready, changed, or unknown status based on local artifacts and checklist completion.
- Refreshes manually or when recognized artifact files change.
- Runs configured SpecKit/OpenSpec workflow commands from feature context.
- Captures workflow stdout/stderr and reports command success or failure in the SpecDrive output channel.
- Shows Kiro synchronization actions only after explicit verification.
- Copies verified out-of-sync Kiro artifacts into SpecKit and OpenCode folder conventions without modifying Kiro source files.

## Extension Commands

- `SpecDrive: Refresh`
- `SpecDrive: Open Artifact`
- `SpecDrive: Run Workflow Command`
- `SpecDrive: Verificar sincronizacao`
- `SpecDrive: Sincronizar`
- `SpecDrive: Configure Commands`

## Configuration

- `specdrive.detection.enabledFormats`: enabled project formats, defaults to `["speckit", "openspec", "kiro"]`.
- `specdrive.detection.includePatterns`: additional workspace-relative paths to inspect.
- `specdrive.detection.excludePatterns`: paths ignored during detection.
- `specdrive.commands.speckit`: SpecKit command template overrides.
- `specdrive.commands.openspec`: OpenSpec command template overrides.
- `specdrive.commands.kiro`: Kiro synchronization command template overrides.
- `specdrive.commands.confirmConcurrentRuns`: asks before starting a second command for the same feature.
- `specdrive.refresh.autoRefresh`: refreshes the tree when recognized files change.

## Development

1. Install dependencies with `npm install`.
2. Run `npm run compile`.
3. Press F5 in VS Code with the "Run SpecDrive Extension" launch configuration.
4. Open a workspace that contains SpecKit, OpenSpec, or Kiro artifacts.

## Kiro Synchronization Workflow

Kiro artifact sets appear in the SpecDrive tree when `.kiro/specs/<feature>/` or `kiro/specs/<feature>/` folders are present. The sync action is hidden until the user runs `Verificar sincronizacao`.

After verification:

- `Sincronizado` appears disabled when Kiro, SpecKit, and OpenCode specs match.
- `Sincronizar` appears enabled when target specs are missing or different.
- During synchronization, the sync action is disabled and shows running feedback.

## Tests

- `npm run compile`
- `npm run test:unit`
- `node --test dist/test/integration/*.test.js`

## Validation

The implementation follows the scenarios in `specs/001-visual-spec-manager/quickstart.md`.

Current validation results:

- `npm run compile`: pass
- `npm run test:unit`: pass, 28 tests
- `node --test dist/test/integration/*.test.js`: pass, 8 tests

Quickstart coverage:

- Scenario 0: package manifest and source use native VS Code contribution points and APIs only.
- Scenario 1 and 2: SpecKit and OpenSpec fixtures are detected by unit tests.
- Scenario 3: missing and incomplete artifact fixtures are covered by status tests.
- Scenario 4 and 5: command resolution and unavailable command behavior are covered by command tests.

## Recent Repository Update

<!-- codex-readme-update:start -->
- Last commit: `17fb96e`
- Date: 2026-07-04
- Summary: feat(kiro): add artifact synchronization

Changed files:

- `.specify/feature.json`
- `README.md`
- `package.json`
- `specs/002-kiro-artifact-sync/checklists/requirements.md`
- `specs/002-kiro-artifact-sync/contracts/detection-contract.md`
- `specs/002-kiro-artifact-sync/contracts/sync-command-contract.md`
- `specs/002-kiro-artifact-sync/contracts/tree-action-contract.md`
- `specs/002-kiro-artifact-sync/data-model.md`
- `specs/002-kiro-artifact-sync/plan.md`
- `specs/002-kiro-artifact-sync/quickstart.md`
- `specs/002-kiro-artifact-sync/research.md`
- `specs/002-kiro-artifact-sync/spec.md`
- `specs/002-kiro-artifact-sync/tasks.md`
- `src/commands/commandRegistry.ts`
- `src/commands/syncArtifactsCommand.ts`
- `src/commands/verifySyncCommand.ts`
- `src/config/extensionConfig.ts`
- `src/detection/kiroDetector.ts`
- `src/detection/projectDetector.ts`
- `src/extension.ts`
- `src/model/artifact.ts`
- `src/model/feature.ts`
- `src/model/project.ts`
- `src/model/sync.ts`
- `src/model/workflowCommand.ts`
- `src/sync/artifactComparer.ts`
- `src/sync/artifactMapper.ts`
- `src/sync/kiroSyncService.ts`
- `src/tree/specTreeDataProvider.ts`
- `src/tree/treeItems.ts`
- `src/watchers/artifactWatcher.ts`
- `test/fixtures/kiro-basic/.kiro/specs/add-login/design.md`
- `test/fixtures/kiro-basic/.kiro/specs/add-login/requirements.md`
- `test/fixtures/kiro-basic/.kiro/specs/add-login/spec.md`
- `test/fixtures/kiro-basic/.kiro/specs/add-login/tasks.md`
- `test/fixtures/kiro-missing-targets/.kiro/specs/add-login/requirements.md`
- `test/fixtures/kiro-missing-targets/.kiro/specs/add-login/spec.md`
- `test/fixtures/kiro-out-of-sync/.kiro/specs/add-login/requirements.md`
- `test/fixtures/kiro-out-of-sync/.kiro/specs/add-login/spec.md`
- `test/fixtures/kiro-out-of-sync/opencode/features/add-login/spec.md`
- `test/fixtures/kiro-out-of-sync/specs/add-login/spec.md`
- `test/fixtures/kiro-synced/.kiro/specs/add-login/requirements.md`
- `test/fixtures/kiro-synced/.kiro/specs/add-login/spec.md`
- `test/fixtures/kiro-synced/opencode/features/add-login/spec.md`
- `test/fixtures/kiro-synced/specs/add-login/spec.md`
- `test/integration/kiroSyncCommands.test.ts`
- `test/integration/kiroTreeActions.test.ts`
- `test/integration/treeView.test.ts`
- `test/unit/artifactComparer.test.ts`
- `test/unit/artifactMapper.test.ts`
- `test/unit/kiroDetector.test.ts`
- `test/unit/kiroSyncService.test.ts`
- `test/unit/syncActionState.test.ts`
<!-- codex-readme-update:end -->
