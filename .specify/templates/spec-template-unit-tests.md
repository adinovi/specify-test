# Feature Specification: Unit Tests for [METHOD/CLASS NAME]

**Feature Branch**: `[###-method-tests]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

**Test Type**: Unit Testing  
**Language**: [Will be detected/specified during /speckit.specify]  
**Testing Framework**: [Will be determined based on language and project setup]  
**Target**: [Method/Class/Module name]

<!--
  LANGUAGE-AGNOSTIC TEMPLATE
  
  This is the base template for unit test specifications. During `/speckit.specify`, 
  a language-specific variant will be selected based on:
  1. Detected project language (from file extensions, package.json, requirements.txt, pom.xml, etc.)
  2. User specification in the command (e.g., "unit tests for myMethod in Python")
  3. Existing project configuration
  
  Available language-specific templates:
  - spec-template-unit-tests-typescript.md (TypeScript + Vitest/Jest) ✅ AVAILABLE
  
  Planned templates (not yet implemented):
  - spec-template-unit-tests-javascript.md (JavaScript + Vitest/Jest)
  - spec-template-unit-tests-python.md (Python + pytest)
  - spec-template-unit-tests-java.md (Java + JUnit)
  - spec-template-unit-tests-csharp.md (C# + xUnit/NUnit)
  - spec-template-unit-tests-go.md (Go + testing)
  - spec-template-unit-tests-rust.md (Rust + cargo test)
  
  Language-specific templates include:
  - Framework-specific syntax and patterns
  - Language-specific naming conventions (camelCase, snake_case, PascalCase)
  - Framework-specific assertion libraries
  - Language-specific edge cases (null vs None vs nil)
  - Idiomatic test patterns for that language
-->

## User Scenarios & Testing *(mandatory)*

<!--
  UNIT TEST ORGANIZATION PATTERN:
  
  User stories for unit tests should be organized by TEST CATEGORIES, prioritized by importance:
  - P1: Basic Functionality (MVP) - Core happy path scenarios that verify main purpose
  - P2: Edge Cases - Boundary conditions, special inputs, error handling
  - P3: Advanced/Special Cases - Unicode, performance, integration edge cases
  
  Each category represents an independently testable slice that delivers incremental confidence.
  
  NAMING CONVENTION (mandatory):
  All test names MUST follow: should[ExpectedBehavior]When[StateUnderTest]
  Example: shouldReturnEmptyArrayWhenInputIsEmpty
  
  TEST STRUCTURE (mandatory - AAA Pattern):
  Every test MUST use explicit AAA (Arrange-Act-Assert) pattern with comments:
  - // Arrange: Setup test data and preconditions
  - // Act: Execute the method/function under test
  - // Assert: Verify expected outcomes
  
  F.I.R.S.T. PRINCIPLES (mandatory):
  - Fast: Tests execute in milliseconds
  - Isolated: No dependencies on other tests, databases, APIs
  - Repeatable: Same inputs always produce same outputs
  - Self-validating: Pass/fail is automatic, no manual verification
  - Timely: Written alongside or immediately after implementation
-->

### User Story 1 - Basic Functionality Tests (Priority: P1) 🎯 MVP

Test the core functionality of [method/class] with standard, expected inputs that represent the primary use cases.

**Why this priority**: These tests verify the main purpose of the method/class. If these fail, the code is fundamentally broken.

**Independent Test**: Run test suite with only P1 tests to verify core functionality works. Delivers confidence that basic behavior is correct.

**Test Categories**:
- Standard inputs with expected outputs
- Multiple valid input variations
- Basic parameter combinations

**Acceptance Scenarios**:

1. **Given** [typical input], **When** [method is called], **Then** [expected output is returned]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [example]
   - Expected: [example]

2. **Given** [another valid input], **When** [method is called], **Then** [correct transformation applied]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [example]
   - Expected: [example]

3. **Given** [edge of valid range], **When** [method is called], **Then** [boundary handled correctly]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [example]
   - Expected: [example]

**Expected Test Count**: [3-5] tests minimum for P1

---

### User Story 2 - Edge Case Tests (Priority: P2)

Verify robustness by testing boundary conditions, empty inputs, special characters, and error scenarios.

**Why this priority**: Edge cases reveal bugs that users will encounter in real-world usage. Critical for production readiness.

**Independent Test**: Run with P1+P2 tests to verify both core functionality and robustness. Delivers production-ready confidence.

**Test Categories**:
- **Empty/Null Inputs**: Empty strings, null values, empty arrays, zero
- **Whitespace**: Leading/trailing spaces, multiple spaces, tabs, newlines
- **Special Characters**: Punctuation, numbers, symbols, delimiters
- **Boundary Values**: Min/max values, array bounds, string length limits
- **Error Conditions**: Invalid inputs, type mismatches, out-of-range values

**Acceptance Scenarios**:

1. **Given** empty input, **When** [method is called], **Then** [appropriate empty result or error]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [empty/null example]
   - Expected: [expected behavior]

2. **Given** input with whitespace variations, **When** [method is called], **Then** [whitespace handled correctly]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [whitespace example]
   - Expected: [expected behavior]

3. **Given** input with special characters, **When** [method is called], **Then** [special chars preserved/handled]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [special char example]
   - Expected: [expected behavior]

4. **Given** boundary value input, **When** [method is called], **Then** [boundary handled without error]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [boundary example]
   - Expected: [expected behavior]

**Expected Test Count**: [5-10] tests minimum for P2

---

### User Story 3 - Advanced/Special Case Tests (Priority: P3)

Test advanced scenarios like Unicode support, internationalization, performance edge cases, or complex integrations.

**Why this priority**: These tests ensure the code works in diverse environments and handles advanced use cases. Important for global/enterprise deployments.

**Independent Test**: Run full test suite (P1+P2+P3) for complete confidence across all scenarios.

**Test Categories**:
- **Unicode/Internationalization**: Accented characters, emojis, RTL text, multi-byte characters
- **Performance Edge Cases**: Large inputs, deeply nested structures, many iterations
- **Complex Combinations**: Multiple conditions combined, chained operations
- **Platform-Specific**: OS differences, encoding variations, locale handling

**Acceptance Scenarios**:

1. **Given** Unicode input (accented chars, emojis), **When** [method is called], **Then** [Unicode handled correctly]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [Unicode example]
   - Expected: [expected behavior]

2. **Given** large/complex input, **When** [method is called], **Then** [handles without performance degradation]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [large input example]
   - Expected: [expected behavior]

3. **Given** mixed advanced conditions, **When** [method is called], **Then** [all conditions handled correctly]
   - Test name: `should[ExpectedBehavior]When[StateUnderTest]`
   - Input: [complex example]
   - Expected: [expected behavior]

**Expected Test Count**: [2-5] tests minimum for P3

---

### Edge Cases Summary

<!--
  Comprehensive list of edge cases to test:
-->

**Empty/Null Cases**:
- Empty string ("")
- Null/undefined values
- Empty array ([])
- Zero (0)

**Whitespace Cases**:
- Leading spaces (" hello")
- Trailing spaces ("hello ")
- Multiple consecutive spaces ("hello  world")
- Tabs and newlines

**Special Character Cases**:
- Punctuation (!?.,;:)
- Numbers mixed with text (abc123)
- Symbols (@#$%^&*)
- Hyphens and underscores (hello-world, hello_world)

**Boundary Cases**:
- Single element/character
- Maximum allowed size
- Minimum allowed value
- Array/string length limits

**Unicode/International**:
- Accented characters (café, résumé)
- Emojis (👋 🌍)
- Non-Latin scripts (日本語, العربية)
- Mixed Unicode and ASCII

**Error Cases**:
- Invalid type inputs
- Out-of-range values
- Malformed data
- Missing required parameters

## Requirements *(mandatory)*

### Functional Requirements

<!--
  TESTING-SPECIFIC REQUIREMENTS:
  Focus on what the tests must verify, not how code is implemented.
-->

- **FR-001**: Tests MUST verify core functionality works with valid inputs (P1 scenarios)
- **FR-002**: Tests MUST verify all edge cases are handled correctly (P2 scenarios)
- **FR-003**: Tests MUST verify error conditions produce appropriate responses
- **FR-004**: Tests MUST verify boundary conditions don't cause failures
- **FR-005**: Tests MUST verify special characters/Unicode are handled correctly (P3 scenarios)
- **FR-006**: Tests MUST verify method behavior matches documented contract/specification
- **FR-007**: Tests MUST verify inputs are validated appropriately
- **FR-008**: Tests MUST verify return values match expected types and formats
- **FR-009**: Each test MUST follow AAA pattern with explicit comments
- **FR-010**: Each test name MUST follow naming convention: should[ExpectedBehavior]When[StateUnderTest]
- **FR-011**: Tests MUST be independent (no execution order dependencies)

### Test Structure Requirements

- **TR-001**: All tests MUST use AAA (Arrange-Act-Assert) pattern with explicit comments
- **TR-002**: Each test MUST have exactly ONE Act statement (single behavior verification)
- **TR-003**: Test names MUST be descriptive: should[ExpectedBehavior]When[StateUnderTest]
- **TR-004**: Tests MUST have no logic (no if/else, loops, conditionals)
- **TR-005**: Tests MUST be isolated (no shared state, no dependencies on other tests)
- **TR-006**: Assertions MUST be clear and specific (avoid generic matchers)
- **TR-007**: Test data MUST be realistic and meaningful (avoid random/magic values)

### F.I.R.S.T. Principles Compliance

- **F - Fast**: Individual tests MUST execute in <100ms, full suite <1 second
- **I - Isolated**: Tests MUST have no external dependencies (database, API, filesystem, other tests)
- **R - Repeatable**: Tests MUST produce same results every time (no random data, no timing dependencies)
- **S - Self-validating**: Tests MUST automatically pass/fail (no manual verification)
- **T - Timely**: Tests MUST be written for existing or newly added code (not legacy untested code)

### Key Test Data *(include if feature involves specific test scenarios)*

<!--
  Document the key test scenarios with input/output examples
-->

- **Test Scenario 1**: [Description]
  - Input: [example input]
  - Expected Output: [example output]
  - Test Name: should[ExpectedBehavior]When[StateUnderTest]

- **Test Scenario 2**: [Description]
  - Input: [example input]
  - Expected Output: [example output]
  - Test Name: should[ExpectedBehavior]When[StateUnderTest]

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Code coverage MUST be ≥90% (lines, branches, functions, statements)
- **SC-002**: All tests MUST pass consistently (zero flakiness across 3+ consecutive runs)
- **SC-003**: Test suite execution time MUST be <1 second for unit tests
- **SC-004**: Minimum [10+] test cases implemented covering P1, P2, and P3 scenarios
- **SC-005**: All tests MUST follow AAA pattern with explicit comments (manual review)
- **SC-006**: All test names MUST follow naming convention (manual review)
- **SC-007**: Zero test anti-patterns present (no logic in tests, no shared state, single act per test)
- **SC-008**: Tests MUST be maintainable (clear, readable, self-documenting)

### Coverage Targets

- **Lines**: ≥90% (target 100%)
- **Branches**: ≥90% (all if/else paths tested)
- **Functions**: ≥90% (all methods tested)
- **Statements**: ≥90% (all code executed)

### Quality Gates

- ✅ All P1 tests pass → Core functionality verified
- ✅ All P1+P2 tests pass → Production-ready quality
- ✅ All P1+P2+P3 tests pass → Enterprise-grade robustness

## Out of Scope

<!--
  Explicitly state what this test suite does NOT cover
-->

- Integration tests (testing interactions with external systems)
- End-to-end tests (full application workflow)
- Performance/load testing (testing under high concurrency)
- Security testing (penetration testing, vulnerability scanning)
- Manual testing scenarios
- UI/UX testing
- Database testing (beyond mocking)
- Network/API testing (beyond mocking)

## Assumptions

<!--
  State assumptions about the testing environment and approach
-->

- Testing framework is already installed and configured (or will be set up in Phase 0)
- Code under test follows language best practices and idioms
- Test coverage tools are configured and integrated
- CI/CD pipeline runs tests automatically on each commit
- Development environment supports running tests locally
- Tests run in isolated environment (no shared state between test runs)
- Modern, supported runtime/compiler version is used

## Dependencies

<!--
  External systems or services that tests interact with (should be mocked/stubbed)
-->

- [List any external dependencies that will be mocked in tests]
- [Example: Database → use in-memory mock]
- [Example: API → use stub/mock responses]
- [Example: Filesystem → use virtual filesystem]

## Notes

<!--
  Additional context, patterns, or decisions specific to this test suite
-->

### Test Organization

Tests should be organized in a single `describe` block for the method/class:

```
describe('[ClassName/MethodName]()', () => {
  // P1: Basic Functionality
  test('should...When...', () => { /* AAA pattern */ });
  
  // P2: Edge Cases
  test('should...When...', () => { /* AAA pattern */ });
  
  // P3: Advanced/Special Cases  
  test('should...When...', () => { /* AAA pattern */ });
});
```

### AAA Pattern Example

<!--
  LANGUAGE-AGNOSTIC PSEUDOCODE
  Framework-specific syntax will be provided in language-specific template.
-->

```
test 'shouldCapitalizeFirstLetterWhenValidStringProvided':
  // Arrange
  input = 'hello'
  
  // Act
  result = methodUnderTest(input)
  
  // Assert
  assert result equals 'Hello'
