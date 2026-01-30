# Test Contract: MockUtility.isPalindrome()

**Method**: `isPalindrome(str: string): boolean`  
**Feature**: Unit Tests for MockUtility Class  
**Date**: January 29, 2026

## Method Signature

```typescript
isPalindrome(str: string): boolean
```

## Purpose

Determines whether a string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.

## Contract

### Input
- **Parameter**: `str`
- **Type**: `string`
- **Constraints**: Any valid string
- **Invalid Inputs**: TypeScript prevents non-string types

### Output
- **Type**: `boolean`
- **Guarantees**: 
  - Returns `true` if string is a palindrome (after normalization)
  - Returns `true` for empty string (vacuously true)
  - Returns `true` for single character
  - Case-insensitive comparison
  - Ignores spaces, punctuation, and special characters

### Behavior
- **Pure Function**: Yes (no side effects)
- **Deterministic**: Yes (same input always produces same output)
- **Side Effects**: None
- **Mutations**: Original string unchanged (immutable operation)
- **Normalization**: 
  1. Converts to lowercase
  2. Removes all non-alphanumeric characters
  3. Compares with reversed version

## Test Cases

### TC-P1: Simple Palindrome
```typescript
Input: "racecar"
Expected: true
Priority: P1
```

### TC-P2: Non-Palindrome
```typescript
Input: "hello"
Expected: false
Priority: P1
```

### TC-P3: Palindrome with Mixed Case
```typescript
Input: "RaceCar"
Expected: true
Priority: P1
```

### TC-P4: Palindrome Phrase with Punctuation
```typescript
Input: "A man, a plan, a canal: Panama"
Expected: true
Priority: P1
```

### TC-P5: Empty String
```typescript
Input: ""
Expected: true
Priority: P2 (edge case)
```

### TC-P6: Single Character
```typescript
Input: "a"
Expected: true
Priority: P2 (edge case)
```

### TC-P7: Only Special Characters
```typescript
Input: "!@#$%"
Expected: true (no alphanumeric chars remaining after cleaning)
Priority: P3 (edge case)
```

### TC-P8: Numbers Palindrome
```typescript
Input: "12321"
Expected: true
Priority: P3
```

### TC-P9: Mixed Alphanumeric Palindrome
```typescript
Input: "A1B2B1A"
Expected: true
Priority: P3
```

## Acceptance Criteria

- ✓ Identifies simple palindromes correctly
- ✓ Identifies non-palindromes correctly
- ✓ Case-insensitive comparison works
- ✓ Ignores spaces correctly
- ✓ Ignores punctuation correctly
- ✓ Handles empty strings
- ✓ Handles single characters
- ✓ Original string remains unchanged

## Performance

- **Expected Execution Time**: < 1ms for strings up to 10,000 characters
- **Memory**: O(n) where n is string length (creates cleaned version)

## Error Conditions

None. TypeScript type system prevents invalid inputs.

## Dependencies

None. Pure JavaScript string operations.

## Algorithm

```
1. cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
2. reversed = cleaned.split('').reverse().join('')
3. return cleaned === reversed
```

## Edge Cases

- **Empty String**: Returns `true` (vacuous truth - empty string reads same both ways)
- **Single Character**: Returns `true` (always palindrome)
- **Only Special Chars**: Returns `true` (after cleaning, empty string comparison)
- **Spaces Only**: Returns `true` (after cleaning, empty string comparison)
