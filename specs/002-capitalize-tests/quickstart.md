# Quickstart Guide: Unit Tests for capitalize() Method

**Feature**: Unit Tests for capitalize() Method  
**Branch**: 002-capitalize-tests  
**Date**: January 29, 2026  
**For**: Developers implementing the capitalize() test suite

## Prerequisites

- Node.js ≥18.x installed
- TypeScript knowledge
- Vitest already configured (from feature 001-unit-test)
- Understanding of AAA pattern and F.I.R.S.T. principles (see [constitution](./.specify/memory/constitution.md))

## Setup

**No additional setup required!** All testing infrastructure is already in place from feature 001-unit-test:

- ✅ Vitest ^1.0.0 installed
- ✅ @vitest/coverage-v8 ^1.0.0 installed
- ✅ vitest.config.ts configured with 90% thresholds
- ✅ Test scripts available in package.json
- ✅ tests/unit/ directory structure exists

## Implementation Steps

### Step 1: Open Existing Test File

Open `tests/unit/mock.class.test.ts` (already exists with 39 tests for other methods)

### Step 2: Add capitalize() Test Block

Add a new `describe('capitalize()')` block after the existing `findMax()` tests:

```typescript
describe('MockUtility', () => {
  describe('reverse()', () => { /* existing tests */ });
  describe('sum()', () => { /* existing tests */ });
  describe('multiply()', () => { /* existing tests */ });
  describe('isPalindrome()', () => { /* existing tests */ });
  describe('findMax()', () => { /* existing tests */ });
  
  // ADD NEW TESTS HERE
  describe('capitalize()', () => {
    // Tests go here
  });
});
```

### Step 3: Implement Tests

Copy and adapt the test template below for each test case.

## Test Template

```typescript
describe('capitalize()', () => {
  // P1: Basic Capitalization
  test('shouldCapitalizeEachWordWhenMultipleWordsProvided', () => {
    // Arrange
    const input = 'hello world';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello World');
  });

  test('shouldNormalizeMixedCaseWhenProvided', () => {
    // Arrange
    const input = 'hELLo WoRLD';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello World');
  });

  test('shouldCapitalizeSingleWordWhenProvided', () => {
    // Arrange
    const input = 'hello';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello');
  });

  test('shouldCapitalizeSingleCharacterWhenProvided', () => {
    // Arrange
    const input = 'a';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('A');
  });

  // P2: Edge Cases - Whitespace
  test('shouldReturnEmptyStringWhenEmptyStringProvided', () => {
    // Arrange
    const input = '';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('');
  });

  test('shouldHandleMultipleConsecutiveSpacesWhenProvided', () => {
    // Arrange
    const input = 'hello  world'; // Two spaces
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello  World');
  });

  test('shouldPreserveLeadingSpaceWhenProvided', () => {
    // Arrange
    const input = ' hello';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe(' Hello');
  });

  test('shouldPreserveTrailingSpaceWhenProvided', () => {
    // Arrange
    const input = 'hello ';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello ');
  });

  // P2: Edge Cases - Special Characters
  test('shouldPreserveNumbersWhenMixedWithLetters', () => {
    // Arrange
    const input = 'hello123 world456';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello123 World456');
  });

  test('shouldPreserveSpecialCharactersWhenProvided', () => {
    // Arrange
    const input = 'hello! world?';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello! World?');
  });

  test('shouldTreatHyphenatedAsOneWordWhenProvided', () => {
    // Arrange
    const input = 'hello-world test';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello-world Test');
  });

  // P3: Unicode and International
  test('shouldCapitalizeAccentedCharactersWhenProvided', () => {
    // Arrange
    const input = 'café résumé';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Café Résumé');
  });

  test('shouldPreserveEmojisWhenProvided', () => {
    // Arrange
    const input = 'hello 👋 world 🌍';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello 👋 World 🌍');
  });

  test('shouldHandleMixedUnicodeAndAsciiWhenProvided', () => {
    // Arrange
    const input = 'hello ñoño world';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello Ñoño World');
  });
});
```

## Running Tests

### Run All Tests (Including New capitalize() Tests)

```bash
npm run test
```

### Run Tests in Watch Mode

```bash
npm run test
```
(Vitest watch mode is default)

### Run Tests Once

```bash
npm run test:run
```

### Generate Coverage Report