```

**Note**: Actual syntax will be provided in the language-specific template selected during `/speckit.specify`.

### Anti-Patterns to Avoid

❌ **NO Logic in Tests**: No if/else, loops, or complex conditionals  
❌ **NO Shared State**: Each test must be independent  
❌ **NO Multiple Acts**: One behavior per test  
❌ **NO Generic Assertions**: Be specific (use `.toBe()`, not `.toBeTruthy()`)  
❌ **NO Magic Numbers**: Use named constants with clear meaning  
❌ **NO Test Interdependencies**: Tests must pass in any order  
❌ **NO Thread.sleep()**: No timing-based waits  
❌ **NO External Dependencies**: Mock databases, APIs, filesystems

### Constitutional Compliance Checklist

Before proceeding to `/speckit.plan`, verify:

- [ ] All user stories organized by priority (P1 → P2 → P3)
- [ ] Each priority level is independently testable
- [ ] Test naming convention documented: should[ExpectedBehavior]When[StateUnderTest]
- [ ] AAA pattern requirement explicitly stated
- [ ] F.I.R.S.T. principles documented
- [ ] Coverage threshold ≥90% specified
- [ ] Success criteria are measurable
- [ ] Edge cases comprehensively listed
- [ ] Anti-patterns explicitly forbidden
- [ ] All functional requirements are testable
