# Feature Specification: Visual Spec Manager

**Feature Branch**: `001-visual-spec-manager`

**Created**: 2026-07-04

**Status**: Draft

**Input**: User description: "Create a VS Code extension to manage specifications and generated artifacts from Spec-Driven Development more visually, supporting SpecKit or OpenSpec, and execute related commands."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse specification workspace visually (Priority: P1)

A developer working in a spec-driven repository can open a dedicated VS Code view that groups active specifications, plans, tasks, contracts, checklists, and related artifacts by feature, making the current state of the work understandable without manually searching through folders.

**Why this priority**: Visual navigation is the core value of the extension and enables all later actions.

**Independent Test**: Can be fully tested by opening a supported workspace with at least one feature specification and confirming that the view shows each feature and its recognized artifacts in a structured hierarchy.

**Acceptance Scenarios**:

1. **Given** a workspace containing SpecKit-style feature folders, **When** the developer opens the extension view, **Then** each feature appears with its spec, plan, task list, contracts, checklists, and design artifacts grouped under it.
2. **Given** a workspace containing OpenSpec-style artifacts, **When** the developer opens the extension view, **Then** the extension identifies the project format and presents the available artifacts without requiring manual configuration.
3. **Given** an artifact exists on disk, **When** the developer selects it from the visual view, **Then** the artifact opens in the editor.

---

### User Story 2 - Understand artifact status at a glance (Priority: P2)

A developer can see whether important artifacts are missing, outdated, incomplete, or ready, so they know the next useful action in the spec-driven workflow.

**Why this priority**: Status visibility reduces confusion and helps developers move through specification, planning, tasking, and implementation phases.

**Independent Test**: Can be tested by using workspaces with complete and incomplete feature folders and verifying that status labels and warnings match the files present and their checklist state.

**Acceptance Scenarios**:

1. **Given** a feature has a specification but no plan, **When** the visual view renders the feature, **Then** it highlights planning as the next likely step.
2. **Given** a checklist contains unchecked required items, **When** the developer views the feature status, **Then** the feature is shown as incomplete with a clear indication of the checklist source.
3. **Given** expected artifacts are all present and complete, **When** the developer views the feature, **Then** the feature is marked ready for its next workflow phase.

---

### User Story 3 - Execute related workflow commands (Priority: P3)

A developer can run relevant SpecKit or OpenSpec commands from the visual view, choosing commands in context of the selected feature or artifact and seeing the command result inside VS Code.

**Why this priority**: Command execution turns the visual manager into an operational workflow surface instead of a passive file browser.

**Independent Test**: Can be tested by selecting a feature and running a supported workflow command, then confirming the command starts with the expected context and the developer can inspect success or failure output.

**Acceptance Scenarios**:

1. **Given** a supported feature is selected, **When** the developer runs a specification, planning, task generation, analysis, or implementation command, **Then** the command executes in the workspace context for that feature.
2. **Given** a command fails, **When** execution completes, **Then** the developer sees the failure status and output without losing the selected feature context.
3. **Given** a command creates or updates artifacts, **When** execution completes successfully, **Then** the visual view refreshes to show the updated artifact state.

---

### Edge Cases

- The workspace contains both SpecKit and OpenSpec markers.
- The workspace does not contain any recognized spec-driven project structure.
- A feature folder contains partial or malformed artifacts.
- A command is unavailable because the related tool is not installed or not configured.
- A command is already running when the developer starts another command.
- Artifact paths include spaces or non-English characters.
- Generated artifacts change outside VS Code while the extension is open.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The extension MUST detect supported spec-driven project structures in the active workspace.
- **FR-002**: The extension MUST distinguish between SpecKit and OpenSpec project formats when enough markers are present.
- **FR-003**: Developers MUST be able to browse features and their artifacts in a dedicated visual hierarchy.
- **FR-004**: The visual hierarchy MUST include specifications, plans, task lists, checklists, contracts, research notes, data models, and quickstart guides when present.
- **FR-005**: Developers MUST be able to open any recognized artifact directly from the visual hierarchy.
- **FR-006**: The extension MUST show per-feature status based on recognized artifact presence and checklist completion.
- **FR-007**: The extension MUST identify missing expected artifacts for the current workflow stage.
- **FR-008**: Developers MUST be able to refresh project detection and artifact status on demand.
- **FR-009**: The extension MUST update the visual hierarchy when recognized artifacts are created, changed, renamed, or deleted.
- **FR-010**: Developers MUST be able to run supported SpecKit or OpenSpec workflow commands from the selected feature or artifact context.
- **FR-011**: The extension MUST show command progress, success, failure, and output in a developer-accessible location.
- **FR-012**: The extension MUST prevent accidental overlapping command runs against the same feature unless the developer explicitly confirms the second run.
- **FR-013**: The extension MUST provide a clear empty state when no supported project structure is found.
- **FR-014**: The extension MUST preserve developer trust by never modifying specification artifacts except through explicit user-triggered workflow commands.
- **FR-015**: The extension MUST support workspaces containing multiple features.
- **FR-016**: The extension MUST provide configuration for command names or paths when defaults are not available.

### Key Entities *(include if feature involves data)*

- **Workspace**: The open folder or folders being inspected for spec-driven project structures; includes detected project formats and configuration state.
- **Spec Project**: A detected SpecKit or OpenSpec project root with format, marker files, workflow commands, and artifact conventions.
- **Feature**: A unit of spec-driven work containing or referencing related artifacts and workflow status.
- **Artifact**: A file or folder generated or maintained by the spec-driven workflow, such as a specification, plan, checklist, contract, or task list.
- **Workflow Command**: A runnable action associated with a tool and feature context, including command label, availability, status, and execution output.
- **Artifact Status**: Derived readiness information for a feature or artifact, including missing, incomplete, ready, changed, or unknown states.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Developers can locate and open a known specification artifact in under 10 seconds from opening the workspace.
- **SC-002**: The extension correctly identifies supported project format and feature artifacts in at least 95% of valid sample workspaces.
- **SC-003**: Developers can determine the next missing workflow artifact for a feature without reading folder contents manually in at least 90% of tested cases.
- **SC-004**: A supported workflow command can be started from the selected feature context in under 3 interactions.
- **SC-005**: After command completion or external file changes, the visual status refreshes within 5 seconds.
- **SC-006**: At least 85% of beta users report that the visual view makes spec-driven workflow state easier to understand than folder navigation alone.

## Assumptions

- The initial audience is developers already using VS Code and at least one supported spec-driven workflow.
- SpecKit and OpenSpec conventions can be detected from workspace files and folders without requiring online services.
- The first version focuses on local workspace management and command execution, not cloud synchronization or team dashboards.
- Command execution uses the developer's local environment and installed workflow tools.
- The extension may provide sensible defaults while allowing command configuration for non-standard installations.
- Visual management includes tree views, status indicators, and command entry points rather than a full custom project management application.
