#!/usr/bin/env node

/**
 * PR Review Toolkit — Session Start Hook
 *
 * Injects plugin context on session start:
 * 1. Available commands and agents
 * 2. Detects if claude-workflow is installed for integration
 * 3. Detects current repository context
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

function getRepoContext() {
  try {
    const remote = execSync("gh repo view --json nameWithOwner --jq .nameWithOwner", {
      encoding: "utf-8",
      timeout: 5000,
    }).trim();
    return remote || null;
  } catch {
    return null;
  }
}

function detectClaudeWorkflow() {
  // Check common locations for claude-workflow plugin
  const indicators = [
    // Check if workflow commands are available (plugin installed)
    () => {
      try {
        const home = process.env.HOME || process.env.USERPROFILE || "";
        const pluginCache = path.join(home, ".claude", "plugins", "cache");
        if (fs.existsSync(pluginCache)) {
          const entries = fs.readdirSync(pluginCache);
          return entries.some((e) => e.includes("claude-workflow"));
        }
      } catch {}
      return false;
    },
    // Check for workflow.json in current project
    () => {
      try {
        const cwd = process.cwd();
        return fs.existsSync(path.join(cwd, ".claude", "workflow.json"));
      } catch {}
      return false;
    },
  ];

  return indicators.some((check) => check());
}

function main() {
  const repo = getRepoContext();
  const hasWorkflow = detectClaudeWorkflow();

  const context = [];
  context.push("---");
  context.push("name: pr-review-toolkit");
  context.push("description: PR Review Toolkit plugin context");
  context.push("---");
  context.push("");
  context.push("# PR Review Toolkit");
  context.push("");
  context.push("## Available Commands");
  context.push("| Command | Description |");
  context.push("|---------|-------------|");
  context.push("| /review-pr | Comprehensive multi-agent PR review |");
  context.push("| /list-prs | List PRs with rich filtering |");
  context.push("| /my-prs | Quick view of your authored PRs |");
  context.push("| /review-queue | PRs assigned to you for review |");
  context.push("| /pr-dashboard | Combined PR dashboard |");
  context.push("| /configure-team | Configure review agent teams |");
  context.push("");
  context.push("## Available Review Agents");
  context.push("| Agent | Focus |");
  context.push("|-------|-------|");
  context.push("| code-reviewer | Architecture, patterns, code quality, security |");
  context.push("| code-simplifier | Clarity, complexity, maintainability |");
  context.push("| pr-test-analyzer | Test coverage and quality |");
  context.push("| silent-failure-hunter | Silent failures, edge cases, error handling |");
  context.push("| type-design-analyzer | Type safety, API design, contracts |");
  context.push("| comment-analyzer | Existing discussion synthesis |");

  if (repo) {
    context.push("");
    context.push(`## Current Repository: ${repo}`);
  }

  if (hasWorkflow) {
    context.push("");
    context.push("## Claude Workflow Integration: ACTIVE");
    context.push("The claude-workflow plugin is detected. Extended review teams are available:");
    context.push("- `workflow-qa`: PR agents + QA reviewer");
    context.push("- `workflow-guardian`: PR agents + codebase guardian");
    context.push("- `workflow-full`: All agents from both plugins");
    context.push("Use `--workflow` flag with `/review-pr` to enable integration features.");
  }

  // Output as additional context for the session
  console.log(JSON.stringify({ additionalContext: context.join("\n") }));
}

main();
