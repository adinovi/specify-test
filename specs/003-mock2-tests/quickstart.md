# Quick Start: Mock2Utility Unit Tests

**Feature**: 003-mock2-tests  
**Branch**: 003-mock2-tests  
**Implementation Date**: January 30, 2026

## Overview

This guide demonstrates how to implement comprehensive unit tests for the Mock2Utility class, which provides two utility methods: `concat()` for string concatenation and `filterGreaterThan()` for array filtering.

**Testing Framework**: Vitest 1.0.0  
**Target Coverage**: ≥90% (aiming for 100%)  
**Test File**: `tests/unit/mock2.class.test.ts`  
**Total Tests**: 23 (6 P1 + 12 P2 + 5 P3)

## Prerequisites

- TypeScript 5.0+ configured
- Vitest 1.0.0 and @vitest/coverage-v8 installed
- Node.js ≥18.x
- Existing project structure with tests/unit/ directory

## Test File Setup

Create the test file at `tests/unit/mock2.class.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { Mock2Utility } from '../../src/mock2.class';

describe('Mock2Utility', () => {
  // All tests go here
});
```

## Test Implementation Pattern

All tests follow the **AAA pattern** (Arrange-Act-Assert):
- **Arrange**: Set up test data and dependencies
- **Act**: Execute the method under test
- **Assert**: Verify the expected outcome

## P1 Tests: Core Functionality

### Test 1: concat() with Default Separator

```typescript
it('concatenatesWithDefaultSpaceSeparator', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = 'hello';
  const str2 = 'world';

  // Act
  const result = mock2.concat(str1, str2);

  // Assert
  expect(result).toBe('hello world');
});
```

**What it tests**: Default behavior with space separator  
**Expected**: 'hello world'  
**Execution**: <10ms

### Test 2: concat() with Custom Separator

```typescript
it('concatenatesWithCustomSeparator', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = 'hello';
  const str2 = 'world';
  const separator = '-';

  // Act
  const result = mock2.concat(str1, str2, separator);

  // Assert
  expect(result).toBe('hello-world');
});
```

**What it tests**: Custom separator functionality  
**Expected**: 'hello-world'  
**Execution**: <10ms

### Test 3: concat() with Various Separators

```typescript
it('concatenatesWithVariousSeparators', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = 'foo';
  const str2 = 'bar';

  // Act
  const result1 = mock2.concat(str1, str2, ',');
  const result2 = mock2.concat(str1, str2, '|');
  const result3 = mock2.concat(str1, str2, ' :: ');

  // Assert
  expect(result1).toBe('foo,bar');
  expect(result2).toBe('foo|bar');
  expect(result3).toBe('foo :: bar');
});
```

**What it tests**: Multiple separator types  
**Expected**: Different concatenation formats  
**Execution**: <10ms

### Test 4: filterGreaterThan() Basic Filtering

```typescript
it('filtersNumbersGreaterThanThreshold', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const numbers = [1, 5, 10, 15, 20];
  const threshold = 10;

  // Act
  const result = mock2.filterGreaterThan(numbers, threshold);

  // Assert
  expect(result).toEqual([15, 20]);
});
```

**What it tests**: Basic filtering with > inequality  
**Expected**: [15, 20]  
**Execution**: <10ms

### Test 5: filterGreaterThan() All Below Threshold

```typescript
it('returnsEmptyArrayWhenAllBelowThreshold', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const numbers = [1, 2, 3];
  const threshold = 10;

  // Act
  const result = mock2.filterGreaterThan(numbers, threshold);

  // Assert
  expect(result).toEqual([]);
});
```

**What it tests**: Empty result when all values below threshold  
**Expected**: []  
**Execution**: <10ms

### Test 6: filterGreaterThan() All Above Threshold

```typescript
it('returnsAllElementsWhenAllAboveThreshold', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const numbers = [15, 20, 25];
  const threshold = 10;

  // Act
  const result = mock2.filterGreaterThan(numbers, threshold);

  // Assert
  expect(result).toEqual([15, 20, 25]);
});
```

**What it tests**: All elements pass filter  
**Expected**: [15, 20, 25]  
**Execution**: <10ms

## P2 Tests: Edge Cases (Examples)

### concat() Edge Case: Empty Strings

```typescript
it('handlesBothStringsEmpty', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = '';
  const str2 = '';
  const separator = ',';

  // Act
  const result = mock2.concat(str1, str2, separator);

  // Assert
  expect(result).toBe(',');
});
```

**What it tests**: Empty string edge case  
**Expected**: ',' (separator only)  
**Execution**: <10ms

### concat() Edge Case: Special Characters

```typescript
it('handlesSpecialCharacters', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = '@#$%';
  const str2 = '^&*';
  const separator = ' ';

  // Act
  const result = mock2.concat(str1, str2, separator);

  // Assert
  expect(result).toBe('@#$% ^&*');
});
```

**What it tests**: Special character preservation  
**Expected**: '@#$% ^&*'  
**Execution**: <10ms

### filterGreaterThan() Edge Case: Empty Array

```typescript
it('handlesEmptyArray', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const numbers: number[] = [];
  const threshold = 10;

  // Act
  const result = mock2.filterGreaterThan(numbers, threshold);

  // Assert
  expect(result).toEqual([]);
});
```

**What it tests**: Empty array input  
**Expected**: []  
**Execution**: <10ms

### filterGreaterThan() Edge Case: Equal Values Excluded

```typescript
it('excludesValuesEqualToThreshold', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const numbers = [5, 10, 15];
  const threshold = 10;

  // Act
  const result = mock2.filterGreaterThan(numbers, threshold);

  // Assert
  expect(result).toEqual([15]);
  expect(result).not.toContain(10); // 10 is NOT included
});
```

