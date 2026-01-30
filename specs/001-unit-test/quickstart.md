# Quickstart Guide: Unit Tests for MockUtility Class

**Feature**: Unit Tests for MockUtility Class  
**Branch**: 001-unit-test  
**Date**: January 29, 2026  
**For**: Developers implementing the test suite

## Prerequisites

- Node.js ≥18.x installed
- TypeScript knowledge
- Understanding of AAA pattern and F.I.R.S.T. principles (see [constitution](./.specify/memory/constitution.md))

## Setup

### 1. Install Dependencies

```bash
npm install --save-dev vitest @vitest/coverage-v8 typescript
```

### 2. Create Vitest Configuration

Create `vitest.config.ts` in project root:

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['**/*.test.ts', '**/*.spec.ts'],
      thresholds: {
        lines: 90,
        branches: 90,
        functions: 90,
        statements: 90
      }
    }
  }
});
```

### 3. Update package.json Scripts

Add test scripts to `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:run": "vitest run"
  }
}
```

### 4. Create Test Directory Structure

```bash
mkdir -p tests/unit
```

## Implementation Guide

### Test File Template

Create `tests/unit/mock.class.test.ts`:

```typescript
import { describe, test, expect } from 'vitest';
import { MockUtility } from '../../src/mock.class';

describe('MockUtility', () => {
  describe('reverse()', () => {
    test('shouldReverseStringWhenValidInputProvided', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'hello';
      
      // Act
      const result = utility.reverse(input);
      
      // Assert
      expect(result).toBe('olleh');
    });

    test('shouldReturnEmptyStringWhenEmptyInputProvided', () => {
      // Arrange
      const utility = new MockUtility();
      const input = '';
      
      // Act
      const result = utility.reverse(input);
      
      // Assert
      expect(result).toBe('');
    });

    test('shouldHandleUnicodeCharactersWhenReversing', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'café';
      
      // Act
      const result = utility.reverse(input);
      
      // Assert
      expect(result).toBe('éfac');
    });

    test('shouldHandleEmojisWhenReversing', () => {
      // Arrange
      const utility = new MockUtility();
      const input = '👋🌍';
      
      // Act
      const result = utility.reverse(input);
      
      // Assert
      expect(result).toBe('🌍👋');
    });
  });

  describe('sum()', () => {
    test('shouldCalculateSumWhenArrayHasMultipleElements', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [1, 2, 3, 4, 5];
      
      // Act
      const result = utility.sum(numbers);
      
      // Assert
      expect(result).toBe(15);
    });

    test('shouldReturnZeroWhenArrayIsEmpty', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers: number[] = [];
      
      // Act
      const result = utility.sum(numbers);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldHandleNegativeNumbersWhenSumming', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [-5, -2, -10];
      
      // Act
      const result = utility.sum(numbers);
      
      // Assert
      expect(result).toBe(-17);
    });

    test('shouldReturnNaNWhenArrayContainsNaN', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [1, 2, NaN, 4];
      
      // Act
      const result = utility.sum(numbers);
      
      // Assert
      expect(result).toBe(NaN);
    });

    test('shouldReturnInfinityWhenArrayContainsInfinity', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [1, 2, Infinity];
      
      // Act
      const result = utility.sum(numbers);
      
      // Assert
      expect(result).toBe(Infinity);
    });
  });

  describe('multiply()', () => {
    test('shouldMultiplyTwoPositiveNumbers', () => {
      // Arrange
      const utility = new MockUtility();
      const a = 5;
      const b = 3;
      
      // Act
      const result = utility.multiply(a, b);
      
      // Assert
      expect(result).toBe(15);
    });

    test('shouldReturnZeroWhenMultiplyingByZero', () => {
      // Arrange
      const utility = new MockUtility();
      const a = 0;
      const b = 10;
      
      // Act
      const result = utility.multiply(a, b);
      
      // Assert
      expect(result).toBe(0);
    });

    test('shouldHandleNegativeNumbersWhenMultiplying', () => {
      // Arrange
      const utility = new MockUtility();
      const a = -3;
      const b = -4;
      
      // Act
      const result = utility.multiply(a, b);
      
      // Assert
      expect(result).toBe(12);
    });

    test('shouldHandleDecimalNumbersWhenMultiplying', () => {
      // Arrange
      const utility = new MockUtility();
      const a = 2.5;
      const b = 4;
      
      // Act
      const result = utility.multiply(a, b);
      
      // Assert
      expect(result).toBe(10);
    });
  });

  describe('isPalindrome()', () => {
    test('shouldReturnTrueWhenStringIsPalindrome', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'racecar';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnFalseWhenStringIsNotPalindrome', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'hello';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(false);
    });

    test('shouldIgnoreCaseWhenCheckingPalindrome', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'RaceCar';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldIgnoreSpecialCharactersWhenCheckingPalindrome', () => {
      // Arrange
      const utility = new MockUtility();
      const input = 'A man, a plan, a canal: Panama';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnTrueWhenStringIsEmpty', () => {
      // Arrange
      const utility = new MockUtility();
      const input = '';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });

    test('shouldReturnTrueWhenStringHasOnlySpecialCharacters', () => {
      // Arrange
      const utility = new MockUtility();
      const input = '!@#$%';
      
      // Act
      const result = utility.isPalindrome(input);
      
      // Assert
      expect(result).toBe(true);
    });
  });

  describe('findMax()', () => {
    test('shouldFindMaximumInArrayWithPositiveNumbers', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [10, 5, 20, 3];
      
      // Act
      const result = utility.findMax(numbers);
      
      // Assert
      expect(result).toBe(20);
    });

    test('shouldReturnNullWhenArrayIsEmpty', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers: number[] = [];
      
      // Act
      const result = utility.findMax(numbers);
      
      // Assert
      expect(result).toBe(null);
    });

    test('shouldFindMaximumInArrayWithNegativeNumbers', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [-5, -2, -10];
      
      // Act
      const result = utility.findMax(numbers);
      
      // Assert
      expect(result).toBe(-2);
    });

    test('shouldHandleDuplicateMaximumValues', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [5, 10, 10, 3];
      
      // Act
      const result = utility.findMax(numbers);
      
      // Assert
      expect(result).toBe(10);
    });

    test('shouldReturnNaNWhenArrayContainsNaN', () => {
      // Arrange
      const utility = new MockUtility();
      const numbers = [1, 2, NaN, 4];
      
      // Act
      const result = utility.findMax(numbers);
      
      // Assert
      expect(result).toBe(NaN);
    });
  });
});
```

## Running Tests

### Run Tests in Watch Mode

```bash
npm test
```

### Run Tests Once

```bash
npm run test:run
```

### Generate Coverage Report

```bash
npm run test:coverage
```

### Open UI Mode (Interactive)

```bash
npm run test:ui
```

## Testing Checklist

Before committing, verify:

- [ ] All tests follow AAA pattern with explicit comments
- [ ] Test names follow `should[ExpectedBehavior]When[StateUnderTest]` convention
- [ ] All 5 methods have minimum 3 test cases each
- [ ] Edge cases covered (empty inputs, NaN, Infinity, Unicode, special chars)
- [ ] Coverage meets 90% threshold (lines, branches, functions, statements)
- [ ] All tests pass
- [ ] No test dependencies (each test independent)
- [ ] Test suite completes in < 5 seconds
- [ ] No logic in tests (no if/else, loops)
- [ ] Each test has ONE act operation

## Success Criteria Reference

From [spec.md](spec.md):

- **SC-001**: All five methods have passing tests ✓
- **SC-002**: 90% code coverage achieved ✓
- **SC-003**: All edge cases have tests ✓
- **SC-004**: Suite completes in < 5 seconds ✓
- **SC-005**: Each method has ≥3 test cases ✓
- **SC-006**: Zero test failures ✓
- **SC-007**: Clear test descriptions ✓

## Common Issues

### Issue: Coverage Below 90%

**Solution**: Run `npm run test:coverage` and check the HTML report in `coverage/index.html`. Add tests for uncovered branches.

### Issue: Tests Failing

**Solution**: Check that MockUtility class exports are correct and method signatures match contracts in `contracts/` directory.

### Issue: Slow Test Execution

**Solution**: Ensure no external dependencies or file I/O. All methods should be pure functions.

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Constitution](./.specify/memory/constitution.md)
- [Contracts](contracts/)
- [Data Model](data-model.md)
- [Research](research.md)

## Next Steps

After tests pass with 90% coverage:
1. Review test quality against constitution
2. Commit test file and configuration
3. Set up CI/CD to run tests automatically
4. Update documentation with test results
