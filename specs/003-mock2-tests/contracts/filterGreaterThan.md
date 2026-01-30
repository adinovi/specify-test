# Contract: filterGreaterThan() Method

**Class**: Mock2Utility  
**Method**: filterGreaterThan  
**File**: src/mock2.class.ts  
**Feature**: 003-mock2-tests

## Method Signature

```typescript
filterGreaterThan(numbers: number[], threshold: number): number[]
```

## Purpose

Filters an array of numbers, returning only those values strictly greater than the provided threshold. Maintains the original order of elements in the result.

## Parameters

### numbers: number[]
- **Type**: number[] (array of numbers)
- **Required**: Yes
- **Description**: The array of numbers to filter
- **Constraints**: Any array of numbers (including empty array)
- **Examples**: 
  - `[1, 5, 10, 15, 20]`
  - `[]` (empty array)
  - `[15]` (single element)
  - `[-10, -5, 0, 5, 10]` (negative numbers)
  - `[1.5, 2.7, 3.1, 4.9]` (decimals)
  - `[Number.MAX_SAFE_INTEGER]` (large numbers)

### threshold: number
- **Type**: number
- **Required**: Yes
- **Description**: The threshold value for filtering (strict inequality: > not >=)
- **Constraints**: Any number value (positive, negative, zero, decimal)
- **Examples**:
  - `10` (positive)
  - `-5` (negative)
  - `0` (zero)
  - `3.0` (decimal)
  - `Number.MAX_SAFE_INTEGER - 1` (very large)

## Return Value

### number[]
- **Type**: number[] (array of numbers)
- **Description**: New array containing only numbers from input array that are strictly greater than threshold
- **Order**: Maintains original order from input array
- **Mutation**: Does NOT mutate original array
- **Examples**:
  - `filterGreaterThan([1, 5, 10, 15, 20], 10)` → `[15, 20]`
  - `filterGreaterThan([1, 2, 3], 10)` → `[]`
  - `filterGreaterThan([], 10)` → `[]`
  - `filterGreaterThan([5, 10, 15], 10)` → `[15]` (10 excluded)
  - `filterGreaterThan([-10, -5, 0, 5, 10], -5)` → `[0, 5, 10]`

## Behavior

### Normal Operation
1. Takes array of numbers and threshold value
2. Uses Array.filter() with predicate `num => num > threshold`
3. Returns new array with filtered results
4. Original array unchanged (no mutation)

### Filtering Logic

#### Strict Inequality (>)
- **Greater than only** - equal values are EXCLUDED
- `filterGreaterThan([5, 10, 15], 10)` → `[15]`
  - 5 < 10: excluded
  - 10 == 10: excluded (not strictly greater)
  - 15 > 10: included

#### Order Preservation
- **Maintains input order** in result
- `filterGreaterThan([20, 15, 25, 12], 10)` → `[20, 15, 25, 12]`
  - Result order matches input order

### Edge Case Handling

#### Empty Array
- **Returns empty array**
  - `filterGreaterThan([], 10)` → `[]`

#### Single Element
- **Returns array with element if > threshold, empty otherwise**
  - `filterGreaterThan([15], 10)` → `[15]`
  - `filterGreaterThan([5], 10)` → `[]`

#### All Elements Below Threshold
- **Returns empty array**
  - `filterGreaterThan([1, 2, 3], 10)` → `[]`

#### All Elements Above Threshold
- **Returns copy of all elements** (new array, same values)
  - `filterGreaterThan([15, 20, 25], 10)` → `[15, 20, 25]`

#### Equal Values
- **Values equal to threshold are EXCLUDED**
  - `filterGreaterThan([5, 10, 15], 10)` → `[15]`
  - 10 is NOT included (> not >=)

#### Negative Numbers
- **Works with negative numbers** and negative thresholds
  - `filterGreaterThan([-10, -5, 0, 5, 10], -5)` → `[0, 5, 10]`
  - -10 < -5: excluded
  - -5 == -5: excluded
  - 0 > -5: included

