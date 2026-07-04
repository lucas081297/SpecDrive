const fs = require("node:fs");

const rawInput =
  process.env.CODEX_HOOK_PAYLOAD ||
  fs.readFileSync(0, "utf8");

if (!rawInput.trim()) {
  process.exit(0);
}

let payload;
try {
  payload = JSON.parse(rawInput);
} catch {
  payload = {};
}

function findCommandStrings(value, commands = []) {
  if (value == null) return commands;

  if (Array.isArray(value)) {
    for (const item of value) findCommandStrings(item, commands);
    return commands;
  }

  if (typeof value === "object") {
    for (const [key, nestedValue] of Object.entries(value)) {
      if ((key === "command" || key === "cmd") && typeof nestedValue === "string") {
        commands.push(nestedValue);
      } else {
        findCommandStrings(nestedValue, commands);
      }
    }
  }

  return commands;
}

const commands = findCommandStrings(payload);
commands.push(rawInput.replace(/\\"/g, '"'));

const commitPattern = /(^|[^A-Za-z0-9_-])git\s+commit(\s|$)/;
const messagePattern = /(?:^|\s)(?:-m|--message)(?:=|\s+)(['"])(?<message>.*?)\1/;
const conventionalPattern = /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([a-z0-9][a-z0-9._-]*\))?!?: [A-Za-z0-9]/;

for (const command of commands) {
  if (!commitPattern.test(command)) continue;

  const match = command.match(messagePattern);
  if (!match?.groups?.message) {
    console.error(`Codex commit policy blocked this command.

Use an explicit Conventional Commit message in English:
  git commit -m "feat: add spec explorer refresh command"`);
    process.exit(1);
  }

  const message = match.groups.message;
  if (!conventionalPattern.test(message)) {
    console.error(`Codex commit policy blocked this command.

Commit messages must use Conventional Commits in English:
  <type>(optional-scope): <English summary>

Allowed types:
  build, chore, ci, docs, feat, fix, perf, refactor, revert, style, test

Example:
  feat: add spec explorer refresh command`);
    process.exit(1);
  }

  if (/[^\x20-\x7E]/.test(message)) {
    console.error(`Codex commit policy blocked this command.

Write the commit summary in English using plain ASCII characters.`);
    process.exit(1);
  }
}

process.exit(0);
