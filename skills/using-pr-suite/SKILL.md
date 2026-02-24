---
name: using-pr-suite
description: Use when starting any conversation in a project with pr-review-toolkit installed — establishes available commands, agents, and review capabilities
---

# PR Review Toolkit

GitHub pull request management and multi-agent code review for Claude Code.

## Commands

| Command | Description |
|---------|-------------|
| /review-pr | Comprehensive multi-agent PR review with parallel agent dispatch |
| /list-prs | List PRs with rich filtering — by author, reviewer, status, labels, and more |
| /my-prs | Quick view of your authored PRs with status summary |
| /review-queue | PRs assigned to you for review, prioritized by urgency |
| /pr-dashboard | Combined dashboard — your PRs, review queue, and repo-wide stats |
| /configure-team | Create and manage named review agent team configurations |

## Review Agents

Six specialized agents that can be composed into review teams:

| Agent | Focus Area |
|-------|------------|
| code-reviewer | Architecture, design patterns, code quality, performance, security |
| code-simplifier | Complexity reduction, readability, maintainability, idiomatic code |
| comment-analyzer | PR discussion synthesis, unresolved threads, reviewer consensus |
| pr-test-analyzer | Test coverage gaps, test quality, CI status, missing test cases |
| silent-failure-hunter | Swallowed errors, missing validations, race conditions, data integrity |
| type-design-analyzer | Type safety, API surface design, interface contracts, breaking changes |

## Review Teams

Pre-configured agent compositions:

- **quick**: code-reviewer only — fast single-agent review
- **standard** (default): code-reviewer + code-simplifier + pr-test-analyzer + silent-failure-hunter
- **thorough**: all 6 agents for maximum coverage

## Feedback Categories

All review output is structured into:
- **Strengths**: What the PR does well
- **Blockers**: Must-fix before merge (bugs, security, data loss)
- **Needed Changes**: Should-fix (quality, conventions, error handling)
- **Suggestions**: Nice-to-have improvements
- **Trivial**: Minor nits not worth blocking merge

## Claude Workflow Integration

When the claude-workflow plugin is also installed, additional capabilities unlock:
- **workflow-qa** team: PR agents + QA reviewer with checklist templates
- **workflow-guardian** team: PR agents + codebase guardian structural checks
- **workflow-full** team: All agents from both plugins
- Architecture-aware reviews using the project's `docs/ARCHITECTURE.md`
- QA checklist auto-fill for structured assessment
