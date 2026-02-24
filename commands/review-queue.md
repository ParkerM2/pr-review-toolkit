---
description: "PRs assigned to you for review — prioritized by urgency"
---

# Review Queue

Show all pull requests where you are a requested reviewer, prioritized by urgency and staleness.

## Usage

```
/review-queue [--all-team]
```

- Default: shows PRs where you are personally requested
- `--all-team`: includes PRs where any of your teams are requested

## Flow

1. Get current user: `gh api user --jq .login`
2. Fetch review-requested PRs:
   ```bash
   gh pr list --search "review-requested:@me" --state open \
     --json number,title,author,state,isDraft,labels,createdAt,updatedAt,additions,deletions,headRefName,baseRefName,reviewDecision,statusCheckRollup
   ```
3. If `--all-team`, also search by team membership
4. Prioritize by:
   - **Urgency labels** (priority/critical, urgent, hotfix → top)
   - **Staleness** (time waiting for your review)
   - **CI status** (passing PRs are ready to review, failing ones can wait)
   - **Size** (smaller PRs are faster to review → quick wins)
5. Display as prioritized table:

```
YOUR REVIEW QUEUE (4)

Priority | #   | Title                     | Author  | Size | Waiting | CI   | Labels
---------|-----|---------------------------|---------|------|---------|------|----------
  HIGH   | 145 | Fix auth bypass           | alice   | +12  | 3h      | Pass | security
  NORMAL | 142 | Add user middleware        | bob     | +340 | 1d      | Pass |
  NORMAL | 141 | Update error handling      | charlie | +85  | 2d      | Pass |
  LOW    | 139 | Add optional logging       | dave    | +210 | 3d      | Fail | draft
```

6. Offer actions:
   - Select a PR to start reviewing (`/review-pr <number>`)
   - Quick approve for trivial PRs
   - Batch review mode for small PRs
