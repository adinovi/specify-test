# Unit Test Specification Template - Usage Guide

**Template**: `spec-template-unit-tests.md`  
**Purpose**: Specialized template for creating comprehensive unit test specifications  
**Created**: January 29, 2026

## When to Use This Template

Use `spec-template-unit-tests.md` instead of the generic `spec-template.md` when:

✅ **Creating unit tests** for existing methods, classes, or functions  
✅ **Testing pure functions** with deterministic inputs/outputs  
✅ **Writing tests** that require AAA pattern and F.I.R.S.T. principles  
✅ **Need comprehensive coverage** across basic functionality, edge cases, and special scenarios  
✅ **Following strict naming conventions** for test discoverability

## How to Use This Template

### 1. Trigger Speckit with Unit Test Context

When running `/speckit.specify`, provide context that this is for unit tests:

```
/speckit.specify unit tests for the capitalize() method in MockUtility class
```

Or be more specific:

```
/speckit.specify create comprehensive unit tests for the [MethodName] method following AAA pattern and F.I.R.S.T. principles
```

### 2. Template Selection (Manual)

If needed, you can manually copy from the unit test template:

```bash
cp .specify/templates/spec-template-unit-tests.md specs/[###-feature-name]/spec.md
```

### 3. Fill Out the Template

Follow the template structure, which organizes tests into three priority levels:

#### **Priority 1 (P1): Basic Functionality - MVP** 🎯
- Core happy path scenarios
- Standard valid inputs
- Main use cases
- **Goal**: Verify the method works for its primary purpose

#### **Priority 2 (P2): Edge Cases**
- Empty/null inputs
- Whitespace variations
- Special characters
- Boundary values
- Error conditions
- **Goal**: Verify robustness and production readiness

#### **Priority 3 (P3): Advanced/Special Cases**
- Unicode and internationalization
- Performance edge cases
- Complex combinations
- Platform-specific scenarios
- **Goal**: Verify enterprise-grade quality

### 4. Define Test Scenarios with AAA Pattern

For each test scenario, specify:

```markdown
**Acceptance Scenarios**:

1. **Given** [input state], **When** [method called], **Then** [expected result]
   - Test name: shouldCapitalizeFirstLetterWhenValidStringProvided
   - Input: 'hello'
   - Expected: 'Hello'
```

### 5. Document Edge Cases Comprehensively

Use the Edge Cases Summary section to list all boundary conditions:

- Empty/Null Cases
- Whitespace Cases
- Special Character Cases
- Boundary Cases
- Unicode/International
- Error Cases

### 6. Set Clear Success Criteria

Always include:
- **Coverage threshold**: ≥90% (lines, branches, functions, statements)
- **Test count**: Minimum 10+ tests
- **Execution time**: <1 second
- **Flakiness**: Zero (3+ consecutive runs)
- **Pattern compliance**: AAA pattern, naming convention
- **Anti-pattern check**: No logic in tests, no shared state

## Template Features

### 1. Test Prioritization (P1/P2/P3)

Tests are organized by priority to enable:
- **Incremental development**: Implement P1 first for MVP
- **Independent testing**: Each priority level can be tested separately
- **Clear value delivery**: P1 delivers core confidence, P2 adds robustness, P3 adds enterprise quality

### 2. Naming Convention Enforcement

All tests must follow: `should[ExpectedBehavior]When[StateUnderTest]`

Examples:
- `shouldReturnEmptyStringWhenEmptyInputProvided`
- `shouldCapitalizeFirstLetterWhenValidStringProvided`
- `shouldPreserveNumbersWhenMixedWithLetters`

### 3. AAA Pattern Requirement

Every test must have explicit AAA comments:

```javascript
test('shouldDoSomethingWhenConditionMet', () => {
  // Arrange
  const input = setupTestData();
  
  // Act
  const result = methodUnderTest(input);
  
  // Assert
  expect(result).toBe(expectedValue);
});
```

### 4. F.I.R.S.T. Principles Built-In

The template enforces:
- **Fast**: <1 second suite execution
- **Isolated**: No external dependencies
- **Repeatable**: Deterministic results
- **Self-validating**: Automatic pass/fail
- **Timely**: Written for existing/new code

### 5. Constitutional Compliance Checklist

Pre-flight checklist ensures:
- Priority organization (P1/P2/P3)
- Independent testability
- Naming convention documented
- AAA pattern requirement
- Coverage thresholds
- Anti-patterns forbidden

## Example Workflow

### Complete Unit Test Specification Process

```bash
# 1. User adds a method to the codebase
# 2. User runs: /speckit.specify unit tests for capitalize() method
# 3. Speckit generates spec.md using spec-template-unit-tests.md pattern
# 4. User reviews and adjusts test scenarios
# 5. User runs: /speckit.plan
# 6. Speckit generates test breakdown (research, contracts, data-model, quickstart)
# 7. User runs: /speckit.tasks
# 8. Speckit generates task breakdown by priority (P1/P2/P3 phases)
# 9. User runs: /speckit.implement
# 10. Speckit implements all tests with AAA pattern
# 11. Coverage reports show 100% coverage ✅
```

## Key Sections Reference

### Section 1: User Scenarios & Testing
- **P1**: Basic functionality (3-5 tests)
- **P2**: Edge cases (5-10 tests)
- **P3**: Advanced cases (2-5 tests)
- Each priority has: Description, Why, Independent Test, Acceptance Scenarios

