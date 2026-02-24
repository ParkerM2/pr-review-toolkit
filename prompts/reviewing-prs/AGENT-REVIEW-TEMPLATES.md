# Agent Review Spawn Templates

Templates for spawning each review agent via the Task tool. Used by the `/review-pr` command.

## Common Context Block

Every agent receives this shared context:

```
Repository: {owner}/{repo}
PR #{number}: {title}
Author: {author}
Base: {base_branch} ← {head_branch}
Changed files: {changed_files_count} (+{additions} -{deletions})
CI Status: {ci_status}

PR Description:
{body}
```

## Code Reviewer

```
Task tool call:
  subagent_type: "pr-review-toolkit:code-reviewer"
  prompt: |
    Review PR #{number} in {owner}/{repo}.

    {common_context}

    Perform a comprehensive code review covering:
    - Architecture and design pattern alignment
    - Code quality, naming, and conventions
    - Logic correctness and edge case handling
    - Performance considerations
    - Security (OWASP top 10)

    Use `gh pr diff {number}` to read the diff.
    Use `gh pr view {number}` for PR metadata.

    Structure your output with: Strengths, Blockers, Needed Changes, Suggestions, Trivial.
    Reference specific files and line numbers.
```

## Code Simplifier

```
Task tool call:
  subagent_type: "pr-review-toolkit:code-simplifier"
  prompt: |
    Review PR #{number} in {owner}/{repo} for simplification opportunities.

    {common_context}

    Focus exclusively on:
    - Unnecessary complexity and over-abstraction
    - Readability improvements
    - Redundant code and dead paths
    - Idiomatic alternatives

    Use `gh pr diff {number}` to read the diff.
    Only review changed/added code.

    For each finding, provide the current code and the simpler alternative.
```

## PR Test Analyzer

```
Task tool call:
  subagent_type: "pr-review-toolkit:pr-test-analyzer"
  prompt: |
    Analyze test coverage for PR #{number} in {owner}/{repo}.

    {common_context}

    Focus on:
    - Coverage gaps (new code without tests)
    - Test quality (weak assertions, implementation coupling)
    - Test patterns (consistency with project conventions)
    - CI status and check results

    Use `gh pr diff {number}` to read the diff.
    Use `gh pr checks {number}` for CI status.
    Read full test files for context, not just diffs.

    Provide specific test cases that should be added.
```

## Silent Failure Hunter

```
Task tool call:
  subagent_type: "pr-review-toolkit:silent-failure-hunter"
  prompt: |
    Hunt for silent failures in PR #{number} in {owner}/{repo}.

    {common_context}

    Hunt for:
    - Swallowed errors and empty catch blocks
    - Missing null/undefined checks
    - Partial failures in batch operations
    - Race conditions and timing issues
    - Data integrity risks (type coercion, serialization loss)

    Use `gh pr diff {number}` to read the diff.
    Read full files for error handling context beyond the diff.

    For each finding, describe a concrete failure scenario, not theoretical risk.
```

## Type & Design Analyzer

```
Task tool call:
  subagent_type: "pr-review-toolkit:type-design-analyzer"
  prompt: |
    Analyze types and API design in PR #{number} in {owner}/{repo}.

    {common_context}

    Focus on:
    - Type accuracy and narrowness
    - Public API surface design
    - Interface contracts and cohesion
    - Type system leverage (compile-time vs runtime checks)
    - Breaking changes to existing contracts

    Use `gh pr diff {number}` to read the diff.
    Read full type definition files for complete context.

    Flag breaking changes prominently.
```

## Comment Analyzer

```
Task tool call:
  subagent_type: "pr-review-toolkit:comment-analyzer"
  prompt: |
    Analyze the discussion on PR #{number} in {owner}/{repo}.

    Fetch all comments:
    - `gh api repos/{owner}/{repo}/pulls/{number}/comments`
    - `gh api repos/{owner}/{repo}/pulls/{number}/reviews`
    - `gh pr view {number} --comments`

    Produce:
    - Discussion summary (review count, approvals, changes requested)
    - Unresolved concerns (open threads, unanswered questions)
    - Addressed items (resolved feedback with evidence)
    - Reviewer consensus (agreements and disagreements)
    - Recommended next actions for the author

    Be objective — report what was said, don't add review opinions.
```

## Synthesis Template

After all agents complete, merge their reports:

```markdown
# PR Review: #{number} — {title}

**Reviewed by**: {agent_list}
**Verdict**: {PASS | NEEDS_CHANGES | BLOCKER}

## Summary
{one_paragraph_overview}

## Strengths
{merged_strengths}

## Blockers ({count})
{merged_blockers_with_source_agents}

## Needed Changes ({count})
{merged_needed_changes_with_source_agents}

## Suggestions ({count})
{merged_suggestions}

## Trivial ({count})
{merged_trivial}

## Test Assessment
{pr_test_analyzer_output}

## Discussion State
{comment_analyzer_output_if_applicable}

---
Reviewed with [PR Review Toolkit](https://github.com/ParkerM2/pr-review-toolkit)
```