#### Zero Threshold
- **Zero treated as any other number**
  - `filterGreaterThan([-1, 0, 1], 0)` → `[1]`
  - -1 < 0: excluded
  - 0 == 0: excluded
  - 1 > 0: included

#### Decimal Numbers
- **Decimal comparison works correctly**
  - `filterGreaterThan([1.5, 2.7, 3.1, 4.9], 3.0)` → `[3.1, 4.9]`
  - 1.5 < 3.0: excluded
  - 2.7 < 3.0: excluded
  - 3.1 > 3.0: included
  - 4.9 > 3.0: included

## Implementation

```typescript
filterGreaterThan(numbers: number[], threshold: number): number[] {
  return numbers.filter(num => num > threshold);
}
```

**Algorithm**: Array.filter() with strict inequality predicate

**Complexity**: 
- Time: O(n) where n = length of input array
- Space: O(k) where k = number of elements in filtered result

**Side Effects**: None (pure function, no mutation)

## Test Coverage

**Total Tests**: 11 (out of 23 total)
- **P1 (Basic)**: 3 tests
- **P2 (Edge Cases)**: 6 tests
- **P3 (Advanced)**: 2 tests

See [data-model.md](../data-model.md) for complete test case definitions.

## Constitutional Compliance

✅ **Pure Function**: No side effects, no mutation, deterministic  
✅ **Type Safe**: Explicit types for all parameters and return value  
✅ **Isolated**: No external dependencies  
✅ **Repeatable**: Same inputs always produce same outputs  
✅ **Fast**: O(n) filtering, executes in <10ms for normal arrays

## Examples

### Basic Usage
```typescript
const mock2 = new Mock2Utility();

// Basic filtering
mock2.filterGreaterThan([1, 5, 10, 15, 20], 10);
// Returns: [15, 20]

// All below threshold
mock2.filterGreaterThan([1, 2, 3], 10);
// Returns: []

// All above threshold
mock2.filterGreaterThan([15, 20, 25], 10);
// Returns: [15, 20, 25]
```

### Edge Cases
```typescript
// Empty array
mock2.filterGreaterThan([], 10);
// Returns: []

// Single element
mock2.filterGreaterThan([15], 10);
// Returns: [15]

// Equal value excluded
mock2.filterGreaterThan([5, 10, 15], 10);
// Returns: [15]  (10 is NOT included)

// Negative numbers
mock2.filterGreaterThan([-10, -5, 0, 5, 10], -5);
// Returns: [0, 5, 10]

// Zero threshold
mock2.filterGreaterThan([-1, 0, 1], 0);
// Returns: [1]

// Decimal numbers
mock2.filterGreaterThan([1.5, 2.7, 3.1, 4.9], 3.0);
// Returns: [3.1, 4.9]
```

### Advanced Cases
```typescript
// Large array
const largeArray = Array.from({ length: 1000 }, (_, i) => i);
mock2.filterGreaterThan(largeArray, 500);
// Returns: [501, 502, ..., 999]  (499 elements)

// MAX_SAFE_INTEGER
mock2.filterGreaterThan(
  [Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER],
  Number.MAX_SAFE_INTEGER - 1
);
// Returns: [Number.MAX_SAFE_INTEGER]
```

## Important Notes

### Strict Inequality
⚠️ **Critical**: Uses `>` (greater than), NOT `>=` (greater than or equal)
- Values equal to threshold are EXCLUDED
- This is intentional behavior, not a bug

### No Mutation
✅ Original array is never modified
- Returns new array
- Safe to use with const arrays

### Order Preservation
✅ Output maintains input order
- Filter preserves relative order of elements

### Performance
- Fast for arrays up to thousands of elements
- O(n) time complexity
- No sorting or additional operations

### Type Safety
- TypeScript ensures only number arrays accepted
- No need for runtime type checking
- Type inference works correctly
