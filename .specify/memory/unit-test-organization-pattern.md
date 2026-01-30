# Unit Test Organization Pattern

**Version**: 1.0.0  
**Created**: January 29, 2026  
**Status**: Active  
**Authority**: Extends `.specify/memory/constitution.md`

## Purpose

This document defines the standard pattern for organizing unit tests by priority and category, enabling incremental development and independent testing of test suites.

## Priority-Based Organization Pattern

### Three-Tier Priority System

All unit tests MUST be organized into three priority tiers that represent independently testable slices of functionality:

#### **Priority 1 (P1): Basic Functionality - MVP** 🎯

**Definition**: Core happy path scenarios that verify the primary purpose of the code under test.

**Characteristics**:
- Tests standard, expected inputs
- Verifies main use cases
- Represents minimum viable test coverage
- If P1 fails, the code is fundamentally broken

**Test Count**: Typically 3-5 tests minimum

**Example Categories**:
- Standard input/output scenarios
- Multiple valid input variations
- Basic parameter combinations
- Single responsibility verification

**Quality Gate**: P1 tests passing → Core functionality verified

---

#### **Priority 2 (P2): Edge Cases**

**Definition**: Boundary conditions, special inputs, and error handling that verify robustness.

**Characteristics**:
- Tests empty/null inputs
- Tests whitespace variations
- Tests special characters
- Tests boundary values
- Tests error conditions
- Critical for production readiness

**Test Count**: Typically 5-10 tests minimum

**Example Categories**:
- **Empty/Null**: Empty strings, null values, empty arrays, zero
- **Whitespace**: Leading/trailing spaces, multiple spaces, tabs, newlines
- **Special Characters**: Punctuation, numbers, symbols, delimiters
- **Boundary Values**: Min/max values, array bounds, string length limits
- **Error Conditions**: Invalid inputs, type mismatches, out-of-range values

**Quality Gate**: P1+P2 tests passing → Production-ready quality

---

#### **Priority 3 (P3): Advanced/Special Cases**

**Definition**: Advanced scenarios including Unicode, internationalization, performance edge cases, or complex integrations.

**Characteristics**:
- Tests Unicode and international characters
- Tests performance edge cases
- Tests complex combinations
- Tests platform-specific scenarios
- Important for global/enterprise deployments

**Test Count**: Typically 2-5 tests minimum

**Example Categories**:
- **Unicode/Internationalization**: Accented characters, emojis, RTL text, multi-byte characters
- **Performance Edge Cases**: Large inputs, deeply nested structures, many iterations
- **Complex Combinations**: Multiple conditions combined, chained operations
- **Platform-Specific**: OS differences, encoding variations, locale handling

**Quality Gate**: P1+P2+P3 tests passing → Enterprise-grade robustness

---

## Test Organization Structure

### File Structure

Tests MUST be organized in a single `describe` block per method/class with clear priority sections:

```typescript
describe('MethodName()', () => {
  // P1: Basic Functionality
  test('shouldDoBasicThingWhenValidInputProvided', () => {
    // Arrange
    // Act
    // Assert
  });
  
  test('shouldHandleAnotherBasicCaseWhenCalled', () => {
    // Arrange
    // Act
    // Assert
  });

  // P2: Edge Cases - Empty/Null
  test('shouldReturnEmptyResultWhenEmptyInputProvided', () => {
    // Arrange
    // Act
    // Assert
  });
  
  test('shouldHandleNullWhenNullProvided', () => {
    // Arrange
    // Act
    // Assert
  });

  // P2: Edge Cases - Whitespace
  test('shouldPreserveLeadingSpacesWhenProvided', () => {
    // Arrange
    // Act
    // Assert
  });

  // P2: Edge Cases - Special Characters
  test('shouldPreserveSpecialCharsWhenProvided', () => {
    // Arrange
    // Act
    // Assert
  });

  // P3: Unicode and International
  test('shouldHandleUnicodeWhenProvided', () => {
    // Arrange
    // Act
    // Assert
  });
  
  test('shouldPreserveEmojisWhenProvided', () => {
    // Arrange
    // Act
    // Assert
  });
});
```

### Naming Comments

Use comments to clearly delineate priority sections:

```typescript
// P1: Basic Functionality
// P2: Edge Cases - [Subcategory]
// P3: Unicode and International
// P3: Performance Edge Cases
// P3: Complex Combinations
```

## Independent Testability

### Definition

Each priority level MUST be independently testable, meaning:
- Can be executed in isolation
- Delivers measurable value on its own
- Can be deployed/delivered separately
- Provides clear confidence increment

### MVP Testing Strategy

**Goal**: Verify core functionality works before investing in edge cases.

**Approach**:
1. Implement P1 tests only
2. Run P1 test suite
3. If P1 passes → Core functionality verified → Proceed to P2
4. If P1 fails → Fix implementation → Retry

**Deliverable**: MVP with basic functionality fully tested

### Production-Ready Testing Strategy

