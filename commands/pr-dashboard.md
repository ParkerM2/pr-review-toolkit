---
description: "Combined PR dashboard — your PRs, review queue, and repo-wide status at a glance"
---

# PR Dashboard

A combined view of your PR landscape — authored PRs, review assignments, and repository-wide statistics.

## Usage

```
/pr-dashboard [--repo <owner/repo>]
```

## Flow

1. Detect current repository from git remote (or use `--repo` override)
2. Fetch in parallel:
   - Your authored open PRs
   - PRs assigned to you for review
   - Repository-wide open PR count and statistics
3. Display combined dashboard:

```
PR DASHBOARD — owner/repo
════════════════════════════════════════════════════════

YOUR PRs (3 open)
 #142  Add user auth middleware     2/3 approved  CI:Pass   2d old
 #140  Refactor config loader       Approved      CI:Pass   3d old  → READY
 #139  WIP: New dashboard           No reviews    CI:Fail   5d old

REVIEW QUEUE (2 waiting)
 #145  Fix auth bypass (alice)      +12 lines     3h wait   HIGH
 #141  Update error handling (bob)  +85 lines     2d wait   NORMAL

REPO OVERVIEW
 Open: 12 PRs | Drafts: 3 | Avg age: 4.2d | Oldest: #128 (12d)
 CI: 8 passing, 2 failing, 2 pending
 Reviews: 5 approved, 3 changes requested, 4 no reviews
════════════════════════════════════════════════════════
```

4. Offer navigation:
   - Select any PR for details or review
   - Jump to `/list-prs` with a specific filter
   - Open the repo's PR page in browser
