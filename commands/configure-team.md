---
description: "Configure review agent team composition for PR reviews"
---

# Configure Team

Create, edit, or manage named review agent teams that control which agents run during `/review-pr`.

## Usage

```
/configure-team [team-name] [options]
```

- No arguments: list all configured teams
- `<team-name>`: view or edit a specific team
- `--create <name>`: create a new team
- `--delete <name>`: delete a team
- `--set-default <name>`: set the default team for this project

## Built-in Teams

These teams are pre-configured and always available:

### `quick`
Single-agent fast review for small PRs.
```json
{
  "agents": ["code-reviewer"],
  "post_comment": false
}
```

### `standard` (default)
Balanced multi-agent review covering quality, simplicity, tests, and failure modes.
```json
{
  "agents": ["code-reviewer", "code-simplifier", "pr-test-analyzer", "silent-failure-hunter"],
  "post_comment": false
}
```

### `thorough`
Comprehensive review with all agents including type analysis and comment synthesis.
```json
{
  "agents": ["code-reviewer", "code-simplifier", "pr-test-analyzer", "silent-failure-hunter", "type-design-analyzer", "comment-analyzer"],
  "post_comment": false
}
```

## Custom Teams

Custom teams are saved in the project's `.claude/pr-review-teams.json`:

```json
{
  "default_team": "standard",
  "teams": {
    "security-focused": {
      "agents": ["code-reviewer", "silent-failure-hunter", "type-design-analyzer"],
      "post_comment": true,
      "extra_instructions": "Focus on OWASP top 10, input validation, and auth/authz."
    },
    "frontend": {
      "agents": ["code-reviewer", "code-simplifier"],
      "post_comment": false,
      "extra_instructions": "Focus on component structure, accessibility, and rendering performance."
    }
  }
}
```

## Workflow Integration Teams

When claude-workflow is detected, additional team presets become available:

### `workflow-qa`
Combines PR Review Toolkit agents with claude-workflow's QA reviewer.
```json
{
  "agents": ["code-reviewer", "pr-test-analyzer"],
  "workflow_agents": ["qa-reviewer"],
  "use_architecture_docs": true
}
```

### `workflow-guardian`
Includes codebase guardian structural checks alongside code review.
```json
{
  "agents": ["code-reviewer", "type-design-analyzer"],
  "workflow_agents": ["codebase-guardian"],
  "use_architecture_docs": true
}
```

### `workflow-full`
Maximum coverage using all available agents from both plugins.
```json
{
  "agents": ["code-reviewer", "code-simplifier", "pr-test-analyzer", "silent-failure-hunter", "type-design-analyzer", "comment-analyzer"],
  "workflow_agents": ["qa-reviewer", "codebase-guardian"],
  "use_architecture_docs": true
}
```

## Flow

### Listing Teams
1. Read `.claude/pr-review-teams.json` if it exists
2. Combine with built-in teams
3. Display as table showing agent composition and settings

### Creating a Team
1. Prompt for team name
2. Present available agents with descriptions
3. Let user select agents (multi-select)
4. Ask for optional extra instructions
5. Ask about comment posting preference
6. Save to `.claude/pr-review-teams.json`

### Editing a Team
1. Load existing team config
2. Display current composition
3. Allow adding/removing agents
4. Update configuration
