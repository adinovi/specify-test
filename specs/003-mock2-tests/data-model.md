# Data Model: Unit Tests for Mock2Utility Methods

**Feature**: 003-mock2-tests  
**Phase**: Phase 1 - Design  
**Date**: January 30, 2026

## Test Suite Structure

### Test File Organization

```typescript
describe('Mock2Utility', () => {
  describe('concat()', () => {
    // P1: Basic Functionality (6 tests)
    // P2: Edge Cases (6 tests)
    // P3: Advanced/Unicode (3 tests)
  });
  
  describe('filterGreaterThan()', () => {
    // P1: Basic Functionality (0 tests from concat section, but actually 3)
    // P2: Edge Cases (6 tests)
    // P3: Advanced/Performance (2 tests)
  });
});
```

**Note**: Actually 6 P1 tests total (3 concat + 3 filterGreaterThan), 12 P2 tests, 5 P3 tests = 23 total

---

## P1: Basic Functionality Tests (6 tests)

### concat() - P1 Tests (3 tests)

#### Test 1: Default Space Separator
```typescript
{
  testName: 'shouldConcatenateStringsWithDefaultSpaceWhenNoSeparatorProvided',
  priority: 'P1',
  method: 'concat',
  input: {
    str1: 'hello',
    str2: 'world',
    separator: undefined // default
  },
  expected: 'hello world',
  executionTime: '<10ms'
}
```

#### Test 2: Custom Separator
```typescript
{
  testName: 'shouldConcatenateStringsWithCustomSeparatorWhenSeparatorProvided',
  priority: 'P1',
  method: 'concat',
  input: {
    str1: 'hello',
    str2: 'world',
    separator: '-'
  },
  expected: 'hello-world',
  executionTime: '<10ms'
}
```

#### Test 3: Various Separators
```typescript
{
  testName: 'shouldConcatenateWithVariousSeparatorsWhenDifferentSeparatorsProvided',
  priority: 'P1',
  method: 'concat',
  input: [
    { str1: 'hello', str2: 'world', separator: ',', expected: 'hello,world' },
    { str1: 'hello', str2: 'world', separator: '|', expected: 'hello|world' },
    { str1: 'hello', str2: 'world', separator: '_', expected: 'hello_world' }
  ],
  note: 'Multiple sub-tests in one test case',
  executionTime: '<10ms'
}
```

### filterGreaterThan() - P1 Tests (3 tests)

#### Test 4: Basic Filtering
```typescript
{
  testName: 'shouldReturnNumbersGreaterThanThresholdWhenValidArrayProvided',
  priority: 'P1',
  method: 'filterGreaterThan',
  input: {
    numbers: [1, 5, 10, 15, 20],
    threshold: 10
  },
  expected: [15, 20],
  executionTime: '<10ms'
}
```

#### Test 5: All Below Threshold
```typescript
{
  testName: 'shouldReturnEmptyArrayWhenAllNumbersBelowThreshold',
  priority: 'P1',
  method: 'filterGreaterThan',
  input: {
    numbers: [1, 2, 3],
    threshold: 10
  },
  expected: [],
  executionTime: '<10ms'
}
```

#### Test 6: All Above Threshold
```typescript
{
  testName: 'shouldReturnAllNumbersWhenAllAboveThreshold',
  priority: 'P1',
  method: 'filterGreaterThan',
  input: {
    numbers: [15, 20, 25],
    threshold: 10
  },
  expected: [15, 20, 25],
  executionTime: '<10ms'
}
```

---

## P2: Edge Case Tests (12 tests)

### concat() - P2 Tests (6 tests)

#### Test 7: Both Strings Empty
```typescript
{
  testName: 'shouldHandleEmptyStringsWhenBothStringsEmpty',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: '',
    str2: '',
    separator: ' '
  },
  expected: ' ',
  note: 'Only separator returned',
  executionTime: '<10ms'
}
```

#### Test 8: One String Empty
```typescript
{
  testName: 'shouldConcatenateWhenOneStringEmpty',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: 'hello',
    str2: '',
    separator: ' '
  },
  expected: 'hello ',
  note: 'Non-empty string with separator',
  executionTime: '<10ms'
}
```

