# Unit Test Quick Reference Guide

**Purpose**: Quick reference for creating unit tests with Speckit framework  
**Created**: January 29, 2026  
**For**: Developers needing fast answers

## 🚀 Quick Start

```bash
/speckit.specify unit tests for [method name]
/speckit.plan
/speckit.tasks
/speckit.implement
```

Done! You now have comprehensive unit tests with 90-100% coverage.

---

## 📋 Test Structure Template

```typescript
describe('MethodName()', () => {
  // P1: Basic Functionality
  test('should[ExpectedBehavior]When[StateUnderTest]', () => {
    // Arrange
    const input = testData;
    
    // Act
    const result = methodUnderTest(input);
    
    // Assert
    expect(result).toBe(expectedValue);
  });
  
  // P2: Edge Cases
  test('shouldHandleEmptyInputWhenEmptyProvided', () => {
    // Arrange
    const input = '';
    
    // Act
    const result = methodUnderTest(input);
    
    // Assert
    expect(result).toBe('');
  });
  
  // P3: Advanced Cases
  test('shouldHandleUnicodeWhenProvidedWithAccents', () => {
    // Arrange
    const input = 'café';
    
    // Act
    const result = methodUnderTest(input);
    
    // Assert
    expect(result).toBe('Café');
  });
});
```

---

## 🎯 Priority System

| Priority | Purpose | Coverage | When to Ship |
|----------|---------|----------|--------------|
| **P1** | Basic functionality | ~60-70% | MVP |
| **P1+P2** | + Edge cases | ≥90% | Production |
| **P1+P2+P3** | + Advanced | ≥95% | Enterprise |

---

## ✅ Mandatory Requirements

### AAA Pattern
```typescript
// Arrange - setup test data
// Act - execute ONE action
// Assert - verify outcome
```

### Naming Convention
```
should[ExpectedBehavior]When[StateUnderTest]
```

Examples:
- `shouldReturnEmptyStringWhenEmptyInputProvided`
- `shouldCapitalizeFirstLetterWhenValidStringProvided`
- `shouldThrowErrorWhenNullProvided`

### F.I.R.S.T. Principles
- **F**ast: <100ms per test, <1s suite
- **I**solated: No external dependencies
- **R**epeatable: Same result every time
- **S**elf-validating: Auto pass/fail
- **T**imely: Written with code

### Coverage Target
- Minimum: ≥90%
- Target: 100%

---

## 📦 Edge Case Checklist

### Empty/Null (P2)
- [ ] Empty string `""`
- [ ] Null/undefined
- [ ] Empty array `[]`
- [ ] Zero `0`

### Whitespace (P2)
- [ ] Leading spaces `" hello"`
- [ ] Trailing spaces `"hello "`
- [ ] Multiple spaces `"hello  world"`
- [ ] Tabs and newlines

### Special Characters (P2)
- [ ] Punctuation `!?.,;:`
- [ ] Numbers with text `abc123`
- [ ] Symbols `@#$%^&*`
- [ ] Hyphens/underscores `hello-world`

### Boundary (P2)
- [ ] Single element/char
- [ ] Maximum size
- [ ] Minimum value
- [ ] Length limits

### Unicode (P3)
- [ ] Accented chars `café`
- [ ] Emojis `👋 🌍`
- [ ] Non-Latin scripts `日本語`
- [ ] Mixed Unicode/ASCII

---

## 🚫 Anti-Patterns to Avoid

| ❌ Don't | ✅ Do |
|----------|-------|
| Logic in tests (if/else, loops) | Linear Arrange-Act-Assert |
| Multiple acts per test | One behavior per test |
| Shared state between tests | Independent test data |
| Generic assertions (`toBeTruthy()`) | Specific assertions (`toBe()`) |
| Magic numbers/strings | Named constants |
| Test interdependencies | Isolated tests |
| `Thread.sleep()` | Proper mocking |
| External dependencies | Mock all external |

