# Tree Action Contract

## Purpose

Define how Kiro synchronization actions appear in the existing SpecDrive visual tree.

## Kiro Artifact Set Action Area

```text
Kiro Artifact Set
|-- Status
|-- Specifications
|-- Related Artifacts
|-- [Sync Action State]
`-- Verificar sincronizacao
```

## Action States

| Verification State | Sync Action Visibility | Sync Label | Sync Enabled | Progress Indicator |
|--------------------|------------------------|------------|--------------|--------------------|
| Not checked | Hidden | N/A | N/A | None |
| Checking | Hidden | N/A | N/A | Verification progress |
| Synchronized | Visible | Sincronizado | No | None |
| Out of sync | Visible | Sincronizar | Yes | None |
| Missing target | Visible | Sincronizar | Yes | None |
| Synchronizing | Visible | Sincronizar | No | Rotating arrow |
| Failed | Visible when verification completed | Sincronizar | Yes when retry is allowed | Failure message |

## Behavior Requirements

- `Verificar sincronizacao` appears below the synchronization action area for Kiro artifact sets.
- If verification has not completed, no sync button/action node is displayed.
- If verification confirms equality, the sync action is disabled and labeled `Sincronizado`.
- If verification finds differences or missing targets, the sync action is enabled and labeled `Sincronizar`.
- During synchronization, the sync action is disabled and shows a rotating arrow animation.
- After verification or synchronization completes, the tree refreshes without losing the selected Kiro artifact set when possible.

## Accessibility and Feedback

- Disabled action states must include a tooltip or description explaining why the action is unavailable.
- Running states must have visible progress feedback beyond text changes.
- Failure states must name the affected artifact set or destination.