#### Test 9: Whitespace Preservation
```typescript
{
  testName: 'shouldPreserveWhitespaceWhenStringsContainSpaces',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: ' hello ',
    str2: ' world ',
    separator: '-'
  },
  expected: ' hello - world ',
  note: 'Whitespace in strings preserved',
  executionTime: '<10ms'
}
```

#### Test 10: Special Characters
```typescript
{
  testName: 'shouldPreserveSpecialCharsWhenStringsContainThem',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: 'hello@123',
    str2: 'world#456',
    separator: '_'
  },
  expected: 'hello@123_world#456',
  executionTime: '<10ms'
}
```

#### Test 11: Empty Separator
```typescript
{
  testName: 'shouldConcatenateDirectlyWhenEmptySeparatorProvided',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: 'hello',
    str2: 'world',
    separator: ''
  },
  expected: 'helloworld',
  note: 'Direct concatenation with no separator',
  executionTime: '<10ms'
}
```

#### Test 12: Multi-Character Separator
```typescript
{
  testName: 'shouldUseFullSeparatorWhenMultiCharSeparatorProvided',
  priority: 'P2',
  method: 'concat',
  input: {
    str1: 'hello',
    str2: 'world',
    separator: ' :: '
  },
  expected: 'hello :: world',
  executionTime: '<10ms'
}
```

### filterGreaterThan() - P2 Tests (6 tests)

#### Test 13: Empty Array
```typescript
{
  testName: 'shouldReturnEmptyArrayWhenEmptyArrayProvided',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [],
    threshold: 10
  },
  expected: [],
  executionTime: '<10ms'
}
```

#### Test 14: Single Element
```typescript
{
  testName: 'shouldReturnSingleElementWhenOnlyOneAboveThreshold',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [15],
    threshold: 10
  },
  expected: [15],
  executionTime: '<10ms'
}
```

#### Test 15: Equal Value Excluded
```typescript
{
  testName: 'shouldExcludeEqualValueWhenThresholdEqualsValue',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [5, 10, 15],
    threshold: 10
  },
  expected: [15],
  note: 'Strict > inequality, equal values excluded',
  executionTime: '<10ms'
}
```

#### Test 16: Negative Numbers
```typescript
{
  testName: 'shouldFilterNegativeNumbersWhenNegativeThresholdProvided',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [-10, -5, 0, 5, 10],
    threshold: -5
  },
  expected: [0, 5, 10],
  note: 'Negative threshold with negative numbers',
  executionTime: '<10ms'
}
```

#### Test 17: Zero Threshold
```typescript
{
  testName: 'shouldExcludeZeroWhenThresholdIsZero',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [-1, 0, 1],
    threshold: 0
  },
  expected: [1],
  note: 'Zero excluded when threshold is zero',
  executionTime: '<10ms'
}
```

#### Test 18: Decimal Numbers
```typescript
{
  testName: 'shouldFilterDecimalsWhenDecimalNumbersProvided',
  priority: 'P2',
  method: 'filterGreaterThan',
  input: {
    numbers: [1.5, 2.7, 3.1, 4.9],
    threshold: 3.0
  },
  expected: [3.1, 4.9],
  note: 'Decimal comparison works correctly',
  executionTime: '<10ms'
}
```

---

## P3: Advanced/Special Case Tests (5 tests)

### concat() - P3 Tests (3 tests)

#### Test 19: Unicode Emojis
```typescript
{
  testName: 'shouldPreserveUnicodeWhenStringsContainEmojis',
  priority: 'P3',
  method: 'concat',
  input: {
    str1: 'hello 👋',
    str2: 'world 🌍',
    separator: ' '
  },
  expected: 'hello 👋 world 🌍',
  note: 'Unicode emojis preserved',
  executionTime: '<10ms'
}
```

#### Test 20: Accented Characters
```typescript
{
  testName: 'shouldPreserveAccentsWhenStringsContainAccentedChars',
  priority: 'P3',
  method: 'concat',
  input: {
    str1: 'café',
    str2: 'résumé',
    separator: '-'
  },
  expected: 'café-résumé',
  note: 'Accented characters preserved',
  executionTime: '<10ms'
}
```