**Goal**: Add robustness through edge case coverage.

**Approach**:
1. P1 tests already passing
2. Implement P2 tests
3. Run P1+P2 test suite
4. If all pass → Production-ready quality → Proceed to P3 (optional)
5. If P2 fails → Fix edge case handling → Retry

**Deliverable**: Production-ready code with comprehensive edge case coverage

### Enterprise-Grade Testing Strategy

**Goal**: Complete confidence across all scenarios including Unicode and advanced cases.

**Approach**:
1. P1+P2 tests already passing
2. Implement P3 tests
3. Run P1+P2+P3 test suite
4. If all pass → Enterprise-grade quality → Ship
5. If P3 fails → Fix advanced scenarios → Retry

**Deliverable**: Enterprise-grade robustness for global deployments

## Test Execution Strategy

### Sequential Development (Recommended for Single Developer)

```
Phase 1: P1 (Basic Functionality)
  ↓
Verify P1 passes
  ↓
Phase 2: P2 (Edge Cases)
  ↓
Verify P1+P2 pass
  ↓
Phase 3: P3 (Advanced Cases)
  ↓
Verify P1+P2+P3 pass
  ↓
Ship with confidence
```

### Parallel Development (Recommended for Teams)

```
Phase 1: Setup & Structure
  ↓
Phase 2 (Parallel Execution):
  ├─ Developer A: P1 tests (4 tests)
  ├─ Developer B: P2 tests (7 tests)
  └─ Developer C: P3 tests (3 tests)
  ↓
Merge all branches
  ↓
Verify P1+P2+P3 pass
  ↓
Ship with confidence
```

**Note**: Parallel development works because each priority level tests different aspects of the same code, creating no conflicts.

## Specification Organization

### User Story Mapping

In specification documents, map user stories directly to test priorities:

```markdown
### User Story 1 - Basic Functionality Tests (Priority: P1) 🎯 MVP

Test the core functionality with standard inputs.

**Acceptance Scenarios**:
1. Given [typical input], When [method called], Then [expected output]
   - Test name: shouldDoXWhenY
   - Input: [example]
   - Expected: [result]

---

### User Story 2 - Edge Case Tests (Priority: P2)

Verify robustness through boundary testing.

**Acceptance Scenarios**:
[P2 test scenarios...]

---

### User Story 3 - Advanced Tests (Priority: P3)

Test Unicode, performance, and complex scenarios.

**Acceptance Scenarios**:
[P3 test scenarios...]
```

### Task Breakdown Alignment

Task documents (tasks.md) MUST organize tasks by priority:

```markdown
## Phase 3: User Story 1 - Test Basic Functionality (Priority: P1) 🎯 MVP

- [ ] T008 [P] [US1] Test basic multi-word capitalization
- [ ] T009 [P] [US1] Test mixed case normalization
- [ ] T010 [P] [US1] Test single word capitalization
- [ ] T011 [P] [US1] Test single character capitalization
- [ ] T012 [US1] Run tests and verify User Story 1 passes

## Phase 4: User Story 2 - Test Edge Cases (Priority: P2)

- [ ] T015 [P] [US2] Test empty string handling
- [ ] T016 [P] [US2] Test multiple consecutive spaces
[...]

## Phase 5: User Story 3 - Test Advanced Cases (Priority: P3)

- [ ] T025 [P] [US3] Test accented character capitalization
- [ ] T026 [P] [US3] Test emoji preservation
[...]
```

## Edge Case Categorization

### Standard Edge Case Categories

All P2 tests SHOULD include these categories where applicable:

#### 1. Empty/Null Cases
- Empty string (`""`)
- Null/undefined values
- Empty array (`[]`)
- Empty object (`{}`)
- Zero (`0`)

#### 2. Whitespace Cases
- Leading spaces (`" hello"`)
- Trailing spaces (`"hello "`)
- Multiple consecutive spaces (`"hello  world"`)
- Tabs (`"\thello"`)
- Newlines (`"hello\nworld"`)

#### 3. Special Character Cases
- Punctuation (`!?.,;:`)
- Numbers mixed with text (`abc123`)
- Symbols (`@#$%^&*`)
- Hyphens and underscores (`hello-world`, `hello_world`)

#### 4. Boundary Cases
- Single element/character
- Maximum allowed size
- Minimum allowed value
- Array/string length limits
- Integer overflow/underflow

#### 5. Error Cases
- Invalid type inputs
- Out-of-range values
- Malformed data
- Missing required parameters

### Standard Advanced Case Categories

All P3 tests SHOULD include these categories where applicable:

#### 1. Unicode/International
- Accented characters (`café`, `résumé`)
- Emojis (`👋`, `🌍`)
- Non-Latin scripts (`日本語`, `العربية`)
- Mixed Unicode and ASCII

#### 2. Performance Edge Cases
- Large inputs (10K+ elements)
- Deeply nested structures (10+ levels)
- Many iterations (1M+ loops)
- Memory-intensive operations

