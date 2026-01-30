# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

<!--
  TYPESCRIPT-SPECIFIC PLAN TEMPLATE
  
  This template extends the base plan template with TypeScript-specific conventions:
  - Node.js runtime and npm/yarn package management
  - TypeScript compiler configuration (tsconfig.json)
  - Vitest or Jest testing framework
  - ES modules (import/export)
  - Type definitions (@types packages)
  - Common TypeScript project structures
  
  Based on: plan-template.md (language-agnostic base)
-->

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

**Language/Version**: TypeScript [version] (e.g., TypeScript 5.3+ with Node.js ≥18.x)  
**Primary Dependencies**: [e.g., Vitest ^1.0.0, @vitest/coverage-v8 ^1.0.0, or specify framework]  
**Storage**: [if applicable, e.g., PostgreSQL with pg driver, MongoDB, Redis, files or N/A]  
**Testing**: Vitest [version] or Jest [version]  
**Target Platform**: Node.js ≥18.x [specify if browser/electron/other]  
**Project Type**: [single/web (frontend+backend)/library/CLI]  
**Performance Goals**: [e.g., Test suite execution <1 second, API response <200ms, 1000 req/s]  
**Constraints**: [e.g., ≥90% test coverage, TypeScript strict mode enabled, <100MB memory]  
**Scale/Scope**: [e.g., N test cases for M methods/classes, X API endpoints, Y components]

### TypeScript Configuration

**Compiler Options**:
- `strict`: true (mandatory for type safety)
- `target`: ES2020 or higher
- `module`: ESNext or CommonJS
- `moduleResolution`: Node or Bundler
- `esModuleInterop`: true

**Type Checking**:
- All code must have explicit types (no implicit `any`)
- Strict null checks enabled
- No unused locals/parameters (or justified)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check

**I. AAA Pattern Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [All test requirements specify AAA pattern with explicit comments]

**II. F.I.R.S.T. Properties Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - Requirements ensure:
- **Fast**: [Test suite execution time requirement, e.g., <1 second]
- **Isolated**: [No external dependencies - databases, APIs, filesystem]
- **Repeatable**: [Deterministic operations, no random data/timing]
- **Self-validating**: [Automatic pass/fail with assertions]
- **Timely**: [Tests written for existing/new code]

**III. Test Isolation Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [No external dependencies required, or properly mocked]

**IV. Naming Convention Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - Test names must follow camelCase: `shouldDoSomethingWhenConditionMet`

**V. Coverage Gate Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [Requires ≥90% coverage or specify target]

**VI. Type Safety Compliance** (TypeScript-specific)
[✅ PASS / ❌ FAIL / N/A] - [All code properly typed, no `any` except justified, strict mode enabled]

**Anti-Patterns Check**
[✅ PASS / ❌ FAIL] - [Requirements prohibit logic in tests, shared state, multiple acts per test]

**Overall Pre-Design Assessment**: [✅ READY TO PROCEED / ❌ BLOCKED / ⚠️ NEEDS REVIEW]

---

### Post-Design Check

**Design Artifacts Review**:
- [✅/❌] data-model.md: [Defines test cases/data structures with TypeScript types]
- [✅/❌] contracts/: [Specifies method signatures with TypeScript types]
- [✅/❌] quickstart.md: [Provides TypeScript implementation examples]

**I. AAA Pattern Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [quickstart.md template shows AAA comments in every test example]

**II. F.I.R.S.T. Properties Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - Design confirms:
- **Fast**: [Expected execution time]
- **Isolated**: [Each test independent, no shared state]
- **Repeatable**: [Deterministic operations]
- **Self-validating**: [Vitest/Jest expect() assertions]
- **Timely**: [Tests for existing/new code]

**III. Test Isolation Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - data-model.md specifies:
- No shared state between tests
- No execution order dependency
- Each test independent

**IV. Naming Convention Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [All test names follow camelCase: shouldDoSomethingWhenConditionMet]

**V. Coverage Gate Compliance** (for unit tests)
[✅ PASS / ❌ FAIL / N/A] - [data-model.md targets coverage requirement]:
- [N] test cases cover all code paths
- All branches tested
- Edge cases comprehensive

**VI. Type Safety Compliance** (TypeScript-specific)
[✅ PASS / ❌ FAIL / N/A] - Design ensures:
- All function signatures properly typed
- Input/output types explicit
- No use of `any` (or justified)
- Generic types properly constrained