### Section 2: Requirements
- **Functional Requirements**: What tests must verify
- **Test Structure Requirements**: AAA, naming, isolation
- **F.I.R.S.T. Principles**: All five principles documented
- **Key Test Data**: Input/output examples

### Section 3: Success Criteria
- **Coverage Targets**: ≥90% all metrics
- **Quality Gates**: P1 pass, P1+P2 pass, P1+P2+P3 pass
- **Zero flakiness requirement**
- **Pattern compliance checks**

### Section 4: Out of Scope
- Integration tests
- E2E tests
- Performance tests
- Security tests

### Section 5: Assumptions
- Framework installed
- Coverage tools configured
- CI/CD integration
- Isolated test environment

### Section 6: Notes
- Test organization guidance
- AAA pattern examples
- Anti-patterns to avoid
- Constitutional compliance checklist

## Template Customization

### For Different Languages/Frameworks

The template uses generic placeholders. Adjust for your stack:

**TypeScript/JavaScript (Vitest/Jest)**:
```typescript
test('shouldReturnTrueWhenConditionMet', () => {
  // Arrange
  const input = 'test';
  
  // Act
  const result = myFunction(input);
  
  // Assert
  expect(result).toBe(true);
});
```

**Python (pytest)**:
```python
def test_should_return_true_when_condition_met():
    # Arrange
    input_value = "test"
    
    # Act
    result = my_function(input_value)
    
    # Assert
    assert result == True
```

**Java (JUnit)**:
```java
@Test
public void shouldReturnTrueWhenConditionMet() {
    // Arrange
    String input = "test";
    
    // Act
    boolean result = myMethod(input);
    
    // Assert
    assertEquals(true, result);
}
```

### For Different Testing Scopes

**Component Testing**: Add P4 for component integration scenarios  
**Contract Testing**: Add API contract validation scenarios  
**Mutation Testing**: Add mutation coverage requirements

## Benefits of This Template

### 1. Consistency
All unit test specifications follow the same structure, making them easier to review and understand.

### 2. Completeness
The template prompts for all necessary test categories (basic, edge, special), ensuring comprehensive coverage.

### 3. Quality Gates
Built-in success criteria and constitutional compliance ensure tests meet quality standards.

### 4. Discoverability
Standardized naming convention makes tests self-documenting and easy to find.

### 5. Maintainability
AAA pattern and anti-pattern avoidance make tests easy to maintain and debug.

### 6. Incremental Delivery
Priority-based organization (P1/P2/P3) enables MVP-first development.

## Real-World Example

See the complete example in this repository:

**Specification**: `specs/002-capitalize-tests/spec.md`  
**Implementation**: `tests/unit/mock.class.test.ts` (capitalize() describe block)  
**Results**: 14 tests, 100% coverage, <1 second execution, zero flakiness

### What This Example Demonstrates

✅ **P1 Tests** (4 tests): Basic capitalization scenarios  
✅ **P2 Tests** (7 tests): Empty strings, whitespace, special characters  
✅ **P3 Tests** (3 tests): Unicode, emojis, accented characters  
✅ **All tests follow AAA pattern** with explicit comments  
✅ **All test names follow convention**: should[Behavior]When[State]  
✅ **100% coverage** achieved (exceeds 90% requirement)  
✅ **Zero flakiness** verified across 3 consecutive runs  
✅ **Fast execution** (<1 second for 14 tests)

## Common Pitfalls to Avoid

### ❌ Pitfall 1: Skipping Edge Cases
**Problem**: Only testing happy path (P1) without P2 edge cases  
**Solution**: Use the Edge Cases Summary to ensure all boundaries tested

### ❌ Pitfall 2: Generic Test Names
**Problem**: Using names like `test1`, `testMethod`, `shouldWork`  
**Solution**: Follow convention: `should[ExpectedBehavior]When[StateUnderTest]`

### ❌ Pitfall 3: Missing AAA Comments
**Problem**: Tests without clear Arrange-Act-Assert structure  
**Solution**: Always add explicit `// Arrange`, `// Act`, `// Assert` comments

### ❌ Pitfall 4: Shared State Between Tests
**Problem**: Tests depend on execution order or share variables  
**Solution**: Each test must be independent, use fresh data per test

### ❌ Pitfall 5: Logic in Tests
**Problem**: Tests contain if/else, loops, complex conditionals  
**Solution**: Tests should be linear: arrange → act → assert

### ❌ Pitfall 6: Low Coverage Targets
**Problem**: Accepting <90% coverage  
**Solution**: Template enforces ≥90% minimum, target 100%

## Constitutional Alignment

This template enforces all constitutional requirements:

✅ **AAA Pattern**: Mandatory with explicit comments  
✅ **F.I.R.S.T. Properties**: All five principles documented  
✅ **Test Isolation**: No external dependencies required  
✅ **Naming Convention**: Enforced pattern  
✅ **Coverage Gate**: ≥90% threshold  
✅ **Anti-Patterns**: Explicitly forbidden

## Conclusion

The `spec-template-unit-tests.md` template provides a structured, comprehensive approach to creating unit test specifications that produce:

- **High-quality tests** following industry best practices
- **Complete coverage** across functionality, edge cases, and special scenarios
- **Maintainable code** with clear patterns and conventions
- **Incremental delivery** through priority-based organization
- **Constitutional compliance** with all testing principles

Use this template for all unit testing scenarios to ensure consistent, high-quality test suites across your codebase.
