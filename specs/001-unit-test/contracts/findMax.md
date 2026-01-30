# Test Contract: MockUtility.findMax()

**Method**: `findMax(numbers: number[]): number | null`  
**Feature**: Unit Tests for MockUtility Class  
**Date**: January 29, 2026

## Method Signature

```typescript
findMax(numbers: number[]): number | null
```

## Purpose

Finds and returns the maximum numeric value in an array. Returns `null` for empty arrays.

## Contract

### Input
- **Parameter**: `numbers`
- **Type**: `number[]`
- **Constraints**: Array of numeric values (including empty array)
- **Invalid Inputs**: TypeScript prevents non-array or non-numeric inputs

### Output
- **Type**: `number | null`
- **Guarantees**: 
  - Returns the largest number in the array
  - Returns `null` if array is empty (no maximum exists)
  - Handles negative numbers correctly
  - Handles decimal numbers correctly
  - Returns single element for single-element array

### Behavior
- **Pure Function**: Yes (no side effects)
- **Deterministic**: Yes (same input always produces same output)
- **Side Effects**: None
- **Mutations**: Original array unchanged (immutable operation)

## Test Cases

### TC-F1: Normal Array with Positive Numbers
```typescript
Input: [10, 5, 20, 3]
Expected: 20
Priority: P1
```

### TC-F2: Empty Array
```typescript
Input: []
Expected: null
Priority: P1 (edge case)
```

### TC-F3: Single Element
```typescript
Input: [42]
Expected: 42
Priority: P2 (edge case)
```

### TC-F4: All Negative Numbers
```typescript
Input: [-5, -2, -10]
Expected: -2
Priority: P2
```

### TC-F5: Mixed Positive and Negative
```typescript
Input: [-5, 10, -3, 7]
Expected: 10
Priority: P2
```

### TC-F6: Decimal Numbers
```typescript
Input: [1.5, 2.7, 2.3]
Expected: 2.7
Priority: P3
```

### TC-F7: Duplicate Maximum Values
```typescript
Input: [5, 10, 10, 3]
Expected: 10
Priority: P3 (edge case)
```

### TC-F8: All Same Values
```typescript
Input: [7, 7, 7, 7]
Expected: 7
Priority: P3 (edge case)
```

### TC-F9: Zero in Array
```typescript
Input: [0, -5, -10]
Expected: 0
Priority: P3
```

## Acceptance Criteria

- ✓ Finds maximum in positive numbers
- ✓ Finds maximum in negative numbers
- ✓ Finds maximum in mixed positive/negative
- ✓ Returns null for empty array
- ✓ Handles single element correctly
- ✓ Handles decimal numbers
- ✓ Handles duplicate maximums (returns the value)
- ✓ Original array remains unchanged

## Performance

- **Expected Execution Time**: < 1ms for arrays up to 10,000 elements
- **Memory**: O(1) (Math.max with spread)

## Error Conditions

None. TypeScript type system prevents invalid inputs.

## Dependencies

None. Uses native `Math.max()` function.

## Implementation Note

Uses `Math.max(...numbers)` which:
- Returns `-Infinity` for empty arrays (we convert to `null`)
- Efficiently finds maximum in single pass
- Handles all numeric edge cases correctly

## Edge Cases

- **Empty Array**: Returns `null` (documented behavior, no maximum exists)
- **Single Element**: Returns that element (it is both min and max)
- **All Same**: Returns the common value
- **Duplicates**: Returns the maximum value (duplicates don't matter)
- **NaN Handling**: If array contains NaN, Math.max returns NaN (TypeScript should prevent this)
- **Infinity**: If array contains Infinity, it will be returned as maximum
