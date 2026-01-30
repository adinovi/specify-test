# Test Contract: MockUtility.multiply()

**Method**: `multiply(a: number, b: number): number`  
**Feature**: Unit Tests for MockUtility Class  
**Date**: January 29, 2026

## Method Signature

```typescript
multiply(a: number, b: number): number
```

## Purpose

Multiplies two numeric values and returns their product.

## Contract

### Input
- **Parameters**: `a`, `b`
- **Type**: `number` (both parameters)
- **Constraints**: Any valid numeric values (positive, negative, zero, decimal)
- **Invalid Inputs**: TypeScript prevents non-numeric types

### Output
- **Type**: `number`
- **Guarantees**: 
  - Returns mathematical product of a * b
  - Never returns null or undefined
  - Zero multiplied by any number returns zero
  - Negative numbers follow standard multiplication rules

### Behavior
- **Pure Function**: Yes (no side effects)
- **Deterministic**: Yes (same inputs always produce same output)
- **Side Effects**: None
- **Mutations**: None (primitive values are immutable)

## Test Cases

### TC-M1: Positive Numbers
```typescript
Input: a=5, b=3
Expected: 15
Priority: P1
```

### TC-M2: Multiplication with Zero
```typescript
Input: a=0, b=10
Expected: 0
Priority: P1 (edge case)
```

### TC-M3: Both Negative Numbers
```typescript
Input: a=-3, b=-4
Expected: 12
Priority: P2
```

### TC-M4: Mixed Signs
```typescript
Input: a=-5, b=4
Expected: -20
Priority: P2
```

### TC-M5: Decimal Numbers
```typescript
Input: a=2.5, b=4
Expected: 10
Priority: P2
```

### TC-M6: Large Numbers
```typescript
Input: a=1000000, b=1000000
Expected: 1000000000000
Priority: P3 (edge case)
```

### TC-M7: Very Small Decimals
```typescript
Input: a=0.1, b=0.2
Expected: 0.02 (with floating point consideration)
Priority: P3 (edge case)
```

## Acceptance Criteria

- ✓ Correctly multiplies positive numbers
- ✓ Correctly multiplies negative numbers
- ✓ Correctly handles zero
- ✓ Correctly handles mixed signs
- ✓ Correctly handles decimal numbers
- ✓ Handles large numbers without overflow (within JavaScript limits)

## Performance

- **Expected Execution Time**: < 1ms
- **Memory**: O(1) (primitive operation)

## Error Conditions

None. TypeScript type system prevents invalid inputs.

## Dependencies

None. Native JavaScript multiplication operator.

## Mathematical Properties

- **Identity**: multiply(n, 1) = n
- **Zero Property**: multiply(n, 0) = 0
- **Commutative**: multiply(a, b) = multiply(b, a)
- **Associative**: multiply(multiply(a, b), c) = multiply(a, multiply(b, c))

## Notes

- JavaScript uses IEEE 754 double-precision floating-point format
- Floating point arithmetic may have precision limitations (e.g., 0.1 * 0.2 may not exactly equal 0.02)
- Tests should account for floating point precision when comparing decimal results
