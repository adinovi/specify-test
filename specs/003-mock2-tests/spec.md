# Feature Specification: Unit Tests for Mock2Utility Methods

**Feature Branch**: `003-mock2-tests`  
**Created**: January 30, 2026  
**Status**: Draft  
**Input**: User description: "unit test per i metodi in mock2.class.ts"

**Test Type**: Unit Testing  
**Language**: TypeScript  
**Testing Framework**: Vitest  
**Target**: Mock2Utility class (concat and filterGreaterThan methods)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Basic Functionality Tests (Priority: P1) 🎯 MVP

Test the core functionality of Mock2Utility methods with standard, expected inputs that represent the primary use cases.

**Why this priority**: These tests verify the main purpose of each method. If these fail, the code is fundamentally broken.

**Independent Test**: Run test suite with only P1 tests to verify core functionality works. Delivers confidence that basic behavior is correct.

**Test Categories**:
- Standard inputs with expected outputs
- Multiple valid input variations
- Basic parameter combinations

**Acceptance Scenarios**:

#### concat() Method

1. **Given** two valid strings without separator, **When** concat is called, **Then** strings are concatenated with default space separator
   - Test name: `shouldConcatenateStringsWithDefaultSpaceWhenNoSeparatorProvided`
   - Input: `'hello'`, `'world'`
   - Expected: `'hello world'`

2. **Given** two valid strings with custom separator, **When** concat is called, **Then** strings are concatenated with custom separator
   - Test name: `shouldConcatenateStringsWithCustomSeparatorWhenSeparatorProvided`
   - Input: `'hello'`, `'world'`, `'-'`
   - Expected: `'hello-world'`

3. **Given** two strings with various separators, **When** concat is called, **Then** correct concatenation with each separator
   - Test name: `shouldConcatenateWithVariousSeparatorsWhenDifferentSeparatorsProvided`
   - Input: Various separator types (comma, pipe, empty string, etc.)
   - Expected: Correct concatenation for each

#### filterGreaterThan() Method

4. **Given** array of numbers and threshold, **When** filterGreaterThan is called, **Then** only numbers greater than threshold are returned
   - Test name: `shouldReturnNumbersGreaterThanThresholdWhenValidArrayProvided`
   - Input: `[1, 5, 10, 15, 20]`, threshold `10`
   - Expected: `[15, 20]`

5. **Given** array with all numbers below threshold, **When** filterGreaterThan is called, **Then** empty array is returned
   - Test name: `shouldReturnEmptyArrayWhenAllNumbersBelowThreshold`
   - Input: `[1, 2, 3]`, threshold `10`
   - Expected: `[]`

6. **Given** array with all numbers above threshold, **When** filterGreaterThan is called, **Then** all numbers are returned
   - Test name: `shouldReturnAllNumbersWhenAllAboveThreshold`
   - Input: `[15, 20, 25]`, threshold `10`
   - Expected: `[15, 20, 25]`

**Expected Test Count**: 6 tests minimum for P1

---

### User Story 2 - Edge Case Tests (Priority: P2)

Verify robustness by testing boundary conditions, empty inputs, special characters, and error scenarios.

**Why this priority**: Edge cases reveal bugs that users will encounter in real-world usage. Critical for production readiness.

**Independent Test**: Run with P1+P2 tests to verify both core functionality and robustness. Delivers production-ready confidence.

**Test Categories**:
- **Empty/Null/Undefined**: Empty strings, empty arrays, undefined values
- **Whitespace**: Leading/trailing spaces, multiple spaces, tabs
- **Special Characters**: Punctuation, numbers, symbols in strings
- **Boundary Values**: Threshold equal to array values, negative numbers, zero
- **Type Safety**: Proper TypeScript type handling

**Acceptance Scenarios**:

#### concat() Method - Edge Cases

1. **Given** empty strings, **When** concat is called, **Then** only separator is returned (or empty if empty separator)
   - Test name: `shouldHandleEmptyStringsWhenBothStringsEmpty`
   - Input: `''`, `''`, `' '`
   - Expected: `' '`

2. **Given** one empty string, **When** concat is called, **Then** non-empty string with separator returned
   - Test name: `shouldConcatenateWhenOneStringEmpty`
   - Input: `'hello'`, `''`, `' '`
   - Expected: `'hello '`

3. **Given** strings with whitespace, **When** concat is called, **Then** whitespace is preserved
   - Test name: `shouldPreserveWhitespaceWhenStringsContainSpaces`
   - Input: `' hello '`, `' world '`, `'-'`
   - Expected: `' hello - world '`

