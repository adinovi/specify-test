# Data Model: Unit Tests for capitalize() Method

**Feature**: Unit Tests for capitalize() Method  
**Branch**: 002-capitalize-tests  
**Date**: January 29, 2026

## Overview

This document defines the test structure and organization for the capitalize() method tests. Since this is a testing feature, the "entities" are test cases and their organization.

## Test Entities

### TestSuite: capitalize()

**Purpose**: Container for all capitalize() method test cases

**Organization**: Nested within MockUtility test suite in `tests/unit/mock.class.test.ts`

**Structure**:
```typescript
describe('MockUtility', () => {
  describe('capitalize()', () => {
    // Test cases organized by category
  });
});
```

**Attributes**:
- **Suite Name**: 'capitalize()'
- **Total Test Cases**: Minimum 10 (per SC-005)
- **Execution Time**: <1 second (per SC-003)
- **Coverage Target**: ≥90% (per SC-001)

---

### TestCase: Individual Test

**Purpose**: Single test scenario verifying specific behavior

**Naming Convention**: `should[ExpectedBehavior]When[StateUnderTest]`

**Structure** (AAA Pattern):
```typescript
test('should[ExpectedBehavior]When[StateUnderTest]', () => {
  // Arrange
  const input = [test data];
  
  // Act
  const result = mockUtility.capitalize(input);
  
  // Assert
  expect(result).toBe([expected output]);
});
```

**Attributes**:
- **Test Name**: Descriptive string following naming convention
- **Input**: String value to capitalize
- **Expected Output**: String value with expected capitalization
- **Assertion**: Single expect() statement

---

## Test Case Categories

### Category 1: Basic Capitalization (P1 - MVP)

**Test Cases**:
1. **shouldCapitalizeEachWordWhenMultipleWordsProvided**
   - Input: `'hello world'`
   - Expected: `'Hello World'`
   
2. **shouldNormalizeMixedCaseWhenProvided**
   - Input: `'hELLo WoRLD'`
   - Expected: `'Hello World'`
   
3. **shouldCapitalizeSingleWordWhenProvided**
   - Input: `'hello'`
   - Expected: `'Hello'`

4. **shouldCapitalizeSingleCharacterWhenProvided**
   - Input: `'a'`
   - Expected: `'A'`

---

### Category 2: Edge Cases - Whitespace (P2)

**Test Cases**:
5. **shouldReturnEmptyStringWhenEmptyStringProvided**
   - Input: `''`
   - Expected: `''`

6. **shouldHandleMultipleConsecutiveSpacesWhenProvided**
   - Input: `'hello  world'` (two spaces)
   - Expected: `'Hello  World'`
   
7. **shouldPreserveLeadingSpaceWhenProvided**
   - Input: `' hello'`
   - Expected: `' Hello'`

8. **shouldPreserveTrailingSpaceWhenProvided**
   - Input: `'hello '`
   - Expected: `'Hello '`

---

### Category 3: Edge Cases - Special Characters (P2)

**Test Cases**:
9. **shouldPreserveNumbersWhenMixedWithLetters**
   - Input: `'hello123 world456'`
   - Expected: `'Hello123 World456'`

10. **shouldPreserveSpecialCharactersWhenProvided**
    - Input: `'hello! world?'`
    - Expected: `'Hello! World?'`

11. **shouldTreatHyphenatedAsOneWordWhenProvided**
    - Input: `'hello-world test'`
    - Expected: `'Hello-world Test'`
    - Note: Hyphen doesn't split words

---

### Category 4: Unicode and International (P3)

**Test Cases**:
12. **shouldCapitalizeAccentedCharactersWhenProvided**
    - Input: `'café résumé'`
    - Expected: `'Café Résumé'`

13. **shouldPreserveEmojisWhenProvided**
    - Input: `'hello 👋 world 🌍'`
    - Expected: `'Hello 👋 World 🌍'`

14. **shouldHandleMixedUnicodeAndAsciiWhenProvided**
    - Input: `'hello ñoño world'`
    - Expected: `'Hello Ñoño World'`

---

## Test Data Structure

### Input/Output Pairs

Each test case follows this pattern:

```typescript
interface TestCase {
  name: string;           // Test method name
  input: string;          // Input to capitalize()
  expected: string;       // Expected output
  category: string;       // P1, P2, or P3
}
```

**Example Test Cases Table**:

