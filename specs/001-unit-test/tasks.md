# Tasks: Unit Tests for MockUtility Class

**Input**: Design documents from `/specs/001-unit-test/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: This feature IS about creating tests for the MockUtility class. All tasks are test-related.

**Organization**: Tasks are grouped by user story (testing different method categories) to enable independent implementation and validation.

## Format: `- [ ] [ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different methods, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Single project structure:
- Tests: `tests/unit/`
- Source: `src/`
- Config: project root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize testing environment and dependencies

- [X] T001 Initialize package.json with Vitest and coverage dependencies (vitest ^1.0.0, @vitest/coverage-v8 ^1.0.0)
- [X] T002 Create vitest.config.ts with coverage thresholds (90% lines, branches, functions, statements) in project root
- [X] T003 [P] Add test scripts to package.json (test, test:run, test:coverage, test:ui)
- [X] T004 [P] Create tests/unit directory structure

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Verify MockUtility class exists and is testable

**⚠️ CRITICAL**: No test writing can begin until MockUtility class structure is confirmed

- [X] T005 Verify MockUtility class exports all 5 methods in src/mock.class.ts
- [X] T006 Create test file skeleton tests/unit/mock.class.test.ts with describe blocks for each method
- [X] T007 Verify Vitest can import MockUtility class and run empty test suite

**Checkpoint**: Foundation ready - test implementation can now begin in parallel by method

---

## Phase 3: User Story 1 - Test String Manipulation Methods (Priority: P1) 🎯 MVP

**Goal**: Comprehensive tests for reverse() and isPalindrome() methods covering normal operation and edge cases

**Independent Test**: Run `npm run test:coverage` and verify reverse() and isPalindrome() achieve ≥90% coverage with all tests passing

### Tests for User Story 1

- [X] T008 [P] [US1] Test reverse() normal operation in tests/unit/mock.class.test.ts (describe 'reverse()')
  - shouldReverseStringWhenValidInputProvided (input: "hello" → "olleh")
  - shouldHandleStringWithSpacesWhenReversing (input: "hello world" → "dlrow olleh")

- [X] T009 [P] [US1] Test reverse() edge cases in tests/unit/mock.class.test.ts (describe 'reverse()')
  - shouldReturnEmptyStringWhenEmptyInputProvided (input: "" → "")
  - shouldHandleSingleCharacterWhenReversing (input: "a" → "a")
  - shouldHandleUnicodeCharactersWhenReversing (input: "café" → "éfac")
  - shouldHandleEmojisWhenReversing (input: "👋🌍" → "🌍👋")

- [X] T010 [P] [US1] Test isPalindrome() normal operation in tests/unit/mock.class.test.ts (describe 'isPalindrome()')
  - shouldReturnTrueWhenStringIsPalindrome (input: "racecar" → true)
  - shouldReturnFalseWhenStringIsNotPalindrome (input: "hello" → false)
  - shouldIgnoreCaseWhenCheckingPalindrome (input: "RaceCar" → true)

- [X] T011 [P] [US1] Test isPalindrome() edge cases in tests/unit/mock.class.test.ts (describe 'isPalindrome()')
  - shouldIgnoreSpecialCharactersWhenCheckingPalindrome (input: "A man, a plan, a canal: Panama" → true)
  - shouldReturnTrueWhenStringIsEmpty (input: "" → true)
  - shouldReturnTrueWhenStringHasOnlySpecialCharacters (input: "!@#$%" → true)
  - shouldHandleNumericPalindromesCorrectly (input: "12321" → true)

- [X] T012 [US1] Verify User Story 1 coverage meets 90% threshold for reverse() and isPalindrome()
- [X] T013 [US1] Validate all User Story 1 tests follow AAA pattern with explicit comments
- [X] T014 [US1] Verify test names follow naming convention: should[ExpectedBehavior]When[StateUnderTest]

**Checkpoint**: At this point, reverse() and isPalindrome() should have full test coverage and all tests passing

---

## Phase 4: User Story 2 - Test Array Operations (Priority: P2)

**Goal**: Comprehensive tests for sum() and findMax() methods covering normal operation, edge cases, and special numeric values (NaN, Infinity)

**Independent Test**: Run `npm run test:coverage` and verify sum() and findMax() achieve ≥90% coverage with all tests passing

### Tests for User Story 2

- [X] T015 [P] [US2] Test sum() normal operation in tests/unit/mock.class.test.ts (describe 'sum()')
  - shouldCalculateSumWhenArrayHasMultipleElements (input: [1,2,3,4,5] → 15)
  - shouldHandleNegativeNumbersWhenSumming (input: [-5,-2,-10] → -17)
  - shouldHandleMixedPositiveAndNegativeNumbers (input: [10,-5,3,-2] → 6)
  - shouldHandleDecimalNumbers (input: [1.5,2.5,3.0] → 7.0)

- [X] T016 [P] [US2] Test sum() edge cases in tests/unit/mock.class.test.ts (describe 'sum()')
  - shouldReturnZeroWhenArrayIsEmpty (input: [] → 0)
  - shouldReturnElementWhenArrayHasSingleElement (input: [42] → 42)
  - shouldReturnZeroWhenArrayContainsOnlyZeros (input: [0,0,0] → 0)
  - shouldReturnNaNWhenArrayContainsNaN (input: [1,2,NaN,4] → NaN)
  - shouldReturnInfinityWhenArrayContainsInfinity (input: [1,2,Infinity] → Infinity)

- [X] T017 [P] [US2] Test findMax() normal operation in tests/unit/mock.class.test.ts (describe 'findMax()')
  - shouldFindMaximumInArrayWithPositiveNumbers (input: [10,5,20,3] → 20)
  - shouldFindMaximumInArrayWithNegativeNumbers (input: [-5,-2,-10] → -2)
  - shouldFindMaximumInArrayWithMixedNumbers (input: [-5,10,-3,7] → 10)
  - shouldHandleDecimalNumbers (input: [1.5,2.7,2.3] → 2.7)

- [X] T018 [P] [US2] Test findMax() edge cases in tests/unit/mock.class.test.ts (describe 'findMax()')
  - shouldReturnNullWhenArrayIsEmpty (input: [] → null)
  - shouldReturnElementWhenArrayHasSingleElement (input: [42] → 42)
  - shouldHandleDuplicateMaximumValues (input: [5,10,10,3] → 10)
  - shouldHandleAllSameValues (input: [7,7,7,7] → 7)
  - shouldHandleZeroAsMaximum (input: [0,-5,-10] → 0)
  - shouldReturnNaNWhenArrayContainsNaN (input: [1,2,NaN,4] → NaN)

- [X] T019 [US2] Verify User Story 2 coverage meets 90% threshold for sum() and findMax()
- [X] T020 [US2] Validate all User Story 2 tests follow AAA pattern with explicit comments
- [X] T021 [US2] Verify test names follow naming convention

**Checkpoint**: At this point, sum() and findMax() should have full test coverage including NaN/Infinity handling

---

## Phase 5: User Story 3 - Test Arithmetic Operations (Priority: P3)

**Goal**: Comprehensive tests for multiply() method covering normal operation and edge cases

**Independent Test**: Run `npm run test:coverage` and verify multiply() achieves ≥90% coverage with all tests passing

### Tests for User Story 3

- [X] T022 [P] [US3] Test multiply() normal operation in tests/unit/mock.class.test.ts (describe 'multiply()')
  - shouldMultiplyTwoPositiveNumbers (input: a=5, b=3 → 15)
  - shouldHandleMixedSignsCorrectly (input: a=-5, b=4 → -20)
  - shouldHandleDecimalNumbersWhenMultiplying (input: a=2.5, b=4 → 10)

- [X] T023 [P] [US3] Test multiply() edge cases in tests/unit/mock.class.test.ts (describe 'multiply()')
  - shouldReturnZeroWhenMultiplyingByZero (input: a=0, b=10 → 0)
  - shouldHandleTwoNegativeNumbers (input: a=-3, b=-4 → 12)
  - shouldHandleLargeNumbers (input: a=1000000, b=1000000 → 1000000000000)
  - shouldHandleVerySmallDecimals (input: a=0.1, b=0.2 → approximately 0.02, with floating point tolerance)

- [X] T024 [US3] Verify User Story 3 coverage meets 90% threshold for multiply()
- [X] T025 [US3] Validate all User Story 3 tests follow AAA pattern with explicit comments
- [X] T026 [US3] Verify test names follow naming convention

**Checkpoint**: All user stories should now have complete test coverage (all 5 methods tested)

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and quality checks across all tests

- [X] T027 Run full test suite and verify all tests pass: `npm run test:run`
- [X] T028 Generate and validate coverage report meets 90% threshold: `npm run test:coverage`
- [X] T029 Verify test suite execution time is under 5 seconds (requirement SC-004)
- [X] T030 [P] Validate all tests are independent (no execution order dependencies)
- [X] T031 [P] Review all test names for clarity and naming convention compliance
- [X] T032 [P] Verify AAA comments are present in all tests
- [X] T033 Validate no anti-patterns present (no logic in tests, no shared state, one act per test)
- [X] T034 Run test UI mode for visual inspection: `npm run test:ui`
- [X] T035 Update quickstart.md with any lessons learned from implementation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1, US2, US3 can then proceed in parallel (different methods, no conflicts)
  - Or sequentially in priority order (P1 → P2 → P3) if single developer
- **Polish (Phase 6)**: Depends on all three user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - Tests reverse() and isPalindrome()
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Tests sum() and findMax() - Independent from US1
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Tests multiply() - Independent from US1 and US2

### Within Each User Story

- Normal operation tests and edge case tests marked [P] can run in parallel
- All tests for a method can be written in parallel
- Coverage validation must come after all tests for that story are written
- AAA pattern and naming validation can run in parallel with coverage check

### Parallel Opportunities

- Phase 1: Tasks T002, T003, T004 can run in parallel
- Phase 2: Task T006 can start while T005 is being verified
- Phase 3-5: All three user stories can be developed in parallel by different developers (testing different methods)
- Within each story: All test tasks marked [P] can be written simultaneously
- Phase 6: Tasks T030, T031, T032 can run in parallel

---

## Parallel Example: User Story 1

```bash
# All these tests can be written in parallel (different test cases):
Task T008: "Test reverse() normal operation"
Task T009: "Test reverse() edge cases"
Task T010: "Test isPalindrome() normal operation"
Task T011: "Test isPalindrome() edge cases"

# After all tests written, run validations in parallel:
Task T012: "Verify coverage"
Task T013: "Validate AAA pattern"
Task T014: "Verify naming convention"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (install Vitest, configure)
2. Complete Phase 2: Foundational (verify class, create skeleton)
3. Complete Phase 3: User Story 1 (test reverse() and isPalindrome())
4. **STOP and VALIDATE**: Run coverage, verify ≥90% for these two methods
5. **DELIVERABLE**: MVP with string manipulation methods fully tested

### Incremental Delivery (Recommended)

1. Setup + Foundational → Testing infrastructure ready
2. Add User Story 1 → Validate independently → Commit (MVP: 2/5 methods tested)
3. Add User Story 2 → Validate independently → Commit (4/5 methods tested)
4. Add User Story 3 → Validate independently → Commit (5/5 methods tested - COMPLETE)
5. Polish → Final validation → Deploy

Each story adds test coverage incrementally without breaking previous tests.

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (reverse, isPalindrome)
   - Developer B: User Story 2 (sum, findMax)
   - Developer C: User Story 3 (multiply)
3. Each developer works independently on different methods
4. Merge and run Polish phase together

---

## Summary

- **Total Tasks**: 35
- **Parallel Tasks**: 23 (marked with [P])
- **User Stories**: 3 (P1, P2, P3)
- **Methods Tested**: 5 (reverse, sum, multiply, isPalindrome, findMax)
- **Minimum Test Cases**: 25+ (exceeds requirement of 3 per method)
- **Target Coverage**: 90% (lines, branches, functions, statements)
- **Performance Target**: < 5 seconds total execution time

---

## Notes

- All tasks follow strict checklist format: `- [ ] [ID] [P?] [Story] Description`
- [P] tasks = different methods/files, can run in parallel
- [Story] label (US1/US2/US3) maps task to user story for traceability
- Each user story tests different methods → fully independent
- Tests follow AAA pattern with explicit comments (constitutional requirement)
- Test naming follows `should[ExpectedBehavior]When[StateUnderTest]` convention
- Edge cases include NaN, Infinity, Unicode, empty inputs per clarification session
- Coverage threshold enforced by vitest.config.ts
- No mocking required (all pure functions)
- Framework: Vitest (per clarification, not Jest)