4. **Given** strings with special characters, **When** concat is called, **Then** special characters are preserved
   - Test name: `shouldPreserveSpecialCharsWhenStringsContainThem`
   - Input: `'hello@123'`, `'world#456'`, `'_'`
   - Expected: `'hello@123_world#456'`

5. **Given** empty separator, **When** concat is called, **Then** strings are directly concatenated
   - Test name: `shouldConcatenateDirectlyWhenEmptySeparatorProvided`
   - Input: `'hello'`, `'world'`, `''`
   - Expected: `'helloworld'`

6. **Given** multi-character separator, **When** concat is called, **Then** full separator is used
   - Test name: `shouldUseFullSeparatorWhenMultiCharSeparatorProvided`
   - Input: `'hello'`, `'world'`, `' :: '`
   - Expected: `'hello :: world'`

#### filterGreaterThan() Method - Edge Cases

7. **Given** empty array, **When** filterGreaterThan is called, **Then** empty array is returned
   - Test name: `shouldReturnEmptyArrayWhenEmptyArrayProvided`
   - Input: `[]`, threshold `10`
   - Expected: `[]`

8. **Given** array with single element greater than threshold, **When** filterGreaterThan is called, **Then** single element array returned
   - Test name: `shouldReturnSingleElementWhenOnlyOneAboveThreshold`
   - Input: `[15]`, threshold `10`
   - Expected: `[15]`

9. **Given** threshold equal to array value, **When** filterGreaterThan is called, **Then** equal value is NOT included
   - Test name: `shouldExcludeEqualValueWhenThresholdEqualsValue`
   - Input: `[5, 10, 15]`, threshold `10`
   - Expected: `[15]`

10. **Given** negative numbers and negative threshold, **When** filterGreaterThan is called, **Then** correct filtering applied
    - Test name: `shouldFilterNegativeNumbersWhenNegativeThresholdProvided`
    - Input: `[-10, -5, 0, 5, 10]`, threshold `-5`
    - Expected: `[0, 5, 10]`

11. **Given** array with zero and zero threshold, **When** filterGreaterThan is called, **Then** zero is excluded
    - Test name: `shouldExcludeZeroWhenThresholdIsZero`
    - Input: `[-1, 0, 1]`, threshold `0`
    - Expected: `[1]`

12. **Given** array with decimal numbers, **When** filterGreaterThan is called, **Then** correct decimal comparison
    - Test name: `shouldFilterDecimalsWhenDecimalNumbersProvided`
    - Input: `[1.5, 2.7, 3.1, 4.9]`, threshold `3.0`
    - Expected: `[3.1, 4.9]`

**Expected Test Count**: 12 tests minimum for P2

---

### User Story 3 - Advanced/Special Case Tests (Priority: P3)

Test advanced TypeScript scenarios including type safety, Unicode support, and performance edge cases.

**Why this priority**: These tests ensure the code works with TypeScript's type system and handles complex scenarios.

**Independent Test**: Run full test suite (P1+P2+P3) for complete confidence across all scenarios.

**Test Categories**:
- **Unicode/Internationalization**: Accented characters, emojis, multi-byte
- **Performance Edge Cases**: Large arrays, long strings
- **Type Safety**: TypeScript type preservation

**Acceptance Scenarios**:

#### concat() Method - Advanced

1. **Given** Unicode strings with emojis, **When** concat is called, **Then** Unicode is preserved correctly
   - Test name: `shouldPreserveUnicodeWhenStringsContainEmojis`
   - Input: `'hello 👋'`, `'world 🌍'`, `' '`
   - Expected: `'hello 👋 world 🌍'`

2. **Given** strings with accented characters, **When** concat is called, **Then** accents are preserved
   - Test name: `shouldPreserveAccentsWhenStringsContainAccentedChars`
   - Input: `'café'`, `'résumé'`, `'-'`
   - Expected: `'café-résumé'`

3. **Given** very long strings, **When** concat is called, **Then** concatenation works without error
   - Test name: `shouldHandleLongStringsWhenVeryLongStringsProvided`
   - Input: Two strings of 1000+ characters each
   - Expected: Concatenated string of 2000+ characters

#### filterGreaterThan() Method - Advanced

4. **Given** large array (1000+ elements), **When** filterGreaterThan is called, **Then** filtering works efficiently
   - Test name: `shouldFilterLargeArrayWhenThousandsOfElementsProvided`
   - Input: Array of 1000 numbers, threshold `500`
   - Expected: All numbers > 500 returned correctly

5. **Given** array with Number.MAX_SAFE_INTEGER, **When** filterGreaterThan is called, **Then** large numbers handled correctly
   - Test name: `shouldHandleLargeNumbersWhenMaxSafeIntegerProvided`
   - Input: `[Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER]`, threshold `Number.MAX_SAFE_INTEGER - 1`
   - Expected: `[Number.MAX_SAFE_INTEGER]`

