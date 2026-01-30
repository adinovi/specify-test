# Contract: capitalize() Method

**Feature**: Unit Tests for capitalize() Method  
**Method**: `MockUtility.capitalize(str: string): string`  
**Purpose**: Test contract defining expected behavior of capitalize() method

---

## Method Signature

```typescript
capitalize(str: string): string
```

**Parameters**:
- `str` (string): Input string to capitalize

**Returns**:
- `string`: String with first letter of each word capitalized, remaining letters lowercase

---

## Behavior Contract

### Primary Behavior

**MUST capitalize the first letter of each word**:
- Words are defined as substrings separated by single space character
- First character of each word converted to uppercase using `toUpperCase()`
- Remaining characters converted to lowercase using `toLowerCase()`
- Words rejoined with single space character

### Input Handling

**Empty String**:
- Input: `''`
- Output: `''`
- Behavior: Returns empty string immediately

**Single Character**:
- Input: `'a'`
- Output: `'A'`
- Behavior: Capitalizes single character

**Single Word**:
- Input: `'hello'`
- Output: `'Hello'`
- Behavior: Capitalizes first letter, lowercases rest

**Multiple Words**:
- Input: `'hello world'`
- Output: `'Hello World'`
- Behavior: Capitalizes first letter of each word

### Edge Case Handling

**Whitespace**:
- Multiple consecutive spaces preserved
  - Input: `'hello  world'` → Output: `'Hello  World'`
- Leading spaces preserved
  - Input: `' hello'` → Output: `' Hello'`
- Trailing spaces preserved
  - Input: `'hello '` → Output: `'Hello '`
- Empty words (from consecutive spaces) handled gracefully

**Special Characters**:
- Numbers preserved unchanged
  - Input: `'hello123 world456'` → Output: `'Hello123 World456'`
- Punctuation preserved unchanged
  - Input: `'hello! world?'` → Output: `'Hello! World?'`
- Hyphens do NOT split words (only space splits)
  - Input: `'hello-world'` → Output: `'Hello-world'`

**Unicode**:
- Accented characters capitalized correctly
  - Input: `'café'` → Output: `'Café'`
  - Input: `'résumé'` → Output: `'Résumé'`
- Emojis preserved unchanged
  - Input: `'hello 👋'` → Output: `'Hello 👋'`
- Mixed Unicode/ASCII handled correctly
  - Input: `'hello ñoño world'` → Output: `'Hello Ñoño World'`

---

## Test Cases

### Category 1: Basic Capitalization (P1)

| Test Name | Input | Expected Output | Purpose |
|-----------|-------|-----------------|---------|
| shouldCapitalizeEachWordWhenMultipleWordsProvided | `'hello world'` | `'Hello World'` | Verify basic multi-word capitalization |
| shouldNormalizeMixedCaseWhenProvided | `'hELLo WoRLD'` | `'Hello World'` | Verify lowercase normalization |
| shouldCapitalizeSingleWordWhenProvided | `'hello'` | `'Hello'` | Verify single word handling |
| shouldCapitalizeSingleCharacterWhenProvided | `'a'` | `'A'` | Verify boundary case |

### Category 2: Edge Cases - Whitespace (P2)

| Test Name | Input | Expected Output | Purpose |
|-----------|-------|-----------------|---------|
| shouldReturnEmptyStringWhenEmptyStringProvided | `''` | `''` | Verify empty input handling |
| shouldHandleMultipleConsecutiveSpacesWhenProvided | `'hello  world'` | `'Hello  World'` | Verify space preservation |
| shouldPreserveLeadingSpaceWhenProvided | `' hello'` | `' Hello'` | Verify leading whitespace |
| shouldPreserveTrailingSpaceWhenProvided | `'hello '` | `'Hello '` | Verify trailing whitespace |

### Category 3: Edge Cases - Special Characters (P2)

| Test Name | Input | Expected Output | Purpose |
|-----------|-------|-----------------|---------|
| shouldPreserveNumbersWhenMixedWithLetters | `'hello123 world456'` | `'Hello123 World456'` | Verify numeric handling |
| shouldPreserveSpecialCharactersWhenProvided | `'hello! world?'` | `'Hello! World?'` | Verify punctuation handling |
| shouldTreatHyphenatedAsOneWordWhenProvided | `'hello-world test'` | `'Hello-world Test'` | Verify hyphen behavior |

### Category 4: Unicode and International (P3)

| Test Name | Input | Expected Output | Purpose |
|-----------|-------|-----------------|---------|
| shouldCapitalizeAccentedCharactersWhenProvided | `'café résumé'` | `'Café Résumé'` | Verify accented letter capitalization |
| shouldPreserveEmojisWhenProvided | `'hello 👋 world 🌍'` | `'Hello 👋 World 🌍'` | Verify emoji preservation |
| shouldHandleMixedUnicodeAndAsciiWhenProvided | `'hello ñoño world'` | `'Hello Ñoño World'` | Verify mixed character sets |

---

## Implementation Details (For Reference)

**Current Implementation**:
```typescript
capitalize(str: string): string {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
```

**Algorithm**:
1. Split input string by single space → array of words
2. For each word:
   - Get first character with `charAt(0)`
   - Convert to uppercase with `toUpperCase()`
   - Get remaining characters with `slice(1)`
   - Convert to lowercase with `toLowerCase()`
   - Concatenate capitalized first + lowercase rest
3. Join array with single space → capitalized string

**Behavior Notes**:
- Empty strings in array (from consecutive spaces) produce empty words
- `charAt(0)` on empty string returns empty string (safe)
- `slice(1)` on empty string returns empty string (safe)
- `toUpperCase()` and `toLowerCase()` preserve non-alphabetic characters

---

## Invariants

**MUST always satisfy**:
1. Output length equals input length (character count preserved)
2. Only alphabetic characters change case
3. Space positions preserved (no trimming or normalization)
4. Non-alphabetic characters (numbers, punctuation, emojis) unchanged
5. Word boundaries defined only by space character

**MUST NOT**:
1. Add or remove characters
2. Change non-alphabetic characters
3. Normalize whitespace (trim, collapse multiple spaces)
4. Split on characters other than space

---

## Performance Contract

**Execution Time**:
- O(n) time complexity where n = string length
- Single pass through string
- Individual test execution: <1ms
- Entire test suite: <200ms

**Memory**:
- O(n) space for intermediate array
- No persistent state
- Deterministic behavior

---

## Constitutional Compliance

**AAA Pattern**: ✅ All tests follow Arrange-Act-Assert
**F.I.R.S.T. Properties**: ✅ Fast, Isolated, Repeatable, Self-validating, Timely
**Naming Convention**: ✅ should[ExpectedBehavior]When[StateUnderTest]
**Coverage**: ✅ Target ≥90% (expected 100%)
**Test Isolation**: ✅ No external dependencies, pure function

---

## Success Criteria Mapping

- **SC-001**: Coverage ≥90% → Contract defines 14 test cases covering all paths
- **SC-002**: Edge cases covered → Whitespace, special characters, Unicode documented
- **SC-003**: Suite execution <1s → Pure string operations, deterministic
- **SC-004**: Constitutional compliance → All requirements explicitly stated
- **SC-005**: Minimum 10 tests → 14 test cases defined
- **SC-006**: Zero flakiness → Deterministic string operations, no randomness

---

## Contract Version

**Version**: 1.0.0  
**Date**: January 29, 2026  
**Status**: Final
