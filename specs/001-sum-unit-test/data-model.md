# Data Model: Unit Tests for MockUtility.sum (Python)

**Feature**: Unit Tests for MockUtility.sum (Python)  
**Branch**: 001-sum-unit-test  
**Date**: January 30, 2026

## Overview

This document defines the test-case model for `MockUtility.sum`. Because this feature is test-focused, the primary entities are test cases grouped by priority.

## Test Entities

### TestSuite: sum

**Purpose**: Container for all `sum` method test cases.

**Location**: `tests/unit/mock_utility_sum.test.py`

**Structure**:
```python
class MockUtilitySumTests:
    # should[ExpectedBehavior]When[StateUnderTest]
    def shouldCalculateSumWhenMultiplePositiveNumbersProvided(self):
        ...
```

**Attributes**:
- **Suite Name**: `sum`
- **Total Test Cases**: 7
- **Execution Time**: < 100ms
- **Coverage Target**: ≥80% on new test code

---

### TestCase: Individual Test

**Purpose**: Single scenario verifying one behavior of `sum`.

**Naming Convention**: `should[ExpectedBehavior]When[StateUnderTest]`

**Structure (AAA Pattern)**:
```python
def shouldCalculateSumWhenMultiplePositiveNumbersProvided():
    # Arrange
    numbers = [1, 2, 3, 4, 5]

    # Act
    result = mock_utility.sum(numbers)

    # Assert
    assert result == 15.0
```

**Attributes**:
- **Test Name**: Descriptive `should...When...`
- **Input**: Iterable of numeric values
- **Expected Output**: Numeric result or special value (`NaN`, `Infinity`)
- **Assertion**: Single assertion per test (use `math.isnan` / `math.isinf` when needed)

---

## Test Case Categories

### Category 1: Basic Arithmetic (P1)

1. **shouldCalculateSumWhenMultiplePositiveNumbersProvided**
   - Input: `[1, 2, 3, 4, 5]`
   - Expected: `15.0`

2. **shouldCalculateSumWhenMixedSignsProvided**
   - Input: `[10, -5, 3, -2]`
   - Expected: `6.0`

### Category 2: Edge Cases (P2)

3. **shouldReturnZeroWhenEmptyListProvided**
   - Input: `[]`
   - Expected: `0.0`

4. **shouldReturnSingleValueWhenSingleElementProvided**
   - Input: `[42]`
   - Expected: `42.0`

5. **shouldCalculateSumWhenDecimalNumbersProvided**
   - Input: `[1.5, 2.5, 3.0]`
   - Expected: `7.0`

### Category 3: Special Numeric Values (P3)

6. **shouldReturnNaNWhenListContainsNaN**
   - Input: `[1.0, float("nan"), 4.0]`
   - Expected: `NaN` (use `math.isnan`)

7. **shouldReturnInfinityWhenListContainsInfinity**
   - Input: `[1.0, 2.0, float("inf")]`
   - Expected: `Infinity` (use `math.isinf`)

---

## Test Data Table

| Priority | Test Name | Input | Expected | Notes |
| --- | --- | --- | --- | --- |
| P1 | shouldCalculateSumWhenMultiplePositiveNumbersProvided | `[1,2,3,4,5]` | `15.0` | Basic sum |
| P1 | shouldCalculateSumWhenMixedSignsProvided | `[10,-5,3,-2]` | `6.0` | Mixed signs |
| P2 | shouldReturnZeroWhenEmptyListProvided | `[]` | `0.0` | Empty input |
| P2 | shouldReturnSingleValueWhenSingleElementProvided | `[42]` | `42.0` | Single element |
| P2 | shouldCalculateSumWhenDecimalNumbersProvided | `[1.5,2.5,3.0]` | `7.0` | Decimal sum |
| P3 | shouldReturnNaNWhenListContainsNaN | `[1.0, NaN, 4.0]` | `NaN` | Use `math.isnan` |
| P3 | shouldReturnInfinityWhenListContainsInfinity | `[1.0,2.0,inf]` | `inf` | Use `math.isinf` |

---

## Test Execution Model

1. **Arrange**: Create `MockUtility` instance and input list.
2. **Act**: Call `mock_utility.sum(numbers)`.
3. **Assert**: Verify output equals expected value (or `NaN`/`Infinity` checks).

## Test Independence

- No shared state between tests.
- No external resources or I/O.
- Deterministic results for same inputs.