**Expected Test Count**: 5 tests minimum for P3

---

### Edge Cases Summary

**TypeScript-Specific Empty/Null Cases**:
- Empty strings (`""`)
- Empty arrays (`[]`)
- Zero (`0`)
- Negative numbers
- Single element arrays

**Whitespace Cases**:
- Leading spaces (`" hello"`)
- Trailing spaces (`"hello "`)
- Multiple spaces in strings
- Whitespace-only separators

**Special Character Cases**:
- Punctuation in strings (`!?.,;:`)
- Numbers with text (`abc123`)
- Symbols (`@#$%^&*`)
- Empty separator (`""`)
- Multi-character separators (`" :: "`)

**Boundary Cases**:
- Threshold equal to array values
- All values below threshold
- All values above threshold
- Single element arrays
- Negative thresholds with negative numbers
- Zero threshold
- Decimal number thresholds

**Unicode/International**:
- Emojis (`👋`, `🌍`)
- Accented characters (`café`, `résumé`)

**Performance Cases**:
- Long strings (1000+ chars)
- Large arrays (1000+ elements)
- Number.MAX_SAFE_INTEGER

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tests MUST verify concat() correctly concatenates two strings with default space separator
- **FR-002**: Tests MUST verify concat() correctly concatenates two strings with custom separator
- **FR-003**: Tests MUST verify concat() handles empty strings appropriately
- **FR-004**: Tests MUST verify concat() preserves whitespace and special characters
- **FR-005**: Tests MUST verify concat() handles Unicode characters (emojis, accents) correctly
- **FR-006**: Tests MUST verify filterGreaterThan() returns only numbers strictly greater than threshold
- **FR-007**: Tests MUST verify filterGreaterThan() excludes numbers equal to threshold
- **FR-008**: Tests MUST verify filterGreaterThan() handles empty arrays correctly
- **FR-009**: Tests MUST verify filterGreaterThan() handles negative numbers and thresholds
- **FR-010**: Tests MUST verify filterGreaterThan() handles decimal numbers correctly
- **FR-011**: Tests MUST verify filterGreaterThan() maintains array order of filtered elements
- **FR-012**: Tests MUST verify both methods maintain TypeScript type safety
- **FR-013**: Each test MUST follow AAA pattern with explicit comments
- **FR-014**: Each test name MUST follow naming convention: shouldDoSomethingWhenConditionMet
- **FR-015**: Tests MUST be independent (no execution order dependencies)

### Test Structure Requirements

- **TR-001**: All tests MUST use AAA (Arrange-Act-Assert) pattern with explicit comments
- **TR-002**: Each test MUST have exactly ONE Act statement
- **TR-003**: Test names MUST be camelCase: `shouldDoSomethingWhenConditionMet`
- **TR-004**: Use TypeScript types in test code: `const input: string = 'test'`
- **TR-005**: Tests MUST be isolated (no shared state, no dependencies on other tests)
- **TR-006**: Use Vitest specific matchers: `expect().toBe()`, `expect().toEqual()`, etc.
- **TR-007**: Test data MUST be strongly typed with TypeScript types
- **TR-008**: Tests organized in describe blocks: one per method

### F.I.R.S.T. Principles Compliance

- **F - Fast**: Individual tests MUST execute in <100ms, full suite <1 second
- **I - Isolated**: Tests MUST have no external dependencies (database, API, filesystem, other tests)
- **R - Repeatable**: Tests MUST produce same results every time
- **S - Self-validating**: Tests MUST automatically pass/fail with clear assertions
- **T - Timely**: Tests MUST be written for existing code in Mock2Utility class

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Code coverage MUST be ≥90% for Mock2Utility class (lines, branches, functions, statements)
- **SC-002**: All tests MUST pass consistently (zero flakiness across 3+ consecutive runs)
- **SC-003**: Test suite execution time MUST be <1 second for all Mock2Utility tests
- **SC-004**: Minimum 23 test cases implemented (6 P1 + 12 P2 + 5 P3)
- **SC-005**: All tests MUST follow AAA pattern with explicit comments
- **SC-006**: All test names MUST follow camelCase naming convention
- **SC-007**: Zero test anti-patterns present
- **SC-008**: All TypeScript types properly used in test code
- **SC-009**: Both methods (concat and filterGreaterThan) have comprehensive test coverage

### Coverage Targets

- **Lines**: ≥90% (target 100%)
- **Branches**: ≥90% (all if/else paths tested)
- **Functions**: 100% (both methods tested)
- **Statements**: ≥90% (all code executed)