#### 3. Complex Combinations
- Multiple conditions combined
- Chained operations
- Nested logic scenarios
- State machine edge cases

#### 4. Platform-Specific
- OS path differences (Windows vs Unix)
- Encoding variations (UTF-8, UTF-16, ASCII)
- Locale-specific behavior
- Timezone handling

## Test Count Guidelines

### Minimum Test Counts by Priority

- **P1 (Basic)**: Minimum 3-5 tests
- **P2 (Edge Cases)**: Minimum 5-10 tests
- **P3 (Advanced)**: Minimum 2-5 tests

**Total Minimum**: 10-20 tests per method/class

### Recommended Test Counts

For comprehensive coverage:
- **P1**: 4-6 tests (covers main use cases)
- **P2**: 7-12 tests (comprehensive edge cases)
- **P3**: 3-6 tests (advanced scenarios)

**Total Recommended**: 14-24 tests per method/class

### Coverage Target Alignment

With the recommended test counts:
- **P1 only**: ~60-70% coverage (basic paths)
- **P1+P2**: ~85-95% coverage (production ready)
- **P1+P2+P3**: ~95-100% coverage (enterprise grade)

**Constitutional Requirement**: ≥90% coverage → P1+P2 minimum required

## Quality Gates

### Gate 1: P1 Pass
**Requirement**: All P1 (Basic Functionality) tests pass  
**Meaning**: Core functionality verified  
**Proceed to**: P2 implementation or ship MVP

### Gate 2: P1+P2 Pass
**Requirement**: All P1 and P2 (Edge Cases) tests pass  
**Meaning**: Production-ready quality achieved  
**Coverage**: Typically ≥90% (meets constitutional requirement)  
**Proceed to**: P3 implementation or ship to production

### Gate 3: P1+P2+P3 Pass
**Requirement**: All tests across all priorities pass  
**Meaning**: Enterprise-grade robustness  
**Coverage**: Typically ≥95% (exceeds constitutional requirement)  
**Proceed to**: Ship with confidence for global/enterprise deployment

## Benefits of This Pattern

### 1. Incremental Value Delivery
Each priority level delivers measurable confidence increment:
- P1 → "It works for basic cases"
- P1+P2 → "It's robust and production-ready"
- P1+P2+P3 → "It's enterprise-grade"

### 2. Risk Mitigation
Start with highest-risk scenarios (P1) before investing in edge cases.

### 3. Clear Stopping Points
Team can decide to ship after P1 (MVP), P1+P2 (production), or P1+P2+P3 (enterprise) based on requirements.

### 4. Parallel Development
Multiple developers can work on different priorities simultaneously without conflicts.

### 5. Test Maintainability
Clear organization makes tests easy to understand, locate, and modify.

### 6. Documentation Value
Test organization serves as living documentation of what scenarios are covered.

## Real-World Example

**Feature**: Unit tests for `capitalize()` method  
**Specification**: `specs/002-capitalize-tests/spec.md`  
**Implementation**: `tests/unit/mock.class.test.ts`

**Test Breakdown**:
- **P1**: 4 tests (basic capitalization scenarios)
- **P2**: 7 tests (empty, whitespace, special chars)
- **P3**: 3 tests (Unicode, emojis, accented chars)
- **Total**: 14 tests, 100% coverage

**Results**:
- All 14 tests pass ✅
- 100% coverage achieved ✅
- <1 second execution ✅
- Zero flakiness ✅

**Demonstrates**: Complete implementation of priority-based organization pattern

## Compliance

### Mandatory Requirements

All unit test implementations MUST:
1. ✅ Organize tests into P1/P2/P3 priorities
2. ✅ Use clear priority comments in test files
3. ✅ Ensure each priority is independently testable
4. ✅ Document test counts and categories in specifications
5. ✅ Follow naming convention: `should[Behavior]When[State]`
6. ✅ Use AAA pattern with explicit comments
7. ✅ Meet constitutional coverage requirement (≥90%)

### Code Review Checklist

Reviewers MUST verify:
- [ ] Tests organized by priority (P1/P2/P3)
- [ ] Priority comments present in test file
- [ ] Minimum test counts met for each priority
- [ ] Edge case categories comprehensively covered
- [ ] Each priority independently testable
- [ ] Test names follow convention
- [ ] AAA pattern used consistently
- [ ] Coverage ≥90% achieved

## Related Documents

- **Constitution**: `.specify/memory/constitution.md` - Core testing principles
- **Template**: `.specify/templates/spec-template-unit-tests.md` - Specification template
- **Guide**: `.specify/templates/unit-test-template-guide.md` - Usage guide
- **Example**: `specs/002-capitalize-tests/spec.md` - Reference implementation

## Version History

- **1.0.0** (2026-01-29): Initial pattern definition based on capitalize() tests implementation

---

**This pattern is MANDATORY for all unit test development and supersedes any conflicting practices.**
