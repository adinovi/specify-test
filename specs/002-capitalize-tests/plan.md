# Implementation Plan: Unit Tests for capitalize() Method

**Branch**: `002-capitalize-tests` | **Date**: January 29, 2026 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-capitalize-tests/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Add comprehensive unit tests for the capitalize() method in MockUtility class. The tests will verify basic capitalization functionality, edge cases (empty strings, whitespace, special characters), and Unicode support (accented letters, emojis). Tests must achieve ≥90% coverage and follow constitutional requirements (AAA pattern, F.I.R.S.T. properties, naming convention).

## Technical Context

**Language/Version**: TypeScript (latest stable - same as existing project)  
**Primary Dependencies**: Vitest ^1.0.0, @vitest/coverage-v8 ^1.0.0 (already installed from 001-unit-test)  
**Storage**: N/A (pure function testing)  
**Testing**: Vitest (already configured)  
**Target Platform**: Node.js ≥18.x  
**Project Type**: Single project (extends existing test suite)  
**Performance Goals**: Test suite execution <1 second (requirement SC-003)  
**Constraints**: ≥90% coverage (lines, branches, functions, statements), AAA pattern mandatory, F.I.R.S.T. properties compliance  
**Scale/Scope**: Minimum 10 test cases for single method, builds on existing 39 tests from 001-unit-test

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check

**I. AAA Pattern Compliance**
✅ **PASS** - All test requirements specify AAA pattern with explicit comments (FR-010)

**II. F.I.R.S.T. Properties Compliance**
✅ **PASS** - Requirements ensure:
- **Fast**: Test suite execution <1 second (SC-003)
- **Isolated**: Pure function testing, no external dependencies (capitalize() is stateless)
- **Repeatable**: Deterministic string operations
- **Self-validating**: Vitest assertions provide automatic pass/fail
- **Timely**: Tests written for existing capitalize() method

**III. Test Isolation Compliance**
✅ **PASS** - No external dependencies (database, API, filesystem) required. Testing pure function with string inputs/outputs.

**IV. Naming Convention Compliance**
✅ **PASS** - Test names must follow should[ExpectedBehavior]When[StateUnderTest] (FR-011)

**V. Coverage Gate Compliance**
✅ **PASS** - Requires ≥90% coverage (SC-001), exceeds constitution minimum of 80%

**Anti-Patterns Check**
✅ **PASS** - Requirements prohibit logic in tests (AAA pattern enforces single act per test)

**Overall Pre-Design Assessment**: ✅ **READY TO PROCEED** - All constitutional requirements satisfied

---

### Post-Design Check

**Design Artifacts Review**:
- ✅ data-model.md: Defines 14 test cases with AAA structure
- ✅ contracts/capitalize.md: Specifies method behavior and expected outcomes
- ✅ quickstart.md: Provides complete implementation guide with AAA examples

**I. AAA Pattern Compliance**
✅ **PASS** - quickstart.md template explicitly shows AAA comments in every test example

**II. F.I.R.S.T. Properties Compliance**
✅ **PASS** - Design confirms:
- **Fast**: Expected execution <200ms for 14 tests (data-model.md)
- **Isolated**: Each test has own input/expected values, no shared state
- **Repeatable**: Deterministic string operations, same input → same output
- **Self-validating**: Vitest expect() assertions, automatic pass/fail
- **Timely**: Tests for existing method, ready to implement

**III. Test Isolation Compliance**
✅ **PASS** - data-model.md specifies:
- No shared state between tests
- No execution order dependency
- Each test independent
- Pure function (no side effects)

**IV. Naming Convention Compliance**
✅ **PASS** - All 14 test names in data-model.md follow should[ExpectedBehavior]When[StateUnderTest]:
- shouldCapitalizeEachWordWhenMultipleWordsProvided
- shouldNormalizeMixedCaseWhenProvided
- shouldReturnEmptyStringWhenEmptyStringProvided
- etc.

**V. Coverage Gate Compliance**
✅ **PASS** - data-model.md targets 100% coverage (exceeds 90% requirement):
- 14 test cases cover all code paths
- All branches tested (empty string, single char, multiple words)
- Edge cases comprehensive (whitespace, special chars, Unicode)

**VI. Anti-Patterns Check**
✅ **PASS** - quickstart.md examples show:
- No logic in tests (no if/else, loops)
- Single assertion per test
- No Thread.sleep() or timing dependencies
- Clear, meaningful assertions

**Overall Post-Design Assessment**: ✅ **ALL GATES PASSED** - Design fully compliant with constitution

## Project Structure

### Documentation (this feature)

```text
specs/002-capitalize-tests/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── capitalize.md    # Contract for capitalize() method
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Single project structure (extends existing from 001-unit-test)
src/
└── mock.class.ts        # Contains capitalize() method (already exists)

tests/
└── unit/
    └── mock.class.test.ts  # Will be extended with capitalize() tests
```

**Structure Decision**: Single project structure (default). Reuses existing Vitest configuration and test infrastructure from feature 001-unit-test. New tests will be added to the existing `tests/unit/mock.class.test.ts` file in a new `describe('capitalize()')` block, maintaining consistency with existing test organization.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**No violations detected** - All constitutional requirements are satisfied without exceptions.
