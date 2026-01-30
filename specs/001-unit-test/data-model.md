# Data Model: Unit Tests for MockUtility Class

**Feature**: Unit Tests for MockUtility Class  
**Branch**: 001-unit-test  
**Date**: January 29, 2026

## Overview

This document defines the data structures and entities involved in the unit testing feature. Since this is a testing feature, the "data model" describes the test organization structure and the entities under test.

## Entity: MockUtility (Under Test)

**Purpose**: Utility class providing five common utility methods for string and array operations.

### Methods

#### reverse(str: string): string
- **Input**: `str` - any string value
- **Output**: reversed string
- **Behavior**: Splits string into characters, reverses array, rejoins
- **Pure Function**: Yes (no side effects, deterministic)

#### sum(numbers: number[]): number
- **Input**: `numbers` - array of numeric values
- **Output**: sum of all numbers
- **Behavior**: Reduces array using addition
- **Pure Function**: Yes
- **Edge Cases**: Empty array returns 0

#### multiply(a: number, b: number): number
- **Input**: `a`, `b` - two numeric values
- **Output**: product of a and b
- **Behavior**: Simple multiplication operation
- **Pure Function**: Yes

#### isPalindrome(str: string): boolean
- **Input**: `str` - any string value
- **Output**: true if palindrome, false otherwise
- **Behavior**: 
  1. Converts to lowercase
  2. Removes non-alphanumeric characters
  3. Compares with reversed version
- **Pure Function**: Yes
- **Case Sensitivity**: Case-insensitive
- **Special Characters**: Ignored in comparison

#### findMax(numbers: number[]): number | null
- **Input**: `numbers` - array of numeric values
- **Output**: maximum value or null if empty
- **Behavior**: Uses Math.max with spread operator
- **Pure Function**: Yes
- **Edge Cases**: Empty array returns null

## Entity: Test Suite

**Purpose**: Organized collection of test cases validating MockUtility behavior.

### Structure

```typescript
TestSuite {
  describes: [
    {
      name: "MockUtility",
      children: [
        {
          name: "reverse()",
          tests: Test[]
        },
        {
          name: "sum()",
          tests: Test[]
        },
        {
          name: "multiply()",
          tests: Test[]
        },
        {
          name: "isPalindrome()",
          tests: Test[]
        },
        {
          name: "findMax()",
          tests: Test[]
        }
      ]
    }
  ]
}
```

### Properties
- **Total Test Count**: Minimum 15 (3 per method)
- **Execution Time**: < 5 seconds total
- **Coverage Target**: ≥ 90% (lines, branches, functions, statements)
- **Isolation**: All tests independent, no shared state

## Entity: Test Case

**Purpose**: Individual test validating a specific behavior or edge case.

### Structure

```typescript
TestCase {
  name: string;              // follows naming convention
  phases: {
    arrange: TestData;       // input preparation
    act: MethodCall;        // single method invocation
    assert: Expectation[];  // verification steps
  };
  executionTime: number;    // must be < 100ms
  status: 'pass' | 'fail';
}
```

### Properties
- **Name Format**: `should[ExpectedBehavior]When[StateUnderTest]`
- **Structure**: AAA pattern with explicit comments
- **Independence**: No dependencies on other tests
- **Determinism**: Always produces same result

## Test Data Categories

### 1. Normal Operation Data
Standard inputs that represent typical usage:
- Non-empty strings
- Arrays with multiple elements
- Positive numbers
- Valid combinations

### 2. Edge Case Data
Boundary and special conditions:
- Empty inputs (empty string, empty array)
- Single elements (one character, one number)
- Special characters (Unicode, emojis, punctuation)
- Numeric boundaries (zero, negative, decimals)
- Maximum values

### 3. Invalid Input Data
Not applicable - TypeScript type system prevents invalid types from reaching methods.

## Test Organization Matrix

| Method | Normal Cases | Edge Cases | Total Min Tests |
|--------|-------------|------------|----------------|
| reverse() | 2 | 2 | 4 |
| sum() | 2 | 2 | 4 |
| multiply() | 3 | 1 | 4 |
| isPalindrome() | 2 | 2 | 4 |
| findMax() | 2 | 2 | 4 |
| **Total** | **11** | **9** | **20** |

## Relationships

```
MockUtility (1) ─── contains ──> (5) Methods
TestSuite (1) ──── validates ──> (1) MockUtility
TestSuite (1) ──── contains ───> (5) DescribeBlocks
DescribeBlock (1) ─ contains ───> (≥3) TestCases
TestCase (1) ───── validates ───> (1) Method
```

## Coverage Model

```typescript
Coverage {
  overall: {
    lines: number;        // target: ≥ 90%
    branches: number;     // target: ≥ 90%
    functions: number;    // target: ≥ 90%
    statements: number;   // target: ≥ 90%
  };
  perMethod: {
    [methodName: string]: {
      lines: number;
      branches: number;
      covered: boolean;    // true if all metrics ≥ 90%
    }
  };
}
```

## Test Execution Flow

```
1. Test Suite Initialization
   └─> No setup required (pure functions, no dependencies)

2. For Each Test Case:
   ├─> Arrange: Create MockUtility instance + test data
   ├─> Act: Call single method with test data
   └─> Assert: Verify expected outcome

3. Test Suite Completion
   └─> Coverage Report Generated
```

## State Model

Since all methods are pure functions with no side effects:

**State Transitions**: None (stateless operations)
**Persistence**: None required
**Cleanup**: None required (no resources to release)

## Data Constraints

### Input Constraints (enforced by TypeScript)
- `reverse()`: string type required
- `sum()`: number[] type required
- `multiply()`: two number types required
- `isPalindrome()`: string type required
- `findMax()`: number[] type required

### Output Constraints
- All methods always return a value (no undefined)
- `findMax()` returns null for empty arrays (documented behavior)
- All other methods have non-nullable return types

## Validation Rules

Tests must validate:
1. **Correct output type**: Matches method signature
2. **Expected value**: Output matches calculated expectation
3. **No side effects**: Original inputs unchanged
4. **Determinism**: Same inputs produce same outputs
5. **Error handling**: Not applicable (TypeScript prevents invalid inputs)

## Notes

- No database schema required (in-memory testing only)
- No API contracts required (local utility class)
- No persistence layer required (stateless operations)
- All data exists only during test execution
- TypeScript provides compile-time type safety