---

## Out of Scope

- Integration tests with other classes
- End-to-end tests
- Performance/load testing beyond basic large input validation
- Security testing
- Manual testing scenarios
- UI/UX testing (not applicable)
- Database testing (not applicable)
- Network/API testing (not applicable)

## Assumptions

- Vitest testing framework is already installed and configured
- Mock2Utility class is written in TypeScript and follows TypeScript best practices
- Test coverage tools (v8) are configured and integrated
- CI/CD pipeline runs tests automatically on each commit
- Development environment supports running tests locally with `npm run test`
- Modern Node.js ≥18.x runtime is used
- ES modules (import/export) are used throughout

## Dependencies

- Mock2Utility class (`src/mock2.class.ts`)
- Vitest testing framework
- @vitest/coverage-v8 for coverage reporting
- TypeScript compiler

## Notes

### Test Organization

```typescript
describe('Mock2Utility', () => {
  describe('concat()', () => {
    // P1: Basic Functionality
    test('shouldConcatenateStringsWithDefaultSpaceWhenNoSeparatorProvided', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const str1: string = 'hello';
      const str2: string = 'world';
      
      // Act
      const result: string = mock2.concat(str1, str2);
      
      // Assert
      expect(result).toBe('hello world');
    });
    
    // P2: Edge Cases
    test('shouldHandleEmptyStringsWhenBothStringsEmpty', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const str1: string = '';
      const str2: string = '';
      
      // Act
      const result: string = mock2.concat(str1, str2);
      
      // Assert
      expect(result).toBe(' ');
    });
    
    // P3: Unicode
    test('shouldPreserveUnicodeWhenStringsContainEmojis', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const str1: string = 'hello 👋';
      const str2: string = 'world 🌍';
      
      // Act
      const result: string = mock2.concat(str1, str2);
      
      // Assert
      expect(result).toBe('hello 👋 world 🌍');
    });
  });
  
  describe('filterGreaterThan()', () => {
    // P1: Basic Functionality
    test('shouldReturnNumbersGreaterThanThresholdWhenValidArrayProvided', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const numbers: number[] = [1, 5, 10, 15, 20];
      const threshold: number = 10;
      
      // Act
      const result: number[] = mock2.filterGreaterThan(numbers, threshold);
      
      // Assert
      expect(result).toEqual([15, 20]);
    });
    
    // P2: Edge Cases
    test('shouldReturnEmptyArrayWhenEmptyArrayProvided', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const numbers: number[] = [];
      const threshold: number = 10;
      
      // Act
      const result: number[] = mock2.filterGreaterThan(numbers, threshold);
      
      // Assert
      expect(result).toEqual([]);
    });
    
    // P3: Large Numbers
    test('shouldHandleLargeNumbersWhenMaxSafeIntegerProvided', () => {
      // Arrange
      const mock2 = new Mock2Utility();
      const numbers: number[] = [Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER];
      const threshold: number = Number.MAX_SAFE_INTEGER - 1;
      
      // Act
      const result: number[] = mock2.filterGreaterThan(numbers, threshold);
      
      // Assert
      expect(result).toEqual([Number.MAX_SAFE_INTEGER]);
    });
  });
});
```

### Vitest Matchers

Common matchers for TypeScript tests:
- `expect(value).toBe(expected)` - Strict equality (===)
- `expect(value).toEqual(expected)` - Deep equality (for arrays/objects)
- `expect(array).toHaveLength(n)` - Array length
- `expect(array).toContain(item)` - Array contains element

### Anti-Patterns to Avoid

❌ **NO Logic in Tests**: No if/else, loops, or complex conditionals  
❌ **NO Shared State**: Each test must be independent  
❌ **NO Multiple Acts**: One behavior per test  
❌ **NO Type `any`**: Use proper TypeScript types  
❌ **NO Untyped Variables**: Always declare types  
❌ **NO Test Interdependencies**: Tests must pass in any order

### Constitutional Compliance Checklist

Before proceeding to `/speckit.plan`, verify:

- [x] All user stories organized by priority (P1 → P2 → P3)
- [x] Each priority level is independently testable
- [x] Test naming convention documented: shouldDoSomethingWhenConditionMet (camelCase)
- [x] AAA pattern requirement explicitly stated
- [x] F.I.R.S.T. principles documented
- [x] Coverage threshold ≥90% specified
- [x] Success criteria are measurable
- [x] Edge cases comprehensively listed (23 scenarios)
- [x] Anti-patterns explicitly forbidden
- [x] All functional requirements are testable
- [x] TypeScript-specific considerations included
- [x] Both methods (concat and filterGreaterThan) fully covered
