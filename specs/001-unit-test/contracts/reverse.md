# Test Contract: MockUtility.reverse()

**Method**: `reverse(str: string): string`  
**Feature**: Unit Tests for MockUtility Class  
**Date**: January 29, 2026

## Method Signature

```typescript
reverse(str: string): string
```

## Purpose

Reverses the characters in a string, returning a new string with characters in opposite order.

## Contract

### Input
- **Parameter**: `str`
- **Type**: `string`
- **Constraints**: Any valid string (including empty)
- **Invalid Inputs**: TypeScript prevents non-string types

### Output
- **Type**: `string`
- **Guarantees**: 
  - Returns a string with characters in reverse order
  - Never returns null or undefined
  - Empty string returns empty string
  - Single character returns same character

### Behavior
- **Pure Function**: Yes (no side effects)
- **Deterministic**: Yes (same input always produces same output)
- **Side Effects**: None
- **Mutations**: Original string unchanged (immutable operation)

## Test Cases

### TC-R1: Normal String Reversal
```typescript
Input: "hello"
Expected: "olleh"
Priority: P1
```

### TC-R2: Empty String
```typescript
Input: ""
Expected: ""
Priority: P1 (edge case)
```

### TC-R3: Single Character
```typescript
Input: "a"
Expected: "a"
Priority: P2 (edge case)
```

### TC-R4: String with Spaces
```typescript
Input: "hello world"
Expected: "dlrow olleh"
Priority: P2
```

### TC-R5: Unicode Characters
```typescript
Input: "café"
Expected: "éfac"
Priority: P3 (edge case)
```

### TC-R6: Emojis
```typescript
Input: "👋🌍"
Expected: "🌍👋"
Priority: P3 (edge case)
```

## Acceptance Criteria

- ✓ Reverses character order correctly
- ✓ Handles empty strings
- ✓ Handles single characters
- ✓ Preserves spaces and special characters
- ✓ Handles Unicode correctly
- ✓ Original string remains unchanged

## Performance

- **Expected Execution Time**: < 1ms for strings up to 10,000 characters
- **Memory**: O(n) where n is string length

## Error Conditions

None. TypeScript type system prevents invalid inputs.

## Dependencies

None. Pure JavaScript string operations.