**VII. Anti-Patterns Check**
[✅ PASS / ❌ FAIL] - quickstart.md examples show:
- No logic in tests (no if/else, loops)
- Single assertion per test
- No timing dependencies
- Clear, meaningful assertions
- No type `any` in test code

**Overall Post-Design Assessment**: [✅ ALL GATES PASSED / ❌ BLOCKED / ⚠️ ISSUES FOUND]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── [method].md      # TypeScript contracts with type signatures
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Option 1: Single TypeScript project (DEFAULT for libraries/utilities)
src/
├── models/              # Data models and types
├── services/            # Business logic services
├── utils/               # Utility functions
└── index.ts             # Main entry point

tests/
├── unit/                # Unit tests (*.test.ts)
├── integration/         # Integration tests
└── fixtures/            # Test data and mocks

# TypeScript Configuration
tsconfig.json            # TypeScript compiler configuration
vitest.config.ts         # Vitest configuration (or jest.config.ts)
package.json             # Dependencies and scripts

# Option 2: TypeScript Web Application (frontend + backend)
backend/
├── src/
│   ├── models/          # Data models with TypeScript types
│   ├── services/        # Business logic
│   ├── api/             # Express/Fastify routes with typed handlers
│   └── index.ts
├── tests/
│   └── unit/
└── tsconfig.json

frontend/
├── src/
│   ├── components/      # React/Vue/Angular components with TypeScript
│   ├── pages/           # Page components
│   ├── services/        # API clients with typed responses
│   ├── types/           # Shared type definitions
│   └── index.tsx
├── tests/
│   └── unit/
└── tsconfig.json

# Option 3: TypeScript Node.js API (Express/Fastify/NestJS)
src/
├── controllers/         # Route controllers with typed request/response
├── services/            # Business logic
├── models/              # Database models with types
├── middleware/          # Express middleware
├── types/               # Type definitions
└── app.ts

tests/
├── unit/
├── integration/
└── e2e/

# Option 4: TypeScript Library/Package
src/
├── core/                # Core functionality
├── types/               # Public type definitions
├── utils/               # Helper functions
└── index.ts             # Public API exports

tests/
└── unit/

dist/                    # Compiled JavaScript output
├── index.js
├── index.d.ts           # Type declarations
└── [...]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above. Specify if using existing structure or creating new paths.]

### TypeScript-Specific Files

**tsconfig.json**: TypeScript compiler configuration
- Ensure `strict: true` for maximum type safety
- Configure `paths` for module aliases if needed
- Set `esModuleInterop: true` for better import compatibility

**vitest.config.ts** (or jest.config.ts): Test framework configuration
- TypeScript support via `ts-node` or Vite
- Coverage configuration with v8 or istanbul
- Test path patterns

**package.json**: Dependencies and scripts
```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "vitest": "^1.0.0",
    "@vitest/coverage-v8": "^1.0.0",
    "@types/node": "^20.0.0"
  }
}
```

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

[Document any constitutional violations and their justifications]

**No violations detected** - All constitutional requirements are satisfied without exceptions.

---

## TypeScript-Specific Notes

### Type Safety Considerations

- All public APIs must have explicit return types
- Function parameters must be typed (no implicit `any`)
- Use `unknown` instead of `any` when type is truly unknown
- Prefer interfaces for object shapes, types for unions/intersections
- Use generics to maintain type information through transformations

### Testing Patterns

```typescript
describe('ClassName', () => {
  describe('methodName()', () => {
    test('shouldDoSomethingWhenConditionMet', () => {
      // Arrange
      const input: InputType = createTestInput();
      const expected: OutputType = expectedOutput();
      
      // Act
      const result: OutputType = methodUnderTest(input);
      
      // Assert
      expect(result).toEqual(expected);
    });
  });
});
```

### Common Dependencies

- **Testing**: `vitest`, `@vitest/coverage-v8`, or `jest`, `@types/jest`
- **Type Definitions**: `@types/node`, `@types/[library]`
- **Linting**: `eslint`, `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`
- **Formatting**: `prettier`

### Build Output

- Compiled JavaScript in `dist/` or `build/`
- Type declarations (`.d.ts`) for library consumers
- Source maps for debugging
- ESM and/or CommonJS output depending on target
