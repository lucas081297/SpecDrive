---
name: speckit-task-commit
description: Verify whether a SpecKit/SDD task was completed, update only README.md when needed, and commit related existing changes. Use when Codex finishes or reviews a checkbox task from specs/**/tasks.md, needs to decide if the task executed successfully, or the user asks to commit only after checking task completion.
---

# SpecKit Task Commit

Use this workflow after a SpecKit/SDD task appears to be finished. This skill may edit `README.md` only; do not edit source code, specs, task checkboxes, config, tests, or other project files while using this skill.

## Verification Workflow

1. Identify the active feature and task in `specs/**/tasks.md`.
2. Inspect the requested task, related spec/plan artifacts, and current `git status --short`.
3. Check whether the existing working tree changes satisfy the task.
4. Run the most relevant validation command that can verify the task outcome.
5. Decide one of these states:
   - `completed`: implementation exists and validation passes.
   - `not completed`: implementation is missing, incomplete, or validation fails.
   - `unknown`: the task cannot be verified with available evidence.
6. If state is `completed`, update `README.md` only when task behavior, setup, commands, validation, or user workflow changed.
7. If state is `completed`, stage only the already-existing task-related files plus `README.md` if it was updated, then commit.
8. After the commit, check `git status --short` because the repository post-commit hook may update `README.md`.
9. If the only remaining change is the post-commit `README.md` update, stage and commit it immediately with `docs: update recent repository summary`.
10. If other files remain changed after the commit, do not include them in the README follow-up commit unless they were already verified as task-related.
11. If state is `not completed` or `unknown`, do not commit; report what is missing or what evidence is needed.

## File Modification Rules

- `README.md` is the only file this skill may create or edit.
- Do not change `specs/**/tasks.md` checkboxes.
- Do not edit source code, tests, package files, generated artifacts, specs, plans, or configuration.
- Do not fix failing tests as part of this skill; report the failure instead.
- Do not include unrelated working tree changes in the commit.

## README Rules

- Update `README.md` only with factual information from the completed task.
- Keep README changes concise and user-facing.
- Document new setup steps, commands, behavior, validation, or workflow changes when relevant.
- If README does not need changes, leave it untouched and say so.

## Commit Rules

- Commit only when the task is verified as `completed`.
- Use one commit per verified task unless the user explicitly requests batching.
- If the repo hook changes only `README.md` after that commit, create a second commit for the README hook update without asking again.
- Use Conventional Commits in English: `<type>(optional-scope): <summary>`.
- Prefer `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, or `build` according to the existing diff.
- Keep commit messages ASCII-only.

## Dirty Worktree Handling

- If unrelated files are present, leave them unstaged and mention them.
- If a non-README file needs changes before the task can be completed, do not modify it under this skill; report `not completed`.
- If a file contains both task-related and unrelated edits, do not commit that file; ask the user how to split or proceed.
- If the Git index cannot be updated due to sandbox restrictions, request escalation for the specific Git command.

## Final Response

Include:

- Task verification state: `completed`, `not completed`, or `unknown`.
- Whether `README.md` was updated.
- Evidence used to decide the state.
- Validation command(s) and result.
- Commit hash and subject, only if a commit was created.
- Remaining uncommitted files, if any.
