# Data Model: Visual Spec Manager

## Workspace

Represents the open VS Code workspace scope being inspected.

**Fields**

- `id`: Stable identifier derived from workspace folder URI.
- `folders`: Workspace folder paths included in detection.
- `projects`: Detected spec-driven projects.
- `configuration`: Effective extension settings for detection and command execution.

**Validation Rules**

- A workspace must contain at least one folder before project detection can run.
- Paths must be handled as URIs or absolute filesystem paths without assuming ASCII-only names.

## Spec Project

Represents a detected SpecKit or OpenSpec project root.

**Fields**

- `rootPath`: Project root path.
- `format`: `speckit`, `openspec`, or `unknown`.
- `markers`: Files or folders that caused detection.
- `features`: Feature records discovered under the project.
- `availableCommands`: Workflow commands available for the project format.

**Validation Rules**

- A project must have at least one recognized marker to be considered detected.
- If conflicting markers exist, the project must expose the ambiguity instead of silently selecting a destructive workflow.

## Feature

Represents a spec-driven unit of work.

**Fields**

- `id`: Stable feature identifier from directory name or OpenSpec change identifier.
- `name`: Human-readable display name.
- `projectRoot`: Owning project root.
- `format`: Inherited or resolved project format.
- `artifacts`: Recognized artifacts associated with the feature.
- `status`: Derived readiness state.
- `nextActions`: Suggested workflow commands or missing artifacts.

**Validation Rules**

- A feature must belong to exactly one detected project.
- Feature status must be recomputed after relevant artifact changes.

## Artifact

Represents a file or folder produced or maintained by the workflow.

**Fields**

- `id`: Stable identifier within the feature.
- `kind`: `spec`, `plan`, `tasks`, `checklist`, `contract`, `research`, `data-model`, `quickstart`, `other`.
- `path`: Filesystem path.
- `exists`: Whether the artifact currently exists.
- `completion`: Optional checklist-derived completion data.
- `lastChanged`: Best-effort file modification time.

**Validation Rules**

- Existing artifacts must open directly from the tree.
- Missing expected artifacts may appear as status indicators but must not be opened as files.

## Artifact Status

Represents derived readiness information.

**Fields**

- `state`: `missing`, `incomplete`, `ready`, `changed`, or `unknown`.
- `source`: Artifact or checklist that produced the state.
- `message`: Developer-facing status summary.
- `severity`: Informational, warning, or error.

**Validation Rules**

- Status must be derived from observable workspace state.
- Status must not claim a feature is ready when required checklist items are incomplete.

## Workflow Command

Represents a runnable action associated with a project, feature, or artifact.

**Fields**

- `id`: Stable command identifier.
- `label`: Display label.
- `format`: Supported project format.
- `scope`: Workspace, project, feature, or artifact.
- `commandLine`: Configured executable and arguments template.
- `requiresFeature`: Whether a selected feature is required.
- `runState`: Idle, running, succeeded, failed, or canceled.
- `lastOutput`: Link or reference to the latest visible output.

**Validation Rules**

- Commands requiring a feature cannot run without a resolved feature context.
- Commands must expose progress and final status.
- A second command against the same feature requires confirmation when another command is already running.

## State Transitions

```text
Workspace opened -> Detecting projects -> Projects detected -> Tree rendered
Tree rendered -> File change observed -> Status refreshing -> Tree rendered
Command idle -> Command running -> Command succeeded -> Status refreshing
Command idle -> Command running -> Command failed -> Output available
Command running -> Second same-feature command requested -> Confirmation required
```
