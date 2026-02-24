# Review Feedback Categories

Standard feedback structure used by all PR Review Toolkit agents.

## Category Definitions

### Strengths
Positive findings that reinforce good patterns. Every review MUST include at least one strength unless the PR is catastrophically bad.

Examples:
- Clean separation of concerns in the new service layer
- Thorough error handling with clear error messages
- Good test coverage for edge cases
- Effective use of TypeScript discriminated unions

Format:
```markdown
**[Strength]** <description>
- File: `path/to/file.ts:42`
- Pattern: <what makes this good>
```

### Blockers
Issues that MUST be resolved before merge. These represent real bugs, security vulnerabilities, data integrity risks, or broken functionality.

Criteria for Blocker:
- Will cause incorrect behavior in production
- Security vulnerability (auth bypass, injection, data exposure)
- Data loss or corruption risk
- Breaking change to public API without migration path
- Test suite failure

Format:
```markdown
**[BLOCKER]** <short title>
- File: `path/to/file.ts:42`
- Issue: <what's wrong>
- Impact: <what happens if not fixed>
- Fix: <concrete suggestion>
```

### Needed Changes
Issues that SHOULD be fixed. These are code quality problems that won't cause immediate breakage but represent significant technical debt, convention violations, or unclear logic.

Criteria for Needed Change:
- Missing error handling for known failure modes
- Convention violations (project-specific rules)
- Unclear logic that will confuse future maintainers
- Missing validation at system boundaries
- Incomplete implementation (TODO left in code)

Format:
```markdown
**[NEEDED]** <short title>
- File: `path/to/file.ts:42`
- Issue: <what's wrong>
- Suggestion: <how to improve>
```

### Suggestions
Nice-to-have improvements. These won't block merge but could make the code better.

Criteria for Suggestion:
- Alternative approach that might be cleaner
- Performance optimization opportunity
- Refactoring idea for better maintainability
- Additional test cases that would increase confidence

Format:
```markdown
**[SUGGESTION]** <short title>
- File: `path/to/file.ts:42`
- Idea: <the suggestion>
- Benefit: <why it's worth considering>
```

### Trivial
Minor nits. Not worth blocking merge or spending significant time on.

Criteria for Trivial:
- Typo in a comment or variable name
- Minor formatting inconsistency (if no auto-formatter)
- Subjective naming preference
- Missing JSDoc on an internal function

Format:
```markdown
**[TRIVIAL]** <description> (`path/to/file.ts:42`)
```

## Aggregation Rules

When synthesizing multiple agent reports:

1. **Same issue, same severity**: Keep the more detailed description, note which agents flagged it
2. **Same issue, different severity**: Use the HIGHER severity, include reasoning from both
3. **Contradicting findings**: Present both perspectives and let the author decide
4. **Agent-specific sections**: Test analysis and comment analysis get their own sections rather than being merged into general categories
