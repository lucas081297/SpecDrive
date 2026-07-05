# Feature Specification: Kiro Artifact Sync

**Feature Branch**: `002-kiro-artifact-sync`

**Created**: 2026-07-04

**Status**: Draft

**Input**: User description: "Vamos permitir buscar as specs e artefatos gerados pelo Kiro tambem. Caso seja gerado pelo Kiro, vamos ter um botao de 'Sincronizar'. Ele vai clonar os artefatos para pastas no padrao SpecKit e OpenCode. Se os artefatos estiverem iguais (mesmas specs) o botao deve ficar desabilitado escrito 'Sincronizado'. Caso ele nao tenha rodado a verificacao de sincronizacao, o botao nao podera ser exibido. Em baixo tera outro botao para o usuario verificar a sincronizacao dos artefatos. Durante a sincronizacao o botao ficara desabilitado e tera uma animacao de seta circulando nele."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover Kiro artifacts (Priority: P1)

A developer using a workspace with Kiro-generated specifications and artifacts can see those items alongside the other supported spec-driven formats, so they can inspect Kiro work without manually locating files.

**Why this priority**: Kiro artifact discovery is the foundation for every synchronization action in this feature.

**Independent Test**: Can be fully tested by opening a workspace containing Kiro-generated specs and artifacts and confirming that the feature view recognizes and presents them as Kiro-originated items.

**Acceptance Scenarios**:

1. **Given** a workspace contains Kiro-generated specs and related artifacts, **When** the developer opens or refreshes the spec manager, **Then** the Kiro specs and artifacts are listed with their Kiro origin clearly represented.
2. **Given** a workspace contains Kiro artifacts and artifacts from another supported format, **When** the developer views the workspace, **Then** Kiro artifacts remain distinguishable from the other format's artifacts.

---

### User Story 2 - Check synchronization state (Priority: P2)

A developer can explicitly verify whether Kiro artifacts match their synchronized SpecKit and OpenCode copies before any sync action is offered.

**Why this priority**: The user description requires that the sync button is unavailable until synchronization verification has been run.

**Independent Test**: Can be tested by using a Kiro-originated feature with no prior verification result and confirming that only the verification action is available, then running verification and observing the resulting status.

**Acceptance Scenarios**:

1. **Given** a Kiro-generated artifact set has not had synchronization checked, **When** the developer views its actions, **Then** the "Sincronizar" button is not displayed.
2. **Given** a Kiro-generated artifact set is visible, **When** the developer selects "Verificar sincronizacao", **Then** the system compares the Kiro artifacts with the corresponding SpecKit and OpenCode artifact sets and records the synchronization state.
3. **Given** verification finishes and all corresponding specs are equal, **When** the actions are shown, **Then** the sync action appears disabled with the label "Sincronizado".
4. **Given** verification finishes and at least one corresponding spec differs or is missing, **When** the actions are shown, **Then** the sync action is available with the label "Sincronizar".

---

### User Story 3 - Synchronize Kiro artifacts (Priority: P3)

A developer can synchronize Kiro-generated artifacts into the conventional SpecKit and OpenCode folder structures, with clear feedback while synchronization is running.

**Why this priority**: Synchronization converts Kiro output into the folder conventions expected by the rest of the workflow.

**Independent Test**: Can be tested by running synchronization on a verified out-of-sync Kiro artifact set and confirming that equivalent artifacts are created or updated in both target conventions.

**Acceptance Scenarios**:

1. **Given** verification shows a Kiro artifact set is out of sync, **When** the developer selects "Sincronizar", **Then** the artifacts are copied into the corresponding SpecKit and OpenCode folder structures.
2. **Given** synchronization is running, **When** the developer views the sync action, **Then** the sync button is disabled and shows a rotating arrow animation.
3. **Given** synchronization completes successfully, **When** the resulting artifacts are checked again, **Then** the action state reflects that the artifacts are synchronized.
4. **Given** synchronization fails, **When** the developer views the artifact set, **Then** the failure is visible and the developer can run verification again after resolving the issue.

---

### Edge Cases

