# Detection Contract

## Purpose

Define how Kiro-generated artifacts are discovered and represented in the existing SpecDrive workspace model.

## Input

- Active VS Code workspace folders.
- Effective detection configuration.
- Local filesystem contents.

## Output

A detected project entry with:

- `format`: `kiro`
- `rootPath`: workspace or Kiro project root
- `markers`: Kiro files or folders that caused detection
- `features`: Kiro artifact sets represented as feature-like records
- `availableCommands`: verification and synchronization actions that apply to Kiro artifact sets

## Behavior Requirements

- Kiro detection runs beside SpecKit and OpenSpec detection during workspace refresh.
- Kiro-originated artifacts remain visibly identified as Kiro in the tree.
- A workspace with both Kiro and another supported format must preserve each detected source unless an actual ambiguity prevents safe mapping.
- A workspace with no Kiro artifacts must not create empty Kiro projects.
- Detection must handle paths with spaces and non-English characters.

## Error States

- If Kiro markers exist but required specs are missing, keep the project visible and mark artifact sets as incomplete or not verifiable.
- If two Kiro artifact sets map to the same destination, report a conflict before synchronization is offered.
- If files cannot be read, report verification failure without hiding the Kiro artifact set.