---

## 📁 File Locations

### Documentation
```
.specify/
├── memory/
│   ├── constitution.md                    # Core principles
│   └── unit-test-organization-pattern.md  # Priority system
└── templates/
    ├── spec-template-unit-tests.md        # Template
    └── unit-test-template-guide.md        # Guide
```

### Example
```
specs/002-capitalize-tests/
├── spec.md          # Requirements
├── plan.md          # Technical plan
├── tasks.md         # Task breakdown
└── data-model.md    # Test data
```

### Implementation
```
tests/unit/
└── mock.class.test.ts    # Test suite
```

---

## 🔧 NPM Scripts

```bash
npm test              # Watch mode
npm run test:run      # Run once (CI)
npm run test:coverage # Coverage report
npm run test:ui       # Visual UI
```

---

## 📊 Coverage Report Interpretation

```
File           | % Stmts | % Branch | % Funcs | % Lines
---------------|---------|----------|---------|----------
your-file.ts   |     100 |      100 |     100 |     100
```

**Target**: All metrics ≥90% (aim for 100%)

If below target:
1. Check `data-model.md` for missing tests
2. Review all code paths (if/else, switch)
3. Add edge case tests
4. Verify error handling tested

---

## 🎨 Test Organization

```typescript
describe('MethodName()', () => {
  // Group 1: P1 - Basic Functionality
  test('shouldDoBasicThingWhenStandardInput', () => {});
  test('shouldHandleVariationWhenDifferentInput', () => {});
  
  // Group 2: P2 - Edge Cases (Empty/Null)
  test('shouldReturnEmptyWhenEmptyProvided', () => {});
  test('shouldHandleNullWhenNullProvided', () => {});
  
  // Group 3: P2 - Edge Cases (Whitespace)
  test('shouldPreserveLeadingSpacesWhenProvided', () => {});
  
  // Group 4: P2 - Edge Cases (Special Chars)
  test('shouldPreserveSpecialCharsWhenProvided', () => {});
  
  // Group 5: P3 - Unicode
  test('shouldHandleUnicodeWhenProvided', () => {});
  test('shouldPreserveEmojisWhenProvided', () => {});
});
```

---

## 🔍 Debugging Failed Tests

### Test Failure Checklist
1. [ ] Check expected vs actual values
2. [ ] Verify input data is correct
3. [ ] Review method implementation
4. [ ] Check for typos in assertions
5. [ ] Verify AAA structure
6. [ ] Check test isolation (no shared state)
7. [ ] Review contract in `contracts/` directory

### Flaky Test Checklist
1. [ ] Remove timing dependencies
2. [ ] Mock external dependencies
3. [ ] Ensure deterministic inputs
4. [ ] Check for global state
5. [ ] Verify test isolation
6. [ ] Remove Thread.sleep() or delays

### Coverage Gap Checklist
1. [ ] Check all if/else branches tested
2. [ ] Verify switch cases covered
3. [ ] Test error paths (try/catch)
4. [ ] Check early returns tested
5. [ ] Verify loop edge cases (0, 1, many)
6. [ ] Test optional parameters

---

## 📖 Common Patterns

### Testing String Methods
```typescript
test('shouldTransformStringWhenValidInputProvided', () => {
  // Arrange
  const input = 'original';
  
  // Act
  const result = stringMethod(input);
  
  // Assert
  expect(result).toBe('expected');
});
```

### Testing Array Methods
```typescript
test('shouldProcessArrayWhenMultipleElementsProvided', () => {
  // Arrange
  const input = [1, 2, 3];
  
  // Act
  const result = arrayMethod(input);
  
  // Assert
  expect(result).toEqual([2, 4, 6]);
});
```

### Testing Error Handling
```typescript
test('shouldThrowErrorWhenInvalidInputProvided', () => {
  // Arrange
  const input = -1;
  
  // Act & Assert
  expect(() => method(input)).toThrow('Invalid input');
});
```

