# Configuration Contract

## Purpose

Define configurable settings needed to support default and non-standard SpecKit/OpenSpec installations.

## Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `specdrive.detection.enabledFormats` | string array | `["speckit", "openspec"]` | Project formats to detect |
| `specdrive.detection.includePatterns` | string array | Standard spec artifact locations | Additional paths to inspect |
| `specdrive.detection.excludePatterns` | string array | Common dependency/build folders | Paths ignored during detection |
| `specdrive.commands.speckit` | object | Built-in command labels/templates | SpecKit command configuration |
| `specdrive.commands.openspec` | object | Built-in command labels/templates | OpenSpec command configuration |
| `specdrive.commands.confirmConcurrentRuns` | boolean | `true` | Require confirmation for overlapping same-feature commands |
| `specdrive.refresh.autoRefresh` | boolean | `true` | Refresh tree on recognized file changes |

## Validation Rules

- Unknown formats in `enabledFormats` are ignored and surfaced as configuration warnings.
- Empty command templates make related commands unavailable rather than failing at runtime.
- Exclude patterns take precedence over include patterns.
- Configuration changes trigger a project re-detection and tree refresh.
