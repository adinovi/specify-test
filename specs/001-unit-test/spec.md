# Feature Specification: Unit Tests for MockUtility Class

**Feature Branch**: `001-unit-test`  
**Created**: January 29, 2026  
**Status**: Draft  
**Input**: User description: "unit test per i file in src"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Test String Manipulation Methods (Priority: P1)

As a developer, I need to verify that string manipulation methods (reverse, isPalindrome) work correctly with various input types so that I can confidently use them in production code.

**Why this priority**: String manipulation is the most fundamental functionality and other tests may depend on it working correctly.

**Independent Test**: Can be fully tested by calling reverse() and isPalindrome() methods with different string inputs (empty strings, single characters, multi-word strings, special characters) and verifying the outputs match expected results.

**Acceptance Scenarios**:

1. **Given** a string "hello", **When** reverse() is called, **Then** it returns "olleh"
2. **Given** a string "racecar", **When** isPalindrome() is called, **Then** it returns true
3. **Given** an empty string, **When** reverse() is called, **Then** it returns an empty string
4. **Given** a string with special characters "A man, a plan, a canal: Panama", **When** isPalindrome() is called, **Then** it returns true

---

### User Story 2 - Test Array Operations (Priority: P2)

As a developer, I need to verify that array operations (sum, findMax) handle various array inputs correctly including edge cases so that I can rely on these utilities for numerical calculations.

**Why this priority**: Array operations are commonly used but depend on basic functionality being validated first.

**Independent Test**: Can be fully tested by calling sum() and findMax() with different array inputs (empty arrays, single element, multiple elements, negative numbers) and verifying outputs match expected calculations.

**Acceptance Scenarios**:

1. **Given** an array [1, 2, 3, 4, 5], **When** sum() is called, **Then** it returns 15
2. **Given** an array [10, 5, 20, 3], **When** findMax() is called, **Then** it returns 20
3. **Given** an empty array, **When** sum() is called, **Then** it returns 0
4. **Given** an empty array, **When** findMax() is called, **Then** it returns null
5. **Given** an array with negative numbers [-5, -2, -10], **When** findMax() is called, **Then** it returns -2

---

### User Story 3 - Test Arithmetic Operations (Priority: P3)

As a developer, I need to verify that arithmetic operations (multiply) work correctly with various numeric inputs including edge cases so that calculations are accurate.

**Why this priority**: Arithmetic operations are straightforward but still require validation for completeness.

**Independent Test**: Can be fully tested by calling multiply() with different numeric pairs (positive, negative, zero, decimals) and verifying correct multiplication results.

**Acceptance Scenarios**:

1. **Given** numbers 5 and 3, **When** multiply() is called, **Then** it returns 15
2. **Given** numbers 0 and 10, **When** multiply() is called, **Then** it returns 0
3. **Given** negative numbers -3 and -4, **When** multiply() is called, **Then** it returns 12
4. **Given** decimal numbers 2.5 and 4, **When** multiply() is called, **Then** it returns 10

---

### Edge Cases

- What happens when reverse() receives strings with Unicode characters or emojis? → Tests should verify correct handling (Unicode characters should be preserved in reversed order)
- How does isPalindrome() handle strings with only special characters or numbers? → Tests should verify behavior (strings with only special chars return true after normalization)
- sum() receives an array with NaN → Returns NaN (JavaScript's standard behavior for arithmetic with NaN)
- sum() receives an array with Infinity → Returns Infinity (standard addition behavior)
- findMax() with array containing NaN → Returns NaN (Math.max behavior)
- findMax() handles arrays with duplicate maximum values → Returns the maximum value (duplicates don't affect result)
- multiply() receives very large numbers that could cause overflow → Tests should document JavaScript's Number.MAX_VALUE behavior

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Test suite MUST verify the reverse() method correctly reverses strings of various lengths and character types
- **FR-002**: Test suite MUST verify the sum() method correctly calculates the sum of numeric arrays including empty arrays
- **FR-003**: Test suite MUST verify the multiply() method correctly multiplies two numbers including zero, positive, and negative values
- **FR-004**: Test suite MUST verify the isPalindrome() method correctly identifies palindromes regardless of case and special characters
- **FR-005**: Test suite MUST verify the findMax() method correctly identifies the maximum value in arrays and returns null for empty arrays
- **FR-006**: Test suite MUST include tests for edge cases such as empty inputs, single elements, special characters, NaN, and Infinity values
- **FR-007**: Test suite MUST achieve minimum 90% code coverage for all methods in MockUtility class
- **FR-008**: Test suite MUST use standard testing framework conventions (describe blocks, test blocks, assertions) compatible with Vitest
- **FR-009**: Each test MUST be independent and not rely on the execution order of other tests
- **FR-010**: Test suite MUST include clear test descriptions that document the expected behavior being tested
- **FR-011**: Test execution MUST produce standard test runner console output with detailed coverage report showing line, branch, function, and statement coverage percentages

### Key Entities

- **MockUtility Class**: The utility class containing five methods (reverse, sum, multiply, isPalindrome, findMax) that require comprehensive test coverage
- **Test Suite**: A collection of organized test cases that validate all methods in the MockUtility class
- **Test Case**: An individual test that validates a specific behavior or edge case of a method

## Clarifications

### Session 2026-01-29

- Q: How should sum() and other numeric methods handle NaN/Infinity values in arrays? → A: Should handle gracefully and test the behavior (e.g., sum() returns NaN if array contains NaN)
- Q: What test reporting format should be used? → A: Standard Jest console output with coverage report
- Q: Which testing framework should be used? → A: Vitest (modern, faster, but less mature ecosystem)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All five methods (reverse, sum, multiply, isPalindrome, findMax) have passing tests for normal operation
- **SC-002**: Test suite achieves at least 90% code coverage across all methods in MockUtility class
- **SC-003**: All edge cases identified in the specification have corresponding test cases
- **SC-004**: Test suite completes execution in under 5 seconds
- **SC-005**: Each method has at least 3 distinct test cases covering different scenarios
- **SC-006**: Zero test failures when test suite is executed
- **SC-007**: Test descriptions are clear enough that a developer can understand what's being tested without reading the test code