| Category | Test Name | Input | Expected |
|----------|-----------|-------|----------|
| P1 | shouldCapitalizeEachWordWhenMultipleWordsProvided | `'hello world'` | `'Hello World'` |
| P1 | shouldNormalizeMixedCaseWhenProvided | `'hELLo WoRLD'` | `'Hello World'` |
| P1 | shouldCapitalizeSingleWordWhenProvided | `'hello'` | `'Hello'` |
| P1 | shouldCapitalizeSingleCharacterWhenProvided | `'a'` | `'A'` |
| P2 | shouldReturnEmptyStringWhenEmptyStringProvided | `''` | `''` |
| P2 | shouldHandleMultipleConsecutiveSpacesWhenProvided | `'hello  world'` | `'Hello  World'` |
| P2 | shouldPreserveLeadingSpaceWhenProvided | `' hello'` | `' Hello'` |
| P2 | shouldPreserveTrailingSpaceWhenProvided | `'hello '` | `'Hello '` |
| P2 | shouldPreserveNumbersWhenMixedWithLetters | `'hello123 world456'` | `'Hello123 World456'` |
| P2 | shouldPreserveSpecialCharactersWhenProvided | `'hello! world?'` | `'Hello! World?'` |
| P2 | shouldTreatHyphenatedAsOneWordWhenProvided | `'hello-world test'` | `'Hello-world Test'` |
| P3 | shouldCapitalizeAccentedCharactersWhenProvided | `'café résumé'` | `'Café Résumé'` |
| P3 | shouldPreserveEmojisWhenProvided | `'hello 👋 world 🌍'` | `'Hello 👋 World 🌍'` |
| P3 | shouldHandleMixedUnicodeAndAsciiWhenProvided | `'hello ñoño world'` | `'Hello Ñoño World'` |

**Total Test Cases**: 14 (exceeds minimum of 10)

---

## Test Execution Model

### Execution Flow

1. **Setup**: Create MockUtility instance (shared across all tests)
2. **Arrange**: Prepare input string
3. **Act**: Call `mockUtility.capitalize(input)`
4. **Assert**: Verify result matches expected output
5. **Teardown**: None needed (stateless function)

### Test Independence

- **No shared state**: Each test has own input/expected values
- **No execution order dependency**: Tests can run in any order
- **Deterministic**: Same input always produces same output
- **Isolated**: No external dependencies

---

## Coverage Mapping

### Method Coverage

**capitalize() method**:
```typescript
capitalize(str: string): string {
  return str
    .split(' ')                                    // Line 1
    .map(word =>                                   // Line 2
      word.charAt(0).toUpperCase() +              // Line 3 - Branch 1
      word.slice(1).toLowerCase()                  // Line 4 - Branch 2
    )
    .join(' ');                                    // Line 5
}
```

**Coverage by Test Category**:
- **P1 Tests**: Lines 1-5 (basic flow)
- **P2 Tests**: Lines 3-4 (empty word handling, special characters)
- **P3 Tests**: Lines 3-4 (Unicode character handling)

**Target**: 100% line coverage (5/5 lines), 100% branch coverage

---

## Validation Rules

### Test Quality Checks

Each test must satisfy:
- ✅ AAA pattern with explicit comments
- ✅ Naming convention: should[ExpectedBehavior]When[StateUnderTest]
- ✅ Single assertion per test
- ✅ No logic in test (no if/else, loops)
- ✅ Execution time < 100ms (F.I.R.S.T. - Fast)
- ✅ Independent from other tests (F.I.R.S.T. - Isolated)

### Success Criteria Validation

- **SC-001**: Coverage ≥90% ✅ (target 100%)
- **SC-002**: All edge cases have tests ✅ (14 test cases)
- **SC-003**: Suite execution <1 second ✅ (14 tests × <10ms = <140ms)
- **SC-004**: Constitutional compliance ✅ (AAA, F.I.R.S.T., naming)
- **SC-005**: Minimum 10 test cases ✅ (14 provided)
- **SC-006**: Zero flakiness ✅ (deterministic string operations)

---

## Summary

- **Total Test Cases**: 14
- **Categories**: 3 (P1: Basic, P2: Edge Cases, P3: Unicode)
- **Expected Coverage**: 100% (lines, branches, functions, statements)
- **Expected Execution Time**: <200ms for all tests
- **Constitutional Compliance**: ✅ All requirements met
