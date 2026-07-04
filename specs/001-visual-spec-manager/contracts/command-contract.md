# Workflow Command Contract

## Purpose

Define how SpecKit and OpenSpec workflow commands are represented and executed from the visual manager.

## Command Descriptor

| Field | Required | Description |
|-------|----------|-------------|
| `id` | Yes | Stable extension command identifier |
| `label` | Yes | Human-readable command label |
| `format` | Yes | Supported project format: `speckit`, `openspec`, or `any` |
| `scope` | Yes | Required context: workspace, project, feature, or artifact |
| `commandLine` | Yes | Configurable executable plus arguments template |
| `workingDirectory` | Yes | Workspace or project directory used for execution |
| `requiresConfirmation` | No | Whether execution should ask before starting |

## Execution Inputs

- Workspace folder path.
- Project root path.
- Feature identifier and feature path when command scope requires it.
- Artifact path when command scope requires it.
- Effective command configuration.

## Execution Outputs

- Running state visible to the user.
- Terminal or output channel containing command stdout and stderr.
- Final status: succeeded, failed, canceled, or unavailable.
- Refresh request for affected project or feature after completion.

## Required Safeguards

- If a command executable is unavailable, show an unavailable state and do not start execution.
- If another command is running for the same feature, require confirmation before starting a second one.
- If project format is ambiguous, block format-specific commands until the developer resolves the format.
- Commands must run only after explicit developer action.

## Initial Command Categories

- Specify or initialize a feature.
- Clarify or validate a specification.
- Generate or update a plan.
- Generate or update tasks.
- Analyze consistency or quality.
- Run implementation workflow.
