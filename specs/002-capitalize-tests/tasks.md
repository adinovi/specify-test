# Tasks: Unit Tests for capitalize() Method

**Input**: Design documents from `/specs/002-capitalize-tests/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: This feature IS about creating tests for the capitalize() method. All tasks are test-related.

**Organization**: Tasks are grouped by user story (testing different aspects of capitalize()) to enable independent implementation and validation.

## Format: `- [ ] [ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different test cases, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Single project structure:
- Tests: `tests/unit/`
- Source: `src/`
- Config: project root

---

## Phase 1: Setup (No Additional Setup Needed)

**Purpose**: Verify testing infrastructure from 001-unit-test is ready

**Note**: All infrastructure (Vitest, coverage, test scripts) already exists from feature 001-unit-test. This phase is verification only.

- [X] T001 Verify Vitest and coverage dependencies installed in package.json
- [X] T002 Verify vitest.config.ts exists with 90% coverage thresholds
- [X] T003 Verify tests/unit/ directory exists
- [X] T004 Verify src/mock.class.ts contains capitalize() method

---

## Phase 2: Foundational (Test File Preparation)

**Purpose**: Prepare test file structure for capitalize() tests

**⚠️ CRITICAL**: Test file must have capitalize() describe block before writing individual tests

- [X] T005 Open tests/unit/mock.class.test.ts (already exists with 39 tests)
- [X] T006 Add new describe('capitalize()') block after existing findMax() tests
- [X] T007 Verify test file imports and MockUtility instance creation (already present)

**Checkpoint**: Test structure ready - capitalize() test implementation can now begin in parallel by test case

---

## Phase 3: User Story 1 - Test Basic Capitalization (Priority: P1) 🎯 MVP

**Goal**: Verify capitalize() correctly handles normal string capitalization use cases

**Independent Test**: Run `npm run test:run` and verify all P1 tests pass with capitalize() method covered

### Tests for User Story 1

- [X] T008 [P] [US1] Test basic multi-word capitalization in tests/unit/mock.class.test.ts
  - shouldCapitalizeEachWordWhenMultipleWordsProvided (input: 'hello world' → 'Hello World')

- [X] T009 [P] [US1] Test mixed case normalization in tests/unit/mock.class.test.ts
  - shouldNormalizeMixedCaseWhenProvided (input: 'hELLo WoRLD' → 'Hello World')

- [X] T010 [P] [US1] Test single word capitalization in tests/unit/mock.class.test.ts
  - shouldCapitalizeSingleWordWhenProvided (input: 'hello' → 'Hello')

- [X] T011 [P] [US1] Test single character capitalization in tests/unit/mock.class.test.ts
  - shouldCapitalizeSingleCharacterWhenProvided (input: 'a' → 'A')

- [X] T012 [US1] Run tests and verify User Story 1 basic functionality passes
- [X] T013 [US1] Validate all User Story 1 tests follow AAA pattern with explicit comments
- [X] T014 [US1] Verify test names follow naming convention: should[ExpectedBehavior]When[StateUnderTest]

**Checkpoint**: At this point, basic capitalize() functionality is fully tested and working

---

## Phase 4: User Story 2 - Test Edge Cases (Priority: P2)

**Goal**: Verify capitalize() handles boundary conditions, whitespace, and special characters correctly

**Independent Test**: Run `npm run test:run` and verify all P2 edge case tests pass

### Tests for User Story 2 - Whitespace Handling

- [X] T015 [P] [US2] Test empty string handling in tests/unit/mock.class.test.ts
  - shouldReturnEmptyStringWhenEmptyStringProvided (input: '' → '')

- [X] T016 [P] [US2] Test multiple consecutive spaces in tests/unit/mock.class.test.ts
  - shouldHandleMultipleConsecutiveSpacesWhenProvided (input: 'hello  world' → 'Hello  World')

- [X] T017 [P] [US2] Test leading space preservation in tests/unit/mock.class.test.ts
  - shouldPreserveLeadingSpaceWhenProvided (input: ' hello' → ' Hello')

- [X] T018 [P] [US2] Test trailing space preservation in tests/unit/mock.class.test.ts
  - shouldPreserveTrailingSpaceWhenProvided (input: 'hello ' → 'Hello ')

### Tests for User Story 2 - Special Characters

- [X] T019 [P] [US2] Test numbers mixed with letters in tests/unit/mock.class.test.ts
  - shouldPreserveNumbersWhenMixedWithLetters (input: 'hello123 world456' → 'Hello123 World456')

- [X] T020 [P] [US2] Test special character preservation in tests/unit/mock.class.test.ts
  - shouldPreserveSpecialCharactersWhenProvided (input: 'hello! world?' → 'Hello! World?')

- [X] T021 [P] [US2] Test hyphenated word handling in tests/unit/mock.class.test.ts
  - shouldTreatHyphenatedAsOneWordWhenProvided (input: 'hello-world test' → 'Hello-world Test')

- [X] T022 [US2] Run tests and verify User Story 2 edge cases pass
- [X] T023 [US2] Validate all User Story 2 tests follow AAA pattern with explicit comments
- [X] T024 [US2] Verify test names follow naming convention

**Checkpoint**: At this point, capitalize() edge case handling is fully tested

---

## Phase 5: User Story 3 - Test Unicode and International Characters (Priority: P3)

**Goal**: Verify capitalize() handles Unicode characters (accented letters, emojis) correctly

**Independent Test**: Run `npm run test:run` and verify all P3 Unicode tests pass

### Tests for User Story 3

- [X] T025 [P] [US3] Test accented character capitalization in tests/unit/mock.class.test.ts
  - shouldCapitalizeAccentedCharactersWhenProvided (input: 'café résumé' → 'Café Résumé')

- [X] T026 [P] [US3] Test emoji preservation in tests/unit/mock.class.test.ts
  - shouldPreserveEmojisWhenProvided (input: 'hello 👋 world 🌍' → 'Hello 👋 World 🌍')

- [X] T027 [P] [US3] Test mixed Unicode and ASCII in tests/unit/mock.class.test.ts
  - shouldHandleMixedUnicodeAndAsciiWhenProvided (input: 'hello ñoño world' → 'Hello Ñoño World')

- [X] T028 [US3] Run tests and verify User Story 3 Unicode handling passes
- [X] T029 [US3] Validate all User Story 3 tests follow AAA pattern with explicit comments
- [X] T030 [US3] Verify test names follow naming convention

**Checkpoint**: All user stories complete - capitalize() has comprehensive test coverage

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and quality checks across all tests

- [X] T031 Run full test suite and verify all 53 tests pass (39 existing + 14 new): `npm run test:run`
- [X] T032 Generate and validate coverage report meets ≥90% threshold: `npm run test:coverage`
- [X] T033 Verify capitalize() test suite execution time is under 1 second (requirement SC-003)
- [X] T034 [P] Validate all 14 tests are independent (no execution order dependencies)
- [X] T035 [P] Review all 14 test names for clarity and naming convention compliance
- [X] T036 [P] Verify AAA comments are present in all 14 tests
- [X] T037 Validate no anti-patterns present (no logic in tests, no shared state, one act per test)
- [X] T038 Run test UI mode for visual inspection: `npm run test:ui` (optional)
- [X] T039 Verify zero test flakiness by running test suite 3 times consecutively

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Verification only - can start immediately
- **Foundational (Phase 2)**: Depends on Setup verification - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1, US2, US3 can then proceed in parallel (different test cases, no conflicts)
  - Or sequentially in priority order (P1 → P2 → P3) if single developer
- **Polish (Phase 6)**: Depends on all three user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - Tests basic capitalization
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Tests edge cases - Independent from US1
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Tests Unicode - Independent from US1 and US2

### Within Each User Story

- All test tasks marked [P] can be written in parallel (different test cases)
- Validation tasks (AAA, naming, run tests) must come after all tests for that story are written
- Each user story is independently testable and deliverable

### Parallel Opportunities

- Phase 1: All verification tasks can run in parallel
- Phase 2: Sequential (must prepare structure before writing tests)
- Phase 3-5: All three user stories can be developed in parallel by different developers
- Within each story: All test tasks marked [P] can be written simultaneously (11 tasks)
- Phase 6: Tasks T034, T035, T036 can run in parallel

---

## Parallel Example: User Story 1

```bash
# All these tests can be written in parallel (different test cases):
Task T008: "Test basic multi-word capitalization"
Task T009: "Test mixed case normalization"
Task T010: "Test single word capitalization"
Task T011: "Test single character capitalization"

# After all tests written, run validations in parallel:
Task T012: "Run tests and verify"
Task T013: "Validate AAA pattern"
Task T014: "Verify naming convention"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup verification
2. Complete Phase 2: Foundational (add describe block)
3. Complete Phase 3: User Story 1 (4 basic tests)
4. **STOP and VALIDATE**: Run tests, verify coverage for basic functionality
5. **DELIVERABLE**: MVP with basic capitalization fully tested

### Incremental Delivery (Recommended)

1. Setup + Foundational → Test structure ready
2. Add User Story 1 → Validate independently → Commit (MVP: basic tests)
3. Add User Story 2 → Validate independently → Commit (edge cases covered)
4. Add User Story 3 → Validate independently → Commit (Unicode support - COMPLETE)
5. Polish → Final validation → Deploy

Each story adds test coverage incrementally without breaking previous tests.

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (basic capitalization - 4 tests)
   - Developer B: User Story 2 (edge cases - 7 tests)
   - Developer C: User Story 3 (Unicode - 3 tests)
3. Each developer works independently on different test cases
4. Merge and run Polish phase together

---

## Summary

- **Total Tasks**: 39
- **Parallel Tasks**: 14 (marked with [P])
- **User Stories**: 3 (P1, P2, P3)
- **New Tests**: 14 (extends existing 39 tests to 53 total)
- **Target Coverage**: ≥90% for capitalize() method (expected 100%)
- **Performance Target**: < 1 second total execution time (14 new tests < 150ms)

---

## Notes

- All tasks follow strict checklist format: `- [ ] [ID] [P?] [Story] Description`
- [P] tasks = different test cases, can run in parallel
- [Story] label (US1/US2/US3) maps task to user story for traceability
- Each user story tests different aspects of capitalize() → fully independent
- Tests follow AAA pattern with explicit comments (constitutional requirement)
- Test naming follows `should[ExpectedBehavior]When[StateUnderTest]` convention
- No additional setup needed - reuses infrastructure from 001-unit-test
- Framework: Vitest (already configured)
- No mocking required (pure function testing)
- All tests added to existing tests/unit/mock.class.test.ts file
- Expected final test count: 53 tests (39 existing + 14 new)
