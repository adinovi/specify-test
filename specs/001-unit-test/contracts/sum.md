# Test Contract: MockUtility.sum()

**Method**: `sum(numbers: number[]): number`  
**Feature**: Unit Tests for MockUtility Class  
**Date**: January 29, 2026

## Method Signature

```typescript
sum(numbers: number[]): number
```

## Purpose

Calculates the sum of all numbers in an array using array reduction.

## Contract

### Input
- **Parameter**: `numbers`
- **Type**: `number[]`
- **Constraints**: Array of numeric values (including empty array)
- **Invalid Inputs**: TypeScript prevents non-array or non-numeric inputs

### Output
- **Type**: `number`
- **Guarantees**: 
  - Returns sum of all array elements
  - Empty array returns 0 (identity element for addition)
  - Never returns null or undefined
  - Handles negative numbers correctly
  - Handles decimal numbers correctly

### Behavior
- **Pure Function**: Yes (no side effects)
- **Deterministic**: Yes (same input always produces same output)
- **Side Effects**: None
- **Mutations**: Original array unchanged (immutable operation)

## Test Cases

### TC-S1: Normal Array Summation
```typescript
Input: [1, 2, 3, 4, 5]
Expected: 15
Priority: P1
```

### TC-S2: Empty Array
```typescript
Input: []
Expected: 0
Priority: P1 (edge case)
```

### TC-S3: Single Element
```typescript
Input: [42]
Expected: 42
Priority: P2 (edge case)
```

### TC-S4: Negative Numbers
```typescript
Input: [-5, -2, -10]
Expected: -17
Priority: P2
```

### TC-S5: Mixed Positive and Negative
```typescript
Input: [10, -5, 3, -2]
Expected: 6
Priority: P2
```

### TC-S6: Decimal Numbers
```typescript
Input: [1.5, 2.5, 3.0]
Expected: 7.0
Priority: P3
```

### TC-S7: Zero Values
```typescript
Input: [0, 0, 0]
Expected: 0
Priority: P3 (edge case)
```

## Acceptance Criteria

- ✓ Correctly sums positive numbers
- ✓ Correctly sums negative numbers
- ✓ Correctly sums mixed positive/negative
- ✓ Handles empty array (returns 0)
- ✓ Handles single element
- ✓ Handles decimal numbers
- ✓ Original array remains unchanged

## Performance

- **Expected Execution Time**: < 1ms for arrays up to 10,000 elements
- **Memory**: O(1) (reduction operation)

## Error Conditions

None. TypeScript type system prevents invalid inputs.

## Dependencies

None. Pure JavaScript array reduction.

## Mathematical Properties

- **Identity**: sum([]) = 0
- **Commutative**: Order doesn't matter
- **Associative**: Grouping doesn't matter
