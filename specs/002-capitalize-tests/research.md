# Research: Unit Tests for capitalize() Method

**Feature**: Unit Tests for capitalize() Method  
**Branch**: 002-capitalize-tests  
**Date**: January 29, 2026

## Overview

This document consolidates research findings for implementing unit tests for the capitalize() method in the MockUtility class. Since the testing infrastructure (Vitest) is already established from feature 001-unit-test, research focuses on capitalize()-specific test patterns and edge cases.

## Research Tasks Completed

### 1. Testing Framework Reuse

**Decision**: Reuse existing Vitest setup from 001-unit-test

**Rationale**:
- Vitest ^1.0.0 and @vitest/coverage-v8 ^1.0.0 already installed
- Configuration file `vitest.config.ts` already exists with 90% coverage thresholds
- Test scripts already defined in package.json
- Tests directory structure (`tests/unit/`) already created
- Same constitutional requirements apply

**No additional setup needed**: All infrastructure from 001-unit-test is reusable.

### 2. capitalize() Method Implementation Analysis

**Current Implementation** (from `src/mock.class.ts`):
```typescript
capitalize(str: string): string {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
```

**Implementation Characteristics**:
- Splits on single space character (` `)
- Capitalizes first character with `charAt(0).toUpperCase()`
- Lowercases remaining characters with `slice(1).toLowerCase()`
- Joins with single space

**Implications for Testing**:
- **Multiple spaces**: Will create empty strings in array → empty word handling
- **Leading/trailing spaces**: Will create empty strings → test boundary behavior
- **Empty string**: Returns empty string (no words to process)
- **Single character**: Works correctly (slice(1) returns empty string)
- **Special characters**: Non-alphabetic characters unchanged by toUpperCase/toLowerCase
- **Unicode**: JavaScript toUpperCase/toLowerCase support most common accented characters
- **Emojis**: Preserved as-is (not alphabetic)
- **Tabs/newlines**: NOT split (only space splits), remain within words

### 3. Edge Case Categorization

**Decision**: Group edge cases into three test categories

**Category 1 - Whitespace Handling**:
- Empty string
- Single space
- Multiple consecutive spaces
- Leading/trailing spaces
- String with only spaces

**Category 2 - Special Characters**:
- Numbers mixed with letters
- Punctuation marks
- Special symbols
- Hyphenated words (treated as single word)

**Category 3 - Unicode and International**:
- Accented characters (é → É, ñ → Ñ)
- Mixed case with accents (Café → Café)
- Emojis preservation
- Mixed Unicode/ASCII

**Rationale**: Matches user story priorities (P1: basic, P2: edge cases, P3: Unicode)

### 4. Test Case Design Patterns

**Decision**: Use table-driven test pattern for similar cases

**Pattern**:
```typescript
describe('capitalize()', () => {
  test('shouldCapitalizeEachWordWhenMultipleWordsProvided', () => {
    // Arrange
    const input = 'hello world';
    
    // Act
    const result = mockUtility.capitalize(input);
    
    // Assert
    expect(result).toBe('Hello World');
  });
});
```

**Alternatives Considered**:
- **Parameterized tests**: Vitest supports `test.each()`, but explicit tests are more readable per constitution
- **Shared setup**: Could use `beforeEach()`, but isolated tests are preferred (F.I.R.S.T.)

**Rejected because**: Constitution prioritizes clarity and isolation over DRY principle in tests.

### 5. Coverage Strategy

**Decision**: Target 100% coverage for capitalize() method

**Rationale**:
- Method is simple with few branches
- All execution paths easily testable
- Constitutional requirement is ≥90%, but 100% is achievable
- Demonstrates best practice for simple pure functions

**Coverage Points**:
- Empty string case (early return behavior)
- Single word
- Multiple words
- Edge cases (whitespace, special characters)
- Unicode characters

### 6. Performance Considerations

**Decision**: No performance testing needed

**Rationale**:
- Method is O(n) string operation, inherently fast
- Test requirement is <1 second for entire suite
- Individual test overhead (< 1ms) far exceeds method execution time
- Focus on correctness, not performance optimization

**Measurement**: Execution time will be monitored in test suite run, but no explicit performance assertions.

### 7. Test Organization

**Decision**: Add new `describe('capitalize()')` block to existing `tests/unit/mock.class.test.ts`

**Structure**:
```typescript
describe('MockUtility', () => {
  describe('reverse()', () => { /* existing tests */ });
  describe('sum()', () => { /* existing tests */ });
  describe('multiply()', () => { /* existing tests */ });
  describe('isPalindrome()', () => { /* existing tests */ });
  describe('findMax()', () => { /* existing tests */ });
  describe('capitalize()', () => { /* NEW TESTS HERE */ });
});
```

**Rationale**: Maintains consistency with existing test file organization from 001-unit-test.

## Decisions Summary

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Testing Framework | Vitest (reuse existing) | Already configured, no additional setup |
| Test File | Extend `mock.class.test.ts` | Consistency with existing pattern |
| Edge Case Grouping | 3 categories (whitespace, special, Unicode) | Aligns with user story priorities |
| Test Pattern | Explicit AAA with comments | Constitutional requirement |
| Coverage Target | 100% | Simple method, easily achievable |
| Performance Testing | None | Method too fast, not required |
| Test Organization | New describe block | Maintains existing structure |

## No Clarifications Needed

All aspects of the feature are clear:
- Testing framework already chosen (Vitest)
- Method implementation is visible and understood
- Test patterns established from 001-unit-test
- Constitutional requirements well-defined
- Edge cases identified in specification
- Success criteria measurable (≥90% coverage, <1s execution, 10+ tests)

**Phase 0 Complete**: Proceeding to Phase 1 (Design artifacts)
