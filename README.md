# PR Review Toolkit

A Claude Code CLI plugin for comprehensive GitHub pull request management — listing, filtering, multi-agent parallel review, and deep integration with [claude-workflow](https://github.com/ParkerM2/create-claude-workflow).

## What It Does

**PR Discovery & Management**
- List PRs with rich filtering — by author, reviewer, assignee, status, labels, base branch, and free-text search
- Multiple output formats: formatted tables, interactive multi-select lists, compact one-liners, or raw JSON
- Quick-access views: your authored PRs, your review queue (prioritized by urgency), and a combined dashboard
- Shortcut presets for common queries (`--mine`, `--needs-review`, `--stale`, `--ready`)

**Multi-Agent Parallel Review**
- Spawn specialized review agents simultaneously, each analyzing the PR from a different angle
- Six built-in agents with distinct expertise areas:

  | Agent | Focus |
  |-------|-------|
  | **code-reviewer** | Architecture, patterns, code quality, performance, security |
  | **code-simplifier** | Complexity reduction, readability, maintainability |
  | **pr-test-analyzer** | Test coverage gaps, test quality, CI status |
  | **silent-failure-hunter** | Swallowed errors, race conditions, data integrity |
  | **type-design-analyzer** | Type safety, API surface design, interface contracts |
  | **comment-analyzer** | PR discussion synthesis, unresolved threads, consensus |

- Compose agents into named teams with custom configurations
- Post combined review as a GitHub PR comment with structured severity ratings

**Structured Feedback**
- Every finding is categorized into exactly one severity level:
  - **Strengths** — what the PR does well (always included)
  - **Blockers** — must fix before merge (bugs, security, data loss)
  - **Needed Changes** — should fix (quality, conventions, error handling)
  - **Suggestions** — nice-to-have improvements
  - **Trivial** — minor nits, not worth blocking
- Agents reference specific files and line numbers
- Findings are deduplicated across agents in the synthesis step

**Claude Workflow Integration**
- Auto-detects when [claude-workflow](https://github.com/ParkerM2/create-claude-workflow) is installed
- Unlocks extended review teams that combine PR toolkit agents with workflow's QA reviewer and codebase guardian
- Architecture-aware reviews using the project's `ARCHITECTURE.md`
- QA checklist auto-fill and structural integrity checks (7-point guardian analysis)

## Installation

```bash
# If using a marketplace
/plugin marketplace add ParkerM2/pr-review-toolkit-marketplace
/plugin install pr-review-toolkit@ParkerM2-pr-review-toolkit-marketplace

# Or install directly from source
/plugin install-local /path/to/PR-Suite
```

## Commands

| Command | Description |
|---------|-------------|
| `/review-pr` | Multi-agent parallel PR review with team selection |
| `/list-prs` | List PRs with rich filtering and multiple output formats |
| `/my-prs` | Quick view of your authored PRs with merge readiness |
| `/review-queue` | PRs assigned to you for review, prioritized by urgency |
| `/pr-dashboard` | Combined dashboard — your PRs, review queue, repo stats |
| `/configure-team` | Create and manage named review agent team compositions |

## Review Teams

Pre-configured agent compositions (or create your own with `/configure-team`):

| Team | Agents | Use Case |
|------|--------|----------|
| `quick` | code-reviewer | Fast single-agent review for small PRs |
| `standard` | code-reviewer, code-simplifier, pr-test-analyzer, silent-failure-hunter | Balanced coverage (default) |
| `thorough` | All 6 agents | Maximum coverage for critical PRs |
| `workflow-qa` | code-reviewer, pr-test-analyzer + QA reviewer | With claude-workflow QA integration |
| `workflow-guardian` | code-reviewer, type-design-analyzer + codebase guardian | With structural integrity checks |
| `workflow-full` | All 6 + QA reviewer + codebase guardian | Full power from both plugins |

## Project Structure

```
PR-Suite/
├── .claude-plugin/
│   └── plugin.json              Plugin metadata
├── agents/
│   ├── code-reviewer.md         Architecture, patterns, quality, security
│   ├── code-simplifier.md       Clarity, complexity, maintainability
│   ├── comment-analyzer.md      PR discussion synthesis
│   ├── pr-test-analyzer.md      Test coverage and quality
│   ├── silent-failure-hunter.md Silent failures and edge cases
│   └── type-design-analyzer.md  Type safety and API design
├── commands/
│   ├── review-pr.md             Multi-agent review orchestration
│   ├── list-prs.md              PR listing with filters
│   ├── my-prs.md                Your authored PRs
│   ├── review-queue.md          Your review assignments
│   ├── pr-dashboard.md          Combined dashboard
│   └── configure-team.md        Team configuration
├── hooks/
│   ├── hooks.json               Hook definitions
│   └── session-start.js         Context injection and workflow detection
├── prompts/
│   └── reviewing-prs/
│       ├── README.md             Review playbook and lifecycle
│       ├── REVIEW-CATEGORIES.md  Feedback severity definitions
│       ├── AGENT-REVIEW-TEMPLATES.md  Agent spawn templates
│       └── WORKFLOW-INTEGRATION.md    Claude-workflow integration guide
├── skills/
│   └── using-pr-suite/
│       └── SKILL.md             Bootstrap skill for session context
├── CLAUDE.md                    Project conventions
├── README.md
└── LICENSE
```

## Configuration

Review teams are stored in `.claude/pr-review-teams.json` in your project:

```json
{
  "default_team": "standard",
  "teams": {
    "my-custom-team": {
      "agents": ["code-reviewer", "silent-failure-hunter"],
      "post_comment": true,
      "extra_instructions": "Focus on security and error handling."
    }
  },
  "workflow_integration": {
    "enabled": true,
    "auto_detect": true
  }
}
```

## Requirements

- [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code)
- [GitHub CLI](https://cli.github.com/) (`gh`) installed and authenticated
- Optional: [claude-workflow](https://github.com/ParkerM2/create-claude-workflow) plugin for extended review capabilities

## License

MIT
