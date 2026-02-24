---
description: "Quick view of your authored PRs with status summary"
---

# My PRs

Show all open pull requests authored by the current user with a quick status summary.

## Usage

```
/my-prs [--all]
```

- Default: shows open PRs only
- `--all`: includes closed and merged PRs from the last 30 days

## Flow

1. Get current GitHub user: `gh api user --jq .login`
2. Fetch PRs: `gh pr list --author @me --state open --json number,title,state,isDraft,labels,reviewRequests,createdAt,updatedAt,additions,deletions,headRefName,baseRefName,reviewDecision,statusCheckRollup`
3. If `--all`, also fetch recently closed: `gh pr list --author @me --state closed --limit 10 --json ...`
4. For each PR, summarize:
   - Review progress (X of Y reviewers approved)
   - CI status (passing/failing/pending)
   - Merge readiness (all checks green + approved + not draft)
5. Display as table grouped by status:

```
YOUR OPEN PRs (3)
 #   | Title                     | Branch          | Reviews     | CI   | Age  | Ready?
-----|---------------------------|-----------------|-------------|------|------|--------
 142 | Add user auth middleware  | feature/auth    | 2/3 approved| Pass | 2d   | Almost
 140 | Refactor config loader    | fix/config      | Approved    | Pass | 3d   | Yes
 139 | WIP: New dashboard        | feature/dash    | No reviews  | Fail | 5d   | No

RECENTLY CLOSED (2)
 #   | Title                     | Result   | Merged/Closed | Age
-----|---------------------------|----------|---------------|------
 136 | Fix memory leak           | Merged   | 1d ago        | 4d
 134 | Update README             | Closed   | 3d ago        | 5d
```

6. Offer quick actions:
   - Select a PR to check details or run review
   - Push to any PR branch that's behind
   - Mark draft PRs as ready for review
