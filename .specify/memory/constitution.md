<!--
Sync Impact Report:
Version: 0.0.0 → 1.0.0
Change Type: Initial constitution creation
Modified Principles: 
  - Added: I. AAA Pattern (NON-NEGOTIABLE)
  - Added: II. F.I.R.S.T. Properties (NON-NEGOTIABLE)
  - Added: III. Test Isolation (NON-NEGOTIABLE)
  - Added: IV. Naming Convention (NON-NEGOTIABLE)
  - Added: V. New Code Quality Gate
Templates Status:
  - .specify/templates/plan-template.md: ⚠ pending review
  - .specify/templates/spec-template.md: ⚠ pending review
  - .specify/templates/tasks-template.md: ⚠ pending review
Follow-up TODOs: None
-->

# Unit Testing Constitution

## Core Principles

### I. AAA Pattern (NON-NEGOTIABLE)
**MUST** follow the Arrange-Act-Assert structure with explicit comments in every unit test:
- **Arrange**: Prepare test context and data
- **Act**: Execute ONE single action under test
- **Assert**: Verify expected outcomes

**Rationale**: The AAA pattern ensures test readability, maintainability, and clarity of intent. Tests without clear structure are difficult to understand and modify.

### II. F.I.R.S.T. Properties (NON-NEGOTIABLE)
Every unit test **MUST** satisfy all five F.I.R.S.T. properties:
- **Fast**: Execution in milliseconds (< 100ms)
- **Isolated**: No dependencies on DB, API, filesystem, or other tests
- **Repeatable**: Same result every time, anywhere
- **Self-validating**: Automatic pass/fail, no manual inspection required
- **Timely**: Written together with (or before) the production code

**Rationale**: These properties guarantee deterministic, reliable, and maintainable test suites that provide fast feedback during development.

### III. Test Isolation (NON-NEGOTIABLE)
Unit tests **MUST** be completely isolated:
- **MUST** mock all external dependencies (databases, APIs, file systems)
- **MUST NOT** depend on execution order
- **MUST NOT** share state between tests
- **MUST** produce deterministic results

**Rationale**: Isolation ensures tests are repeatable and failures point directly to the unit under test, not external factors or test interdependencies.

### IV. Naming Convention (NON-NEGOTIABLE)
Test method names **MUST** follow this format:
```
should[ExpectedBehavior]When[StateUnderTest]
```

Examples:
- `shouldCalculateDiscountForPremiumCustomer`
- `shouldThrowExceptionWhenAmountIsNegative`
- `shouldReturnEmptyListWhenNoResultsFound`

**Rationale**: Descriptive names serve as living documentation and make test failures immediately understandable.

### V. New Code Quality Gate
All new or modified code **MUST** meet these coverage thresholds:
- **Line Coverage**: ≥ 80% on New Code
- **Branch/Condition Coverage**: ≥ 80% on New Code
- **MUST** include tests for edge cases and boundary conditions

**Rationale**: High coverage on new code prevents accumulation of technical debt while allowing gradual improvement of legacy code.

## Test Classification Standards

### Unit Test Definition
A test is classified as a **Unit Test** if and only if it:
- Tests ONE single logical unit
- Executes in milliseconds
- Does NOT touch external resources (DB, API, files)
- Produces always the same result
- Is independent from other tests
- Has at least one meaningful assertion

### Integration Test Classification
Tests that involve actual external dependencies (databases, APIs, message queues) **MUST** be classified as Integration Tests, not Unit Tests.

### E2E Test Classification
Tests that exercise complete user workflows across the entire system **MUST** be classified as E2E Tests.

## Test Data Management

### Test Data Requirements
- **MUST** use factory methods or builders for test data creation
- **MUST NOT** use production data or hard-coded IDs
- **SHOULD** use meaningful, readable test data
- **MUST** cover boundary conditions and edge cases

### Boundary Testing Standards
For numerical inputs, tests **MUST** cover:
- Minimum valid value
- Maximum valid value
- Just below minimum (invalid)
- Just above maximum (invalid)
- Zero (if applicable)
- Negative values (if applicable)

## Anti-Patterns (Prohibited)

The following practices are **PROHIBITED** in unit tests:
- **Logic in Tests**: No if/else, loops, or complex calculations in test code
- **Multiple Acts**: Only one action per test
- **Thread.sleep()**: Use proper synchronization or mocking instead
- **Execution Order Dependencies**: Tests relying on execution sequence
- **Generic Assertions**: Assertions without meaningful messages
- **Ignored Tests**: Tests marked with @Ignore without tracking issue

## Code Review Requirements

All code reviews **MUST** verify:
1. AAA pattern is properly implemented with comments
2. All F.I.R.S.T. properties are satisfied
3. Test names follow the naming convention
4. Coverage thresholds are met for New Code
5. No anti-patterns are present
6. Edge cases and boundary conditions are tested

## Governance

This constitution supersedes all other testing practices and guidelines. All team members **MUST** comply with these principles.

### Amendment Process
1. Proposed changes **MUST** be documented with rationale
2. Changes require team consensus
3. Version **MUST** be incremented according to semantic versioning:
   - **MAJOR**: Breaking changes to fundamental principles
   - **MINOR**: New principles or significant expansions
   - **PATCH**: Clarifications, wording improvements, or typo fixes

### Compliance
- All pull requests **MUST** demonstrate compliance with this constitution
- Test quality gates **MUST** be enforced in CI/CD pipeline
- Legacy code improvements **SHOULD** follow these principles when modified

### Reference Documentation
For detailed operational guidance, refer to: `/guideline.md`

**Version**: 1.0.0 | **Ratified**: 2026-01-29 | **Last Amended**: 2026-01-29
