# Feature Specification: Unit Tests for capitalize() Method

**Feature Branch**: `002-capitalize-tests`  
**Created**: January 29, 2026  
**Status**: Draft  
**Input**: User description: "unit test per i file in src"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Test Basic Capitalization (Priority: P1) 🎯 MVP

As a developer, I want to verify that the capitalize() method correctly capitalizes the first letter of each word in normal strings, so that I can ensure basic functionality works as expected.

**Why this priority**: Core functionality - without this working, the method is unusable. This is the MVP that validates the primary use case.

**Independent Test**: Run tests for capitalize() method with simple multi-word strings and verify first letter of each word is uppercase.

**Acceptance Scenarios**:

1. **Given** a simple lowercase string, **When** capitalize() is called, **Then** the first letter of each word is uppercase and remaining letters are lowercase
2. **Given** a mixed case string, **When** capitalize() is called, **Then** the output normalizes to first letter uppercase per word
3. **Given** a single word, **When** capitalize() is called, **Then** only the first letter is capitalized

---

### User Story 2 - Test Edge Cases (Priority: P2)

As a developer, I want to verify that the capitalize() method handles edge cases (empty strings, single characters, multiple spaces, special characters) correctly, so that the method is robust and doesn't fail unexpectedly.

**Why this priority**: Ensures robustness and prevents production bugs. Not blocking for basic functionality but critical for quality.

**Independent Test**: Run tests with boundary conditions (empty strings, whitespace, special characters) and verify graceful handling.

**Acceptance Scenarios**:

1. **Given** an empty string, **When** capitalize() is called, **Then** an empty string is returned
2. **Given** a string with multiple consecutive spaces, **When** capitalize() is called, **Then** each word is capitalized correctly regardless of spacing
3. **Given** a string with special characters, **When** capitalize() is called, **Then** only alphabetic characters are capitalized
4. **Given** strings with numbers, **When** capitalize() is called, **Then** numbers are preserved and words are capitalized

---

### User Story 3 - Test Unicode and Non-ASCII Characters (Priority: P3)

As a developer, I want to verify that the capitalize() method handles Unicode characters (accented letters, non-Latin scripts) correctly, so that the method works internationally.

**Why this priority**: Important for international use cases but not blocking for basic English text functionality.

**Independent Test**: Run tests with Unicode strings (accented characters, emojis) and verify correct capitalization behavior.

**Acceptance Scenarios**:

1. **Given** a string with accented characters (é, ñ, ü), **When** capitalize() is called, **Then** accented characters are capitalized correctly
2. **Given** a string with emojis, **When** capitalize() is called, **Then** emojis are preserved and words are capitalized
3. **Given** a string with mixed Unicode and ASCII, **When** capitalize() is called, **Then** both are handled appropriately

---

### Edge Cases

- What happens when the string contains only whitespace?
- How does the method handle strings with tabs or newlines?
- What happens with strings starting with numbers or special characters?
- How are hyphenated words (e.g., "hello-world") handled?
- What happens with strings containing only special characters?
- How are abbreviations or acronyms preserved?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tests MUST verify that the first letter of each word is capitalized
- **FR-002**: Tests MUST verify that remaining letters in each word are lowercased
- **FR-003**: Tests MUST verify correct handling of empty strings
- **FR-004**: Tests MUST verify correct handling of single-character inputs
- **FR-005**: Tests MUST verify correct handling of multiple consecutive spaces
- **FR-006**: Tests MUST verify correct handling of strings with special characters
- **FR-007**: Tests MUST verify correct handling of strings with numbers
- **FR-008**: Tests MUST verify correct handling of Unicode characters (accented letters)
- **FR-009**: Tests MUST verify correct handling of strings containing emojis
- **FR-010**: All tests MUST follow AAA pattern (Arrange-Act-Assert) with explicit comments
- **FR-011**: Test names MUST follow the naming convention: should[ExpectedBehavior]When[StateUnderTest]

### Key Entities

- **TestCase**: Represents a single test scenario with input string, expected output, and test description
- **MockUtility**: The class under test containing the capitalize() method
- **TestSuite**: Collection of organized test cases for the capitalize() method

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Test coverage for capitalize() method achieves ≥90% (lines, branches, functions, statements)
- **SC-002**: All edge cases (empty string, whitespace, special characters, Unicode) have corresponding test cases
- **SC-003**: Test suite for capitalize() executes in under 1 second
- **SC-004**: All tests follow constitutional requirements (AAA pattern, F.I.R.S.T. properties, naming convention)
- **SC-005**: Minimum of 10 distinct test cases covering normal operation and edge cases
- **SC-006**: Zero test flakiness - all tests pass consistently on repeated runs

## Assumptions

- The capitalize() method uses JavaScript's built-in toUpperCase()/toLowerCase() methods, so Unicode handling depends on JavaScript engine capabilities
- Whitespace preservation between words is expected (method splits on spaces and rejoins)
- The testing framework (Vitest) is already configured from previous feature 001-unit-test
- Constitutional requirements from .specify/memory/constitution.md apply to all tests
- The method is intended for English and common European languages primarily
- Hyphenated words are treated as single words (no capitalization after hyphen)

## Out of Scope

- Performance testing with extremely large strings (>10,000 characters)
- Localization-specific capitalization rules (e.g., Turkish dotted/dotless i)
- Testing with bidirectional text (RTL languages like Arabic/Hebrew)
- Integration testing with other MockUtility methods
- Testing the actual capitalize() implementation logic (only testing via public API)
- Modifying the capitalize() method implementation based on test findings


### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]
