---
description: "List GitHub PRs with rich filtering — by author, reviewer, status, labels, and more"
---

# List PRs

Display pull requests for the current repository with powerful filtering and multiple output formats.

## Usage

```
/list-prs [options]
```

**Filter Options:**
- `--author <username>` — Filter by PR author
- `--reviewer <username>` — Filter by requested reviewer
- `--assignee <username>` — Filter by assignee
- `--label <label>` — Filter by label (comma-separated for multiple)
- `--status <status>` — Filter by status: `open`, `closed`, `merged`, `all` (default: `open`)
- `--draft` — Include/exclude drafts: `true`, `false`, `only`
- `--base <branch>` — Filter by target base branch
- `--search <query>` — Free-text search in title and body
- `--limit <n>` — Maximum results (default: 20)
- `--sort <field>` — Sort by: `created`, `updated`, `comments`, `popularity` (default: `updated`)

**Output Options:**
- `--format table` — Formatted table output (default)
- `--format list` — Interactive multi-select list
- `--format compact` — One-line-per-PR summary
- `--format json` — Raw JSON output

## Flow

### Step 1: Build Query
Construct the `gh pr list` command with all provided filters:
```bash
gh pr list --state <status> --author <author> --label <labels> \
  --assignee <assignee> --base <base> --limit <limit> \
  --json number,title,author,state,isDraft,labels,reviewRequests,createdAt,updatedAt,additions,deletions,headRefName,baseRefName \
  --search "<query>"
```

### Step 2: Fetch & Enrich
1. Execute the query
2. For each PR, compute:
   - Age (time since creation)
   - Activity (time since last update)
   - Review status (approved, changes requested, pending)
   - CI status (passing, failing, pending)

### Step 3: Format Output

**Table format** (default):
```
 #   | Title                        | Author    | Status  | Reviews     | CI  | Updated
-----|------------------------------|-----------|---------|-------------|-----|----------
 142 | Add user auth middleware     | parker    | Open    | 2/3 approved| Pass| 2h ago
 138 | Fix null ref in parser       | alice     | Open    | Changes req | Fail| 1d ago
 135 | Update dependencies          | dependabot| Draft   | No reviews  | Pass| 3d ago
```

**Multi-select list format**:
Present PRs as a numbered interactive list where the user can select one or more for further action (review, merge, comment, etc.).

**Compact format**:
```
#142 Add user auth middleware (parker) [Open, 2/3 approved, CI:Pass] 2h ago
#138 Fix null ref in parser (alice) [Open, Changes requested, CI:Fail] 1d ago
```

### Step 4: Action Prompt
After displaying results, offer contextual actions:
- Select a PR to review (`/review-pr <number>`)
- Open in browser (`gh pr view <number> --web`)
- Quick approve or request changes
- Batch operations on selected PRs (list format only)

## Shortcut Presets

These are common filter combinations:

| Preset | Equivalent |
|--------|------------|
| `/list-prs --mine` | `--author @me --status open` |
| `/list-prs --needs-review` | `--reviewer @me --status open` |
| `/list-prs --stale` | `--status open --sort updated` (show oldest first) |
| `/list-prs --ready` | `--status open --draft false` + CI passing + approved |
