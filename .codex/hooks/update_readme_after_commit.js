const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const repoRoot = path.resolve(__dirname, "..", "..");
const readmePath = path.join(repoRoot, "README.md");
const rawInput =
  process.env.CODEX_HOOK_PAYLOAD ||
  fs.readFileSync(0, "utf8");

function collectCommandStrings(value, commands = []) {
  if (value == null) return commands;

  if (Array.isArray(value)) {
    for (const item of value) collectCommandStrings(item, commands);
    return commands;
  }

  if (typeof value === "object") {
    for (const [key, nestedValue] of Object.entries(value)) {
      if ((key === "command" || key === "cmd") && typeof nestedValue === "string") {
        commands.push(nestedValue);
      } else {
        collectCommandStrings(nestedValue, commands);
      }
    }
  }

  return commands;
}

function didRunGitCommit() {
  let payload = {};
  try {
    payload = rawInput.trim() ? JSON.parse(rawInput) : {};
  } catch {
    payload = {};
  }

  const commands = collectCommandStrings(payload);
  commands.push(rawInput.replace(/\\"/g, '"'));
  return commands.some((command) => /(^|[^A-Za-z0-9_-])git\s+commit(\s|$)/.test(command));
}

function gitLog(format) {
  return execFileSync("git", ["log", "-1", `--pretty=format:${format}`], {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

function readChangedFiles() {
  const output = execFileSync("git", ["diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD"], {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();

  return output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function shouldSkipReadmeUpdate(commit) {
  const isReadmeSummaryCommit = commit.subject === "docs: update recent repository summary";
  const changedOnlyReadme = commit.files.length === 1 && commit.files[0] === "README.md";
  return isReadmeSummaryCommit || changedOnlyReadme;
}

function renderRecentUpdate(commit) {
  const changedFiles = commit.files.length
    ? commit.files.map((file) => `- \`${file}\``).join("\n")
    : "- No changed files reported";

  return `## Recent Repository Update

<!-- codex-readme-update:start -->
- Last commit: \`${commit.hash}\`
- Date: ${commit.date}
- Summary: ${commit.subject}

Changed files:

${changedFiles}
<!-- codex-readme-update:end -->`;
}

function upsertSection(content, section) {
  const markerPattern = /## Recent Repository Update\s*\r?\n\s*<!-- codex-readme-update:start -->[\s\S]*?<!-- codex-readme-update:end -->/;
  if (markerPattern.test(content)) {
    return content.replace(markerPattern, section);
  }

  const trimmed = content.trimEnd();
  return `${trimmed}\n\n${section}\n`;
}

if (!didRunGitCommit()) {
  process.exit(0);
}

let commit;
try {
  commit = {
    hash: gitLog("%h"),
    date: gitLog("%cs"),
    subject: gitLog("%s"),
    files: readChangedFiles(),
  };
} catch {
  process.exit(0);
}

if (shouldSkipReadmeUpdate(commit)) {
  process.exit(0);
}

const existingReadme = fs.existsSync(readmePath)
  ? fs.readFileSync(readmePath, "utf8")
  : "# SpecDrive\n\n";

const updatedReadme = upsertSection(existingReadme, renderRecentUpdate(commit));
if (updatedReadme !== existingReadme) {
  fs.writeFileSync(readmePath, updatedReadme, "utf8");
}
