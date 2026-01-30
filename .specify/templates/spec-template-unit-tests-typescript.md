# Feature Specification: Unit Tests for [METHOD/CLASS NAME]

**Feature Branch**: `[###-method-tests]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

**Test Type**: Unit Testing  
**Language**: TypeScript  
**Testing Framework**: Vitest (or Jest)  
**Target**: [Method/Class/Module name]

<!--
  TYPESCRIPT-SPECIFIC TEMPLATE
  
  This template extends the base unit test template with TypeScript-specific conventions:
  - Vitest or Jest framework (auto-detected from package.json)
  - TypeScript type safety in tests
  - camelCase naming convention
  - ES modules syntax (import/export)
  - Type assertions and mocking patterns
  - TypeScript-specific edge cases (undefined, type guards, generics)
  
  Based on: spec-template-unit-tests.md (language-agnostic base)
-->

## User Scenarios & Testing *(mandatory)*

<!--
  TYPESCRIPT NAMING CONVENTION:
  - camelCase for test names: shouldDoSomethingWhenConditionMet
  - PascalCase for class names: MyClass
  - camelCase for methods/functions: myMethod
  
  TYPESCRIPT TEST STRUCTURE (AAA Pattern with Vitest/Jest):
  ```typescript
  describe('myMethod()', () => {
    test('shouldReturnValueWhenValidInput', () => {
      // Arrange
      const input: string = 'test';
      const expected: string = 'result';
      
      // Act
      const result: string = myMethod(input);
      
      // Assert
      expect(result).toBe(expected);
    });
  });
  ```
-->

### User Story 1 - Basic Functionality Tests (Priority: P1) 🎯 MVP

Test the core functionality of [method/class] with standard, expected inputs that represent the primary use cases.

**Why this priority**: These tests verify the main purpose of the method/class. If these fail, the code is fundamentally broken.

**Independent Test**: Run test suite with only P1 tests to verify core functionality works. Delivers confidence that basic behavior is correct.

**Test Categories**:
- Standard inputs with expected outputs
- Multiple valid input variations
- Basic parameter combinations

**Acceptance Scenarios**:

1. **Given** [typical input], **When** [method is called], **Then** [expected output is returned]
   - Test name: `shouldTransformInputWhenValidStringProvided`
   - Input: `'hello'` (TypeScript string)
   - Expected: `'Hello'` (transformed string)

2. **Given** [another valid input], **When** [method is called], **Then** [correct transformation applied]
   - Test name: `shouldHandleNumbersWhenMixedWithText`
   - Input: `'test123'`
   - Expected: `'Test123'`

**Expected Test Count**: 3-5 tests minimum for P1

---

### User Story 2 - Edge Case Tests (Priority: P2)

Verify robustness by testing boundary conditions, empty inputs, special characters, and error scenarios.

**Why this priority**: Edge cases reveal bugs that users will encounter in real-world usage. Critical for production readiness.

**Independent Test**: Run with P1+P2 tests to verify both core functionality and robustness. Delivers production-ready confidence.

**Test Categories**:
- **Empty/Null/Undefined**: Empty strings, null, undefined (TypeScript-specific)
- **Whitespace**: Leading/trailing spaces, multiple spaces, tabs, newlines
- **Special Characters**: Punctuation, numbers, symbols, delimiters
- **Type Safety**: Type guards, type assertions, generic types
- **Boundary Values**: Min/max values, array bounds, string length limits
- **Error Conditions**: Invalid types, out-of-range values, thrown errors

**TypeScript-Specific Edge Cases**:
- `undefined` vs `null` handling
- Type narrowing and type guards
- Optional parameters (`param?`)
- Union types (`string | number`)
- Generic type constraints
- Readonly arrays/objects

**Acceptance Scenarios**:

1. **Given** empty string, **When** [method is called], **Then** [empty string returned or error]
   - Test name: `shouldReturnEmptyStringWhenEmptyStringProvided`
   - Input: `''`
   - Expected: `''`

2. **Given** undefined input, **When** [method is called], **Then** [handles gracefully]
   - Test name: `shouldHandleUndefinedWhenUndefinedProvided`
   - Input: `undefined`
   - Expected: `undefined` or throw appropriate error

3. **Given** null input, **When** [method is called], **Then** [handles gracefully]
   - Test name: `shouldHandleNullWhenNullProvided`
   - Input: `null`
   - Expected: `null` or throw appropriate error

**Expected Test Count**: 5-10 tests minimum for P2

---

### User Story 3 - Advanced/Special Case Tests (Priority: P3)

Test advanced TypeScript scenarios including generic types, complex types, and performance edge cases.

**Why this priority**: These tests ensure the code works with TypeScript's advanced type system and handles complex scenarios.

**Independent Test**: Run full test suite (P1+P2+P3) for complete confidence across all scenarios.

**Test Categories**:
- **Generic Types**: Type parameters, constraints, inference
- **Complex Types**: Intersection types, mapped types, conditional types
- **Type Guards**: Custom type predicates, narrowing
- **Unicode/Internationalization**: Accented characters, emojis, multi-byte
- **Performance Edge Cases**: Large inputs, deeply nested structures
- **Async/Promise**: Async functions, Promise handling (if applicable)

**Acceptance Scenarios**:

1. **Given** generic type constraint, **When** [method is called], **Then** [type safety maintained]
   - Test name: `shouldMaintainTypeSafetyWhenGenericTypeProvided`
   - Input: Generic type with constraint
   - Expected: Type-safe result

2. **Given** Unicode input, **When** [method is called], **Then** [handles correctly]
   - Test name: `shouldHandleUnicodeWhenProvidedWithAccents`
   - Input: `'café résumé'`
   - Expected: `'Café Résumé'`

**Expected Test Count**: 2-5 tests minimum for P3

---

### Edge Cases Summary

**TypeScript-Specific Empty/Null Cases**:
- Empty string (`""`)
- `null` value
- `undefined` value
- Empty array (`[]`)
- Empty object (`{}`)
- Zero (`0`)
- False (`false`)

**Whitespace Cases**:
- Leading spaces (`" hello"`)
- Trailing spaces (`"hello "`)
- Multiple spaces (`"hello  world"`)
- Tabs (`"\thello"`)
- Newlines (`"hello\nworld"`)

**Special Character Cases**:
- Punctuation (`!?.,;:`)
- Numbers with text (`abc123`)
- Symbols (`@#$%^&*`)
- Hyphens/underscores (`hello-world`, `hello_world`)