### Testing Null/Undefined
```typescript
test('shouldReturnNullWhenNullProvided', () => {
  // Arrange
  const input = null;
  
  // Act
  const result = method(input);
  
  // Assert
  expect(result).toBeNull();
});
```

### Testing Boolean Returns
```typescript
test('shouldReturnTrueWhenConditionMet', () => {
  // Arrange
  const input = 'valid';
  
  // Act
  const result = isValid(input);
  
  // Assert
  expect(result).toBe(true);
});
```

---

## 🎯 Quality Checklist

Before committing:
- [ ] All tests pass
- [ ] Coverage ≥90% (target 100%)
- [ ] All tests follow AAA pattern
- [ ] All names follow convention
- [ ] No anti-patterns present
- [ ] No shared state between tests
- [ ] Tests run in <1 second
- [ ] Zero flakiness (run 3x)
- [ ] Edge cases covered
- [ ] Code reviewed

---

## 🆘 Getting Help

1. **Check docs**:
   - [UNIT-TESTING-AUTOMATION.md](UNIT-TESTING-AUTOMATION.md)
   - [Constitution](.specify/memory/constitution.md)
   - [Test Pattern](.specify/memory/unit-test-organization-pattern.md)

2. **Review example**:
   - `specs/002-capitalize-tests/`
   - `tests/unit/mock.class.test.ts`

3. **Common issues**:
   - Coverage too low → Add edge case tests
   - Tests failing → Check implementation vs contract
   - Tests flaky → Remove external dependencies
   - Tests slow → Check for I/O operations

---

## 💡 Pro Tips

### Tip 1: Start Simple
Implement P1 tests first, verify they pass, then add P2/P3.

### Tip 2: One Assert Per Test
Each test should verify exactly one behavior.

### Tip 3: Descriptive Names
Test names should document behavior: `should[What]When[Condition]`

### Tip 4: Arrange Clarity
Make test data obvious and meaningful, not random.

### Tip 5: Fast Feedback
Tests should run in milliseconds. If slow, you're testing wrong thing.

### Tip 6: Independence
Tests should pass in any order. No setup dependencies.

### Tip 7: Clarity Over DRY
Duplicate setup if it makes tests clearer.

### Tip 8: Test Behavior, Not Implementation
Focus on inputs/outputs, not internal details.

---

## 📚 Reference Documents

### Essential Reading
1. [Constitution](.specify/memory/constitution.md) - Core principles
2. [Test Pattern](.specify/memory/unit-test-organization-pattern.md) - Organization
3. [Template Guide](.specify/templates/unit-test-template-guide.md) - Usage

### Full Documentation
- [UNIT-TESTING-AUTOMATION.md](UNIT-TESTING-AUTOMATION.md) - Complete guide
- [README.md](README.md) - Project overview

### Examples
- `specs/002-capitalize-tests/spec.md` - Specification
- `specs/002-capitalize-tests/quickstart.md` - Implementation guide
- `tests/unit/mock.class.test.ts` - Live tests

---

## 🚀 Workflow Summary

```
1. Specify
   /speckit.specify unit tests for [method]
   → Creates spec.md with P1/P2/P3 test scenarios

2. Plan
   /speckit.plan
   → Creates plan.md, data-model.md, contracts/, quickstart.md

3. Tasks
   /speckit.tasks
   → Creates tasks.md with phase breakdown

4. Implement
   /speckit.implement
   → Generates all tests following AAA pattern
   → Achieves ≥90% coverage
   → Marks tasks complete

5. Validate
   npm run test:coverage
   → Verify 100% coverage
   → Check zero flakiness
   → Review quality
```

---

**Keep this handy for fast reference during development!** 🎯

**Version**: 1.0.0 | **Created**: January 29, 2026 | **Status**: Active ✅