- Kiro artifacts are present but the matching SpecKit or OpenCode destination folders do not exist yet.
- Kiro artifacts exist with the same feature name as an existing SpecKit or OpenCode feature but with different content.
- Verification cannot compare all artifacts because one or more files are missing, unreadable, or malformed.
- Synchronization is requested after verification, but source artifacts changed before the sync starts.
- Synchronization is interrupted after only one target convention has been updated.
- Two Kiro artifact sets map to the same target folder names.
- The workspace contains no Kiro-generated artifacts.
- Artifact paths contain spaces or non-English characters.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST detect Kiro-generated specs and related artifacts in the active workspace.
- **FR-002**: The system MUST identify Kiro-originated artifact sets separately from SpecKit, OpenCode, and other supported artifact sources.
- **FR-003**: The system MUST provide a user action to verify synchronization for each detected Kiro artifact set.
- **FR-004**: The system MUST withhold the "Sincronizar" button for a Kiro artifact set until synchronization verification has been completed for that set.
- **FR-005**: The system MUST compare Kiro specs against their corresponding synchronized SpecKit and OpenCode specs during verification.
- **FR-006**: The system MUST mark a Kiro artifact set as synchronized only when the corresponding specs are equal across the required destinations.
- **FR-007**: The system MUST show the sync action as disabled with the label "Sincronizado" when verification confirms that the corresponding specs are equal.
- **FR-008**: The system MUST show an enabled "Sincronizar" action when verification confirms that Kiro artifacts are missing from or different than the corresponding SpecKit or OpenCode artifacts.
- **FR-009**: The system MUST copy Kiro artifacts into folders that follow the SpecKit and OpenCode conventions when the developer starts synchronization.
- **FR-010**: The system MUST avoid changing Kiro source artifacts during synchronization.
- **FR-011**: The system MUST disable the sync button while synchronization is in progress.
- **FR-012**: The system MUST show a rotating arrow animation on the sync button while synchronization is in progress.
- **FR-013**: The system MUST provide a separate verification button below the synchronization action area for Kiro artifact sets.
- **FR-014**: The system MUST report verification and synchronization failures in a way that lets the developer understand which artifact set or destination needs attention.
- **FR-015**: The system MUST refresh the displayed synchronization state after verification or synchronization completes.
- **FR-016**: The system MUST prevent overlapping synchronization operations for the same Kiro artifact set.

### Key Entities *(include if feature involves data)*

- **Kiro Artifact Set**: A group of specs and related artifacts generated by Kiro for a single feature or unit of work.
- **Synchronized Artifact Set**: The copied representation of a Kiro artifact set in a target folder convention, such as SpecKit or OpenCode.
- **Synchronization Check**: The latest recorded comparison between Kiro specs and their corresponding target specs, including checked time, result, and any differences or missing destinations.
- **Synchronization Action State**: The user-visible state of the sync control, including hidden, enabled, disabled as synchronized, running, or failed.
- **Target Convention**: A supported destination folder standard that receives cloned Kiro artifacts.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Developers can identify Kiro-generated specs and artifacts in a supported workspace within 10 seconds of opening or refreshing the spec view.
- **SC-002**: The sync action is hidden in 100% of tested Kiro artifact sets where synchronization verification has not been run.
- **SC-003**: After verification, the displayed sync state matches the actual equality or difference of corresponding specs in at least 99% of tested cases.
- **SC-004**: Developers can start synchronization for an out-of-sync Kiro artifact set in no more than 2 interactions after verification completes.
- **SC-005**: During synchronization, the sync button becomes disabled and shows visible in-progress feedback within 1 second.
- **SC-006**: Successful synchronization produces corresponding SpecKit and OpenCode artifact folders for at least 95% of valid Kiro artifact sets without modifying the Kiro source artifacts.

## Assumptions

- Kiro-generated artifacts can be identified from local workspace files and folder conventions.
- "Mesmas specs" means the compared specification content is equivalent enough to be treated as synchronized by the product's existing artifact comparison rules.
- The first version synchronizes local workspace artifacts only and does not push changes to remote services.
- SpecKit and OpenCode folder conventions are already known or discoverable by the product.
- The verification button remains available for Kiro artifact sets even when the sync action is hidden, synchronized, or failed.
- Synchronization copies the relevant Kiro artifact set into both SpecKit and OpenCode conventions when those destinations are supported by the workspace.