**TypeScript Type Cases**:
- Union types (`string | number`)
- Optional parameters (`param?: string`)
- Readonly properties
- Type assertions (`as Type`)
- Type guards (`typeof`, `instanceof`)

**Boundary Cases**:
- Single element/character
- Maximum array length
- String length limits
- Number.MAX_SAFE_INTEGER
- Number.MIN_SAFE_INTEGER

**Unicode/International**:
- Accented characters (`café`, `résumé`)
- Emojis (`👋`, `🌍`)
- Non-Latin scripts (`日本語`, `العربية`)
- Mixed Unicode and ASCII

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tests MUST verify core functionality works with valid inputs (P1 scenarios)
- **FR-002**: Tests MUST verify all edge cases are handled correctly (P2 scenarios)
- **FR-003**: Tests MUST verify TypeScript type safety is maintained
- **FR-004**: Tests MUST verify undefined and null are handled appropriately
- **FR-005**: Tests MUST verify error conditions produce appropriate responses
- **FR-006**: Tests MUST verify boundary conditions don't cause failures
- **FR-007**: Tests MUST verify method behavior matches documented contract/specification
- **FR-008**: Tests MUST verify return values match expected types
- **FR-009**: Each test MUST follow AAA pattern with explicit comments
- **FR-010**: Each test name MUST follow naming convention: shouldDoSomethingWhenConditionMet (camelCase)
- **FR-011**: Tests MUST be independent (no execution order dependencies)

### Test Structure Requirements

- **TR-001**: All tests MUST use AAA (Arrange-Act-Assert) pattern with explicit comments
- **TR-002**: Each test MUST have exactly ONE Act statement
- **TR-003**: Test names MUST be camelCase: `shouldDoSomethingWhenConditionMet`
- **TR-004**: Use TypeScript types in test code: `const input: string = 'test'`
- **TR-005**: Tests MUST be isolated (no shared state, no dependencies on other tests)
- **TR-006**: Use Vitest/Jest specific matchers: `expect().toBe()`, `expect().toEqual()`, etc.
- **TR-007**: Test data MUST be strongly typed with TypeScript types

### F.I.R.S.T. Principles Compliance

