# PR Review Playbook

Reference guide for the PR Review Toolkit's multi-agent review system.

## Review Philosophy

1. **Parallel specialization** — Each agent focuses on one dimension of quality. This produces deeper findings than a single generalist review.
2. **Structured feedback** — All findings are categorized by severity so authors know exactly what's blocking, what's needed, and what's optional.
3. **Evidence-based** — Every finding references specific files and line numbers. No vague criticism.
4. **Balanced** — Always acknowledge strengths before listing issues. Good patterns should be reinforced.
5. **Actionable** — Provide concrete suggestions and code examples, not just descriptions of problems.

## Review Lifecycle

```
PR Submitted
    │
    ▼
┌──────────────────┐
│  /review-pr <n>  │  ← User invokes review
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Fetch PR Data   │  ← Metadata, diff, CI status, existing comments
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────────────────────┐
│          Parallel Agent Dispatch              │
│                                              │
│  ┌─────────────┐  ┌─────────────────┐       │
│  │code-reviewer │  │code-simplifier  │       │
│  └─────────────┘  └─────────────────┘       │
│  ┌─────────────┐  ┌─────────────────────┐   │
│  │test-analyzer│  │silent-failure-hunter│   │
│  └─────────────┘  └─────────────────────┘   │
│  ┌──────────────────┐  ┌────────────────┐   │
│  │type-design-analyz│  │comment-analyzer│   │
│  └──────────────────┘  └────────────────┘   │
└────────────────┬─────────────────────────────┘
                 │
                 ▼
┌──────────────────────┐
│  Synthesis & Dedup   │  ← Merge reports, remove duplicates
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│  Combined Review     │  ← Structured output to user
└────────┬─────────────┘
         │
         ▼ (optional)
┌──────────────────────┐
│  Post PR Comment     │  ← gh pr comment
└──────────────────────┘
```

## Agent Dispatch Protocol

When spawning review agents:

1. **Context preparation**: Fetch PR diff, metadata, and CI status once. Pass to all agents.
2. **Parallel execution**: Use the Task tool to spawn each agent simultaneously. No dependencies between agents — they all read the same diff independently.
3. **Timeout handling**: If an agent takes too long, proceed with results from completed agents.
4. **Deduplication**: When multiple agents flag the same issue, keep the most detailed finding and note which agents agreed.

## Severity Definitions

| Level | Definition | Merge Impact |
|-------|-----------|--------------|
| **Blocker** | Bug, security vulnerability, data loss risk, broken functionality | MUST fix before merge |
| **Needed Change** | Code quality issue, missing error handling, convention violation, unclear logic | SHOULD fix before merge |
| **Suggestion** | Alternative approach, optimization opportunity, refactor idea | CONSIDER for this or future PR |
| **Trivial** | Typo, minor formatting, naming preference | Fix if convenient, don't block |

## Workflow Integration Protocol

When claude-workflow is detected:

1. **Architecture awareness**: Read `docs/ARCHITECTURE.md` and validate PR changes against documented architecture
2. **QA checklist**: Use the QA checklist template from claude-workflow for structured assessment
3. **Guardian checks**: Run codebase guardian's 7-point structural integrity check:
   - File placement, module completeness, cross-module consistency
   - Dependency direction, naming conventions, documentation coherence
   - Build & test verification
4. **Agent spawning**: Workflow agents (qa-reviewer, codebase-guardian) are spawned alongside PR toolkit agents using the same parallel dispatch pattern