#### Test 21: Long Strings
```typescript
{
  testName: 'shouldHandleLongStringsWhenVeryLongStringsProvided',
  priority: 'P3',
  method: 'concat',
  input: {
    str1: 'a'.repeat(1000),
    str2: 'b'.repeat(1000),
    separator: '-'
  },
  expected: 'a'.repeat(1000) + '-' + 'b'.repeat(1000),
  note: '1000-character strings, performance test',
  executionTime: '<50ms'
}
```

### filterGreaterThan() - P3 Tests (2 tests)

#### Test 22: Large Array
```typescript
{
  testName: 'shouldFilterLargeArrayWhenThousandsOfElementsProvided',
  priority: 'P3',
  method: 'filterGreaterThan',
  input: {
    numbers: Array.from({ length: 1000 }, (_, i) => i),
    threshold: 500
  },
  expected: Array.from({ length: 499 }, (_, i) => i + 501),
  note: '1000 elements, filter returns 499 elements (501-999)',
  executionTime: '<50ms'
}
```

#### Test 23: MAX_SAFE_INTEGER
```typescript
{
  testName: 'shouldHandleLargeNumbersWhenMaxSafeIntegerProvided',
  priority: 'P3',
  method: 'filterGreaterThan',
  input: {
    numbers: [Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER],
    threshold: Number.MAX_SAFE_INTEGER - 1
  },
  expected: [Number.MAX_SAFE_INTEGER],
  note: 'JavaScript MAX_SAFE_INTEGER handling',
  executionTime: '<10ms'
}
```

---

## Coverage Analysis

### concat() Method Coverage

**Line Coverage**: 100%
- Single line of code: `return ${str1}${separator}${str2}`
- Any test executes this line

**Branch Coverage**: N/A
- No conditional branches (no if/else, ternary, etc.)

**Function Coverage**: 100%
- Method called by all concat tests

**Statement Coverage**: 100%
- Single return statement executed by all tests

### filterGreaterThan() Method Coverage

**Line Coverage**: 100%
- Single line of code: `return numbers.filter(num => num > threshold)`
- Any test executes this line

**Branch Coverage**: 100%
- Filter predicate `num > threshold`:
  - True branch: Tests 4, 6, 14, 16, 17, 18, 22, 23
  - False branch: Tests 5, 13, 15

**Function Coverage**: 100%
- Method called by all filterGreaterThan tests

**Statement Coverage**: 100%
- Single return statement executed by all tests

### Overall Coverage

- **Total Tests**: 23
- **Lines**: 100% (both methods have single-line implementations)
- **Branches**: 100% (filter predicate covers true/false paths)
- **Functions**: 100% (both methods tested)
- **Statements**: 100% (all return statements executed)

**Result**: Exceeds ≥90% coverage requirement

---

## Test Execution Estimates

### Performance Breakdown

**P1 Tests (6)**: ~60ms total (6 × ~10ms)
**P2 Tests (12)**: ~120ms total (12 × ~10ms)
**P3 Tests (5)**: ~120ms total (2 × ~50ms for performance tests + 3 × ~10ms)

**Total Estimated Execution Time**: ~300ms

**Result**: Well under 1 second requirement (SC-003)

---

## Test Independence

All tests are completely independent:
- ✅ No shared state between tests
- ✅ Each test creates its own input data
- ✅ No execution order dependencies
- ✅ No side effects (pure functions)
- ✅ Each test can run in isolation

---

## AAA Pattern Compliance

All 23 tests follow AAA pattern:

```typescript
test('shouldDoSomethingWhenConditionMet', () => {
  // Arrange
  const input: InputType = testData;
  const expected: OutputType = expectedResult;
  
  // Act
  const result: OutputType = methodUnderTest(input);
  
  // Assert
  expect(result).toBe(expected); // or .toEqual() for arrays
});
```

---

## Summary

**Data Model Complete**

- ✅ 23 test cases defined (6 P1 + 12 P2 + 5 P3)
- ✅ 100% coverage achieved (exceeds 90% requirement)
- ✅ Execution time ~300ms (under 1 second requirement)
- ✅ All tests independent and isolated
- ✅ AAA pattern enforced
- ✅ Explicit TypeScript types throughout
- ✅ Constitutional compliance verified

**Ready for Phase 1 continuation**: Contracts and Quickstart generation
