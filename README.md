# SpecDrive

SpecDrive is a native VS Code extension for visually managing SpecKit and OpenSpec artifacts. It uses VS Code extension development capabilities only: tree views, commands, menus, configuration, output channels, terminals, file watchers, and editor APIs.

No Angular, React, Vue, Svelte, custom webview application runtime, or frontend framework is required.

## Features

- Detects SpecKit and OpenSpec workspaces from local project markers.
- Groups specifications, plans, tasks, checklists, contracts, research notes, data models, and quickstarts by feature.
- Opens recognized artifacts directly from the SpecDrive tree.
- Shows missing, incomplete, ready, changed, or unknown status based on local artifacts and checklist completion.
- Refreshes manually or when recognized artifact files change.
- Runs configured SpecKit/OpenSpec workflow commands from feature context.
- Captures workflow stdout/stderr and reports command success or failure in the SpecDrive output channel.

## Extension Commands

- `SpecDrive: Refresh`
- `SpecDrive: Open Artifact`
- `SpecDrive: Run Workflow Command`
- `SpecDrive: Configure Commands`

## Configuration

- `specdrive.detection.enabledFormats`: enabled project formats, defaults to `["speckit", "openspec"]`.
- `specdrive.detection.includePatterns`: additional workspace-relative paths to inspect.
- `specdrive.detection.excludePatterns`: paths ignored during detection.
- `specdrive.commands.speckit`: SpecKit command template overrides.
- `specdrive.commands.openspec`: OpenSpec command template overrides.
- `specdrive.commands.confirmConcurrentRuns`: asks before starting a second command for the same feature.
- `specdrive.refresh.autoRefresh`: refreshes the tree when recognized files change.

## Development

1. Install dependencies with `npm install`.
2. Run `npm run compile`.
3. Press F5 in VS Code with the "Run SpecDrive Extension" launch configuration.
4. Open a workspace that contains SpecKit or OpenSpec artifacts.

## Tests

- `npm run compile`
- `npm run test:unit`
- `node --test dist/test/integration/*.test.js`

## Validation

The implementation follows the scenarios in `specs/001-visual-spec-manager/quickstart.md`.

Current validation results:

- `npm run compile`: pass
- `npm run test:unit`: pass, 13 tests
- `node --test dist/test/integration/*.test.js`: pass, 5 tests

Quickstart coverage:

- Scenario 0: package manifest and source use native VS Code contribution points and APIs only.
- Scenario 1 and 2: SpecKit and OpenSpec fixtures are detected by unit tests.
- Scenario 3: missing and incomplete artifact fixtures are covered by status tests.
- Scenario 4 and 5: command resolution and unavailable command behavior are covered by command tests.
