---
description: "Comprehensive PR review using specialized agents"
---

# Review PR

Multi-agent parallel review of a GitHub pull request. Spawns specialized review agents to analyze the PR from different angles and produces a combined review report.

## Usage

```
/review-pr [PR number or URL] [options]
```

**Options:**
- `--team <team>` — Use a named agent team configuration (default: `standard`)
- `--agents <list>` — Comma-separated agent names to use (overrides team)
- `--post-comment` — Post the combined review as a PR comment
- `--workflow` — Enable claude-workflow integration (auto-detected if installed)

## Flow

### Phase 1: PR Discovery
1. Resolve the PR number — if not provided, prompt the user or list open PRs
2. Fetch PR metadata: `gh pr view <number> --json title,body,author,state,reviewRequests,labels,additions,deletions,changedFiles`
3. Fetch the diff: `gh pr diff <number>`
4. Fetch CI status: `gh pr checks <number>`
5. Display a quick summary to the user before starting agents

### Phase 2: Agent Dispatch
1. Load the team configuration (default or named)
2. For each agent in the team, spawn it in parallel using the Task tool:
   - Pass the PR number, repository context, and agent-specific focus
   - Each agent reads the diff independently and produces its structured review
3. If `--workflow` is active and claude-workflow is installed:
   - Also consult the project's architecture docs
   - Use QA checklist templates for structured assessment
   - Reference the codebase guardian's structural checks

### Phase 3: Review Synthesis
1. Collect all agent reports
2. Deduplicate overlapping findings
3. Merge into a single structured review:
   - **Summary**: One-paragraph overview of the PR and review verdict
   - **Strengths**: What the PR does well (aggregated from all agents)
   - **Blockers**: Must-fix issues (deduplicated, highest severity)
   - **Needed Changes**: Should-fix issues
   - **Suggestions**: Nice-to-have improvements
   - **Trivial**: Nits and minor items
   - **Test Assessment**: From pr-test-analyzer
   - **Discussion State**: From comment-analyzer (if applicable)
4. Present the combined review to the user

### Phase 4: Action (Optional)
If `--post-comment` is specified:
1. Format the review as a GitHub PR comment (markdown)
2. Post using `gh pr comment <number> --body <review>`
3. Optionally approve/request-changes based on blocker count

## Default Team: `standard`

| Agent | Focus |
|-------|-------|
| code-reviewer | Architecture, patterns, quality, security |
| code-simplifier | Clarity, complexity, maintainability |
| pr-test-analyzer | Test coverage and quality |
| silent-failure-hunter | Silent failures, edge cases, error handling |

## Extended Team: `thorough`

All of `standard` plus:

| Agent | Focus |
|-------|-------|
| type-design-analyzer | Type safety, API design, contracts |
| comment-analyzer | Existing discussion synthesis |

## Quick Team: `quick`

| Agent | Focus |
|-------|-------|
| code-reviewer | General review only |