- **F - Fast**: Individual tests MUST execute in <100ms, full suite <1 second
- **I - Isolated**: Tests MUST have no external dependencies (database, API, filesystem, other tests)
- **R - Repeatable**: Tests MUST produce same results every time
- **S - Self-validating**: Tests MUST automatically pass/fail with clear assertions
- **T - Timely**: Tests MUST be written for existing or newly added code

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Code coverage MUST be ≥90% (lines, branches, functions, statements)
- **SC-002**: All tests MUST pass consistently (zero flakiness across 3+ consecutive runs)
- **SC-003**: Test suite execution time MUST be <1 second for unit tests
- **SC-004**: Minimum 10+ test cases implemented covering P1, P2, and P3 scenarios
- **SC-005**: All tests MUST follow AAA pattern with explicit comments
- **SC-006**: All test names MUST follow camelCase naming convention
- **SC-007**: Zero test anti-patterns present
- **SC-008**: All TypeScript types properly used in test code

### Coverage Targets

- **Lines**: ≥90% (target 100%)
- **Branches**: ≥90% (all if/else paths tested)
- **Functions**: ≥90% (all methods tested)
- **Statements**: ≥90% (all code executed)

---

## Notes

### TypeScript Test Organization

```typescript
describe('ClassName', () => {
  describe('methodName()', () => {
    // P1: Basic Functionality
    test('shouldReturnValueWhenValidInput', () => {
      // Arrange
      const input: string = 'test';
      
      // Act
      const result: string = myMethod(input);
      
      // Assert
      expect(result).toBe('expected');
    });
    
    // P2: Edge Cases - Empty/Null/Undefined
    test('shouldHandleUndefinedWhenUndefinedProvided', () => {
      // Arrange
      const input: string | undefined = undefined;
      
      // Act
      const result = myMethod(input);
      
      // Assert
      expect(result).toBeUndefined();
    });
    
    // P3: Unicode and Advanced
    test('shouldHandleUnicodeWhenProvided', () => {
      // Arrange
      const input: string = 'café';
      
      // Act
      const result: string = myMethod(input);
      
      // Assert
      expect(result).toBe('Café');
    });
  });
});
```

### Vitest/Jest Matchers

Common matchers for TypeScript tests:
- `expect(value).toBe(expected)` - Strict equality (===)
- `expect(value).toEqual(expected)` - Deep equality
- `expect(value).toBeUndefined()` - Check undefined
- `expect(value).toBeNull()` - Check null
- `expect(value).toBeTruthy()` - Truthy check
- `expect(value).toBeFalsy()` - Falsy check
- `expect(() => fn()).toThrow()` - Exception check
- `expect(array).toContain(item)` - Array contains
- `expect(string).toMatch(/pattern/)` - Regex match

### TypeScript-Specific Testing Patterns

**Type Guard Testing**:
```typescript
test('shouldNarrowTypeWhenTypeGuardUsed', () => {
  // Arrange
  const input: string | number = 'test';
  
  // Act
  const result: boolean = typeof input === 'string';
  
  // Assert
  expect(result).toBe(true);
});
```

**Optional Parameter Testing**:
```typescript
test('shouldHandleOptionalParameterWhenOmitted', () => {
  // Arrange
  // No optional parameter provided
  
  // Act
  const result = myMethod('required');
  
  // Assert
  expect(result).toBe('expected');
});
```

**Generic Type Testing**:
```typescript
test('shouldMaintainTypeWhenGenericUsed', () => {
  // Arrange
  const input: number[] = [1, 2, 3];
  
  // Act
  const result: number[] = myGenericMethod<number>(input);
  
  // Assert
  expect(result).toEqual([2, 4, 6]);
});
```

### Anti-Patterns to Avoid

❌ **NO Logic in Tests**: No if/else, loops, or complex conditionals  
❌ **NO Shared State**: Each test must be independent  
❌ **NO Multiple Acts**: One behavior per test  
❌ **NO Type `any`**: Use proper TypeScript types  
❌ **NO Untyped Variables**: Always declare types  
❌ **NO Test Interdependencies**: Tests must pass in any order

### Framework-Specific Configuration

**Vitest Configuration** (vitest.config.ts):
```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      thresholds: {
        lines: 90,
        branches: 90,
        functions: 90,
        statements: 90
      }
    }
  }
});
```

### TypeScript-Specific Assumptions

- TypeScript ≥4.5.0 (for modern type features)
- Node.js ≥18.x (for ES modules support)
- Vitest ^1.0.0 or Jest ^29.0.0
- @vitest/coverage-v8 or jest coverage configured
- tsconfig.json with strict mode enabled
- ES modules (import/export) used throughout
