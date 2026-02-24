# Claude Workflow Integration Guide

How the PR Review Toolkit integrates with the claude-workflow plugin for enhanced reviews.

## Detection

Integration is auto-detected at session start by the `session-start.js` hook. It checks for:
1. `claude-workflow` in the plugin cache (`~/.claude/plugins/cache/`)
2. `.claude/workflow.json` in the current project

When detected, extended review teams and architecture-aware features become available.

## Extended Agent Teams

### `workflow-qa`
Combines PR Review Toolkit agents with claude-workflow's QA reviewer.

**Agent composition:**
- `code-reviewer` (PR toolkit) — code quality and patterns
- `pr-test-analyzer` (PR toolkit) — test coverage assessment
- `qa-reviewer` (claude-workflow) — structured QA checklist, automated checks

**What QA reviewer adds:**
- Runs project's lint, typecheck, test, and build commands
- Fills QA checklist using auto-fill rules from `QA-CHECKLIST-AUTO-FILL-RULES.md`
- Verifies acceptance criteria if defined in the PR description
- Updates documentation on PASS

### `workflow-guardian`
Includes codebase guardian structural checks alongside code review.

**Agent composition:**
- `code-reviewer` (PR toolkit) — code quality and patterns
- `type-design-analyzer` (PR toolkit) — type safety and API design
- `codebase-guardian` (claude-workflow) — 7-point structural integrity check

**What codebase guardian adds:**
1. File placement — directories follow project conventions
2. Module completeness — exports, barrel files intact
3. Cross-module consistency — type contracts aligned
4. Dependency direction — no circular deps, layering rules respected
5. Naming conventions — file and symbol naming consistent
6. Documentation coherence — architecture docs match code reality
7. Build & test verification — full compile and test on the PR branch

### `workflow-full`
Maximum coverage using all agents from both plugins.

**Agent composition:**
All 6 PR toolkit agents + qa-reviewer + codebase-guardian.

## Architecture-Aware Reviews

When claude-workflow integration is active and the project has `docs/ARCHITECTURE.md`:

1. **Agent context enrichment**: Each review agent receives relevant architecture excerpts
2. **Structural validation**: Changes are validated against documented module boundaries
3. **Convention enforcement**: Project-specific conventions from CLAUDE.md are injected into agent prompts
4. **Dependency checking**: Import paths are validated against the architecture's dependency rules

## Spawning Workflow Agents

When using a workflow-integrated team, the Team Leader spawn templates from claude-workflow are adapted for PR review context:

```
Task tool call:
  subagent_type: "claude-workflow:qa-reviewer"
  prompt: |
    Review PR #<number> in <repo>.

    PR Title: <title>
    PR Description: <body>

    Focus: Run automated checks and fill QA checklist for this PR.
    The diff has been fetched — analyze all changed files.

    Report findings using the standard severity categories:
    Blockers, Needed Changes, Suggestions, Trivial.
```

## Configuration

Workflow integration settings in `.claude/pr-review-teams.json`:

```json
{
  "workflow_integration": {
    "enabled": true,
    "architecture_file": "docs/ARCHITECTURE.md",
    "use_qa_checklists": true,
    "use_guardian_checks": true,
    "auto_detect": true
  }
}
```

Set `"auto_detect": false` and `"enabled": false` to disable integration even when claude-workflow is installed.