**What it tests**: Strict > inequality (not >=)  
**Expected**: [15] (10 excluded)  
**Execution**: <10ms

## P3 Tests: Advanced Cases (Examples)

### concat() Unicode Handling

```typescript
it('handlesUnicodeEmojis', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const str1 = 'hello 👋';
  const str2 = 'world 🌍';
  const separator = ' ';

  // Act
  const result = mock2.concat(str1, str2, separator);

  // Assert
  expect(result).toBe('hello 👋 world 🌍');
});
```

**What it tests**: Unicode emoji support  
**Expected**: 'hello 👋 world 🌍'  
**Execution**: <10ms

### filterGreaterThan() Large Array Performance

```typescript
it('handlesLargeArrayEfficiently', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  const largeArray = Array.from({ length: 1000 }, (_, i) => i);
  const threshold = 500;

  // Act
  const startTime = performance.now();
  const result = mock2.filterGreaterThan(largeArray, threshold);
  const executionTime = performance.now() - startTime;

  // Assert
  expect(result).toHaveLength(499); // 501-999 inclusive
  expect(result[0]).toBe(501);
  expect(result[result.length - 1]).toBe(999);
  expect(executionTime).toBeLessThan(50); // Should be very fast
});
```

**What it tests**: Performance with 1000 elements  
**Expected**: 499 elements (501-999), <50ms  
**Execution**: ~40ms

## Running Tests

### Run All Tests
```bash
npm run test
```

### Run with Coverage
```bash
npm run test:coverage
```

### Run Specific Test File
```bash
npm run test tests/unit/mock2.class.test.ts
```

### Run Tests in Watch Mode
```bash
npm run test -- --watch
```

## Expected Coverage Report

```
File                 | % Stmts | % Branch | % Funcs | % Lines
---------------------|---------|----------|---------|--------
src/mock2.class.ts   |   100   |   100    |   100   |   100
```

**Total Coverage**: 100%
- All methods tested
- All code paths covered
- All edge cases validated

## Debugging Tests

### Using VS Code Debugger

1. Set breakpoints in test file
2. Use "Debug Test" button in CodeLens
3. Step through AAA phases

### Using console.log

```typescript
it('debugExample', () => {
  const mock2 = new Mock2Utility();
  const result = mock2.concat('hello', 'world');
  
  console.log('Result:', result);
  
  expect(result).toBe('hello world');
});
```

## Common Pitfalls & Solutions

### Pitfall 1: Testing with >= Instead of >

❌ **Wrong**:
```typescript
// Expecting 10 to be included
expect(mock2.filterGreaterThan([5, 10, 15], 10)).toEqual([10, 15]);
```

✅ **Correct**:
```typescript
// 10 is NOT included (strict > inequality)
expect(mock2.filterGreaterThan([5, 10, 15], 10)).toEqual([15]);
```

### Pitfall 2: Assuming Array Mutation

❌ **Wrong**:
```typescript
const numbers = [1, 5, 10, 15, 20];
const result = mock2.filterGreaterThan(numbers, 10);
// Expecting numbers to be modified
expect(numbers).toEqual([15, 20]);
```

✅ **Correct**:
```typescript
const numbers = [1, 5, 10, 15, 20];
const result = mock2.filterGreaterThan(numbers, 10);
// Original array unchanged
expect(numbers).toEqual([1, 5, 10, 15, 20]);
// New array returned
expect(result).toEqual([15, 20]);
```

### Pitfall 3: Missing AAA Comments

❌ **Wrong**:
```typescript
it('test', () => {
  const mock2 = new Mock2Utility();
  const result = mock2.concat('a', 'b');
  expect(result).toBe('a b');
});
```

✅ **Correct**:
```typescript
it('concatenatesWithDefaultSpaceSeparator', () => {
  // Arrange
  const mock2 = new Mock2Utility();
  
  // Act
  const result = mock2.concat('a', 'b');
  
  // Assert
  expect(result).toBe('a b');
});
```

### Pitfall 4: Non-Descriptive Test Names

❌ **Wrong**:
```typescript
it('test1', () => { /* ... */ });
it('test2', () => { /* ... */ });
```

✅ **Correct**:
```typescript
it('concatenatesWithDefaultSpaceSeparator', () => { /* ... */ });
it('concatenatesWithCustomSeparator', () => { /* ... */ });
```

## Test Checklist

Before committing tests, verify:

- ✅ All 23 tests implemented
- ✅ All tests use AAA pattern with comments
- ✅ All test names are camelCase and descriptive
- ✅ Coverage ≥90% (aiming for 100%)
- ✅ Total execution time <1 second
- ✅ No test interdependencies
- ✅ No shared mutable state
- ✅ All edge cases covered
- ✅ TypeScript types explicit (no `any`)
- ✅ No logic in test bodies (only setup/assert)

## Next Steps

After implementing tests:

1. Run `npm run test:coverage` to verify 100% coverage
2. Review execution time (should be ~300ms total)
3. Commit with message: `test: add comprehensive Mock2Utility unit tests`
4. Push to branch `003-mock2-tests`
5. Create PR for review

## References

- [Feature Spec](./spec.md) - Complete requirements
- [Data Model](./data-model.md) - All 23 test case definitions
- [Contract: concat()](./contracts/concat.md) - concat() method specification
- [Contract: filterGreaterThan()](./contracts/filterGreaterThan.md) - filterGreaterThan() method specification
- [Implementation Plan](./plan.md) - Overall project plan
- [Constitution](./.specify/memory/constitution.md) - Testing principles

## Support

For questions or issues:
- Review existing test examples in `tests/unit/`
- Check [Vitest documentation](https://vitest.dev/)
- Refer to TypeScript type checking guidelines
- Consult team coding standards
