# PR Review Toolkit — Project Rules

## Overview
This is a Claude Code CLI plugin that provides comprehensive GitHub pull request management:
listing, filtering, multi-agent parallel review, and integration with claude-workflow.

## Architecture
- `agents/` — Specialized review agent definitions (markdown with YAML front-matter)
- `commands/` — Slash command definitions invoked by users
- `hooks/` — PreToolUse and SessionStart hooks for context injection
- `prompts/` — Reference playbooks, templates, and integration guides
- `skills/` — Auto-loaded and user-invocable skills

## Conventions
- Agent definitions use markdown with YAML front-matter (`name`, `description`)
- Commands use markdown with YAML front-matter (`description`, optional `allowed-tools`)
- All GitHub CLI operations use `gh` (never raw `curl` to GitHub API)
- PR review output follows the structured feedback format in `prompts/reviewing-prs/REVIEW-CATEGORIES.md`
- When claude-workflow is detected, agents may leverage its QA and Guardian definitions

## Key Principles
1. Reviews are parallelized — each agent runs independently on its own focus area
2. Feedback is categorized: Strengths, Blockers, Needed Changes, Suggestions, Trivial
3. PR listing supports rich filtering and both table and interactive list output
4. Integration with claude-workflow is optional and auto-detected
