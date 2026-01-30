# Contract: concat() Method

**Class**: Mock2Utility  
**Method**: concat  
**File**: src/mock2.class.ts  
**Feature**: 003-mock2-tests

## Method Signature

```typescript
concat(str1: string, str2: string, separator: string = ' '): string
```

## Purpose

Concatenates two strings with a separator between them. The separator defaults to a single space if not provided.

## Parameters

### str1: string
- **Type**: string
- **Required**: Yes
- **Description**: The first string to concatenate
- **Constraints**: Any string value (including empty string)
- **Examples**: 
  - `'hello'`
  - `''` (empty)
  - `' hello '` (with whitespace)
  - `'café'` (with accents)
  - `'hello 👋'` (with emoji)

### str2: string
- **Type**: string
- **Required**: Yes
- **Description**: The second string to concatenate
- **Constraints**: Any string value (including empty string)
- **Examples**: 
  - `'world'`
  - `''` (empty)
  - `' world '` (with whitespace)
  - `'résumé'` (with accents)
  - `'world 🌍'` (with emoji)

### separator: string
- **Type**: string
- **Required**: No (has default value)
- **Default**: `' '` (single space)
- **Description**: The separator to insert between str1 and str2
- **Constraints**: Any string value (including empty string)
- **Examples**:
  - `' '` (default, single space)
  - `'-'` (hyphen)
  - `','` (comma)
  - `'|'` (pipe)
  - `''` (empty, direct concatenation)
  - `' :: '` (multi-character)

## Return Value

### string
- **Type**: string
- **Description**: The concatenated result of str1 + separator + str2
- **Format**: `${str1}${separator}${str2}`
- **Examples**:
  - `concat('hello', 'world')` → `'hello world'`
  - `concat('hello', 'world', '-')` → `'hello-world'`
  - `concat('', '', ' ')` → `' '`
  - `concat('hello', '', ' ')` → `'hello '`
  - `concat('café', 'résumé', '-')` → `'café-résumé'`

## Behavior

### Normal Operation
1. Takes str1, str2, and optional separator
2. Uses template literal to concatenate: `${str1}${separator}${str2}`
3. Returns the concatenated string

### Edge Case Handling

#### Empty Strings
- **Both empty**: Returns only the separator
  - `concat('', '', ' ')` → `' '`
- **One empty**: Concatenates non-empty string with separator
  - `concat('hello', '', ' ')` → `'hello '`
  - `concat('', 'world', ' ')` → `' world'`

#### Whitespace
- **Preserves all whitespace** in str1, str2, and separator
  - `concat(' hello ', ' world ', '-')` → `' hello - world '`
- No trimming or normalization

#### Special Characters
- **Preserves all special characters** without escaping
  - `concat('hello@123', 'world#456', '_')` → `'hello@123_world#456'`

#### Unicode
- **Preserves Unicode** characters (emojis, accents, multi-byte)
  - `concat('hello 👋', 'world 🌍', ' ')` → `'hello 👋 world 🌍'`
  - `concat('café', 'résumé', '-')` → `'café-résumé'`

#### Empty Separator
- **Direct concatenation** when separator is empty string
  - `concat('hello', 'world', '')` → `'helloworld'`

#### Multi-Character Separator
- **Full separator used** without truncation
  - `concat('hello', 'world', ' :: ')` → `'hello :: world'`

## Implementation

```typescript
concat(str1: string, str2: string, separator: string = ' '): string {
  return `${str1}${separator}${str2}`;
}
```

**Algorithm**: Simple template literal string interpolation

**Complexity**: 
- Time: O(n) where n = total length of result string
- Space: O(n) for result string

**Side Effects**: None (pure function)

## Test Coverage

**Total Tests**: 15 (out of 23 total)
- **P1 (Basic)**: 3 tests
- **P2 (Edge Cases)**: 9 tests
- **P3 (Advanced)**: 3 tests

See [data-model.md](../data-model.md) for complete test case definitions.

## Constitutional Compliance

✅ **Pure Function**: No side effects, deterministic  
✅ **Type Safe**: Explicit types for all parameters and return value  
✅ **Isolated**: No external dependencies  
✅ **Repeatable**: Same inputs always produce same outputs  
✅ **Fast**: O(n) string concatenation, executes in <10ms

## Examples

### Basic Usage
```typescript
const mock2 = new Mock2Utility();

// Default separator (space)
mock2.concat('hello', 'world');
// Returns: 'hello world'

// Custom separator
mock2.concat('hello', 'world', '-');
// Returns: 'hello-world'

// Empty separator
mock2.concat('hello', 'world', '');
// Returns: 'helloworld'

// Multi-character separator
mock2.concat('hello', 'world', ' :: ');
// Returns: 'hello :: world'
```

### Edge Cases
```typescript
// Empty strings
mock2.concat('', '', ' ');
// Returns: ' '

mock2.concat('hello', '', ' ');
// Returns: 'hello '

// Whitespace preservation
mock2.concat(' hello ', ' world ', '-');
// Returns: ' hello - world '

// Special characters
mock2.concat('hello@123', 'world#456', '_');
// Returns: 'hello@123_world#456'

// Unicode
mock2.concat('café', 'résumé', '-');
// Returns: 'café-résumé'

mock2.concat('hello 👋', 'world 🌍', ' ');
// Returns: 'hello 👋 world 🌍'
```

## Notes

- Method does NOT trim or normalize inputs
- All whitespace and special characters preserved
- Unicode-safe (handles multi-byte characters correctly)
- No validation or error handling (all string inputs valid)
- Default parameter makes separator optional
- Implementation is intentionally simple and direct