```bash
npm run test:coverage
```

Expected output:
```
File           | % Stmts | % Branch | % Funcs | % Lines
---------------|---------|----------|---------|----------
mock.class.ts  |     100 |      100 |     100 |     100
```

### Open Coverage UI

```bash
npm run test:ui
```

## Verification Checklist

After implementing tests, verify:

- [ ] All 14 test cases implemented
- [ ] All tests follow AAA pattern with explicit comments
- [ ] Test names follow `should[ExpectedBehavior]When[StateUnderTest]` convention
- [ ] Run `npm run test:run` → All 53 tests pass (39 existing + 14 new)
- [ ] Run `npm run test:coverage` → Coverage ≥90% (target 100%)
- [ ] Test suite execution time <1 second
- [ ] No console warnings or errors
- [ ] All tests are independent (can run in any order)

## Expected Results

**Test Summary**:
```
Test Files  1 passed (1)
     Tests  53 passed (53)
  Duration  <1s
```

**Coverage Summary**:
```
File           | % Stmts | % Branch | % Funcs | % Lines
---------------|---------|----------|---------|----------
mock.class.ts  |     100 |      100 |     100 |     100
```

**Execution Time**: < 1 second (requirement: < 1 second ✅)

## Test Organization

```
tests/unit/mock.class.test.ts
└── describe('MockUtility')
    ├── describe('reverse()') - 6 tests (existing)
    ├── describe('sum()') - 9 tests (existing)
    ├── describe('multiply()') - 7 tests (existing)
    ├── describe('isPalindrome()') - 7 tests (existing)
    ├── describe('findMax()') - 10 tests (existing)
    └── describe('capitalize()') - 14 tests (NEW)
        ├── P1: Basic (4 tests)
        ├── P2: Whitespace (4 tests)
        ├── P2: Special Chars (3 tests)
        └── P3: Unicode (3 tests)
```

## Common Issues and Solutions

### Issue 1: Tests Not Found

**Problem**: Vitest doesn't detect new tests

**Solution**: Ensure test file is in `tests/**/*.test.ts` pattern (already correct)

### Issue 2: Import Errors

**Problem**: Cannot import MockUtility

**Solution**: Import path is `../../src/mock.class` (already established in existing tests)

### Issue 3: Coverage Below 90%

**Problem**: Coverage report shows <90%

**Solution**: Check which test cases are missing by reviewing coverage HTML report in `coverage/` directory

### Issue 4: Emoji Test Failures

**Problem**: Emoji preservation test fails

**Solution**: Verify your terminal/editor supports UTF-8 encoding. Emojis should be preserved as-is by capitalize() method.

### Issue 5: Accented Characters Not Capitalizing

**Problem**: `'café'` → `'Café'` fails

**Solution**: This depends on JavaScript engine Unicode support. Modern Node.js (≥18.x) supports this correctly.

## Best Practices

1. **One Assertion Per Test**: Each test should have exactly one `expect()` statement
2. **Clear Test Names**: Name should describe expected behavior and input state
3. **Explicit Comments**: AAA comments are mandatory (not optional)
4. **Isolated Tests**: No shared state between tests
5. **Fast Execution**: Each test should complete in <10ms
6. **Meaningful Inputs**: Use realistic test data, not random strings

## Next Steps

After completing implementation:

1. Run `npm run test:coverage` to verify ≥90% coverage
2. Review coverage HTML report in `coverage/` directory
3. Ensure all constitutional requirements met (AAA, F.I.R.S.T., naming)
4. Commit changes with descriptive message
5. Create pull request referencing feature branch `002-capitalize-tests`

## Resources

- **Constitution**: `.specify/memory/constitution.md` - Testing principles
- **Existing Tests**: `tests/unit/mock.class.test.ts` - Examples of AAA pattern
- **Vitest Docs**: https://vitest.dev/
- **Contract**: `specs/002-capitalize-tests/contracts/capitalize.md` - Method behavior

## Summary

- **Framework**: Vitest (already configured)
- **Test File**: `tests/unit/mock.class.test.ts` (extend existing)
- **Test Count**: 14 new tests (total: 53)
- **Coverage Target**: ≥90% (aim for 100%)
- **Execution Time**: <1 second
- **Pattern**: AAA with explicit comments
- **Naming**: should[ExpectedBehavior]When[StateUnderTest]

Happy testing! 🎯
