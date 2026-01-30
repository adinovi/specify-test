# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

<!--
  LANGUAGE-AGNOSTIC PLAN TEMPLATE
  
  This is the base template for implementation plans. During `/speckit.plan`, 
  a language-specific variant will be selected based on:
  1. Detected project language (from file extensions, package.json, requirements.txt, etc.)
  2. User specification in the command
  3. Existing project configuration
  
  Available language-specific templates:
  - plan-template-typescript.md (TypeScript + Node.js + Vitest/Jest) ✅ AVAILABLE
  
  Planned templates (not yet implemented):
  - plan-template-python.md (Python + pytest)
  - plan-template-java.md (Java + JUnit)
  - plan-template-csharp.md (C# + xUnit/NUnit)
  - plan-template-go.md (Go + testing)
  - plan-template-rust.md (Rust + cargo test)
  
  Language-specific templates include:
  - Framework-specific dependencies and versions
  - Language-specific project structures
  - Platform-specific performance constraints
  - Idiomatic testing patterns
  - Build tool configuration (npm, pip, maven, cargo, etc.)
-->

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., TypeScript 5.x, Python 3.11, Java 17, Go 1.21, Rust 1.75 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., Express, FastAPI, Spring Boot, Gin, Actix or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., PostgreSQL, MongoDB, Redis, files or N/A]  
**Testing**: [e.g., Vitest, pytest, JUnit, xUnit, testing, cargo test or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Node.js 18+, Linux server, JVM, .NET 8, Browser or NEEDS CLARIFICATION]  
**Project Type**: [single/web/mobile - determines source structure]  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, test suite <1s, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, ≥90% coverage, <100MB memory or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, N test cases, M methods/classes or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

### Pre-Design Check

**I. [Constitutional Requirement 1]**
[✅ PASS / ❌ FAIL / ⚠️ PARTIAL] - [Brief justification]

**II. [Constitutional Requirement 2]**
[✅ PASS / ❌ FAIL / ⚠️ PARTIAL] - [Brief justification]

**Overall Pre-Design Assessment**: [✅ READY TO PROCEED / ❌ BLOCKED / ⚠️ NEEDS REVIEW]

---

### Post-Design Check

**Design Artifacts Review**:
- [✅/❌] data-model.md: [Brief review]
- [✅/❌] contracts/: [Brief review]
- [✅/❌] quickstart.md: [Brief review]

**I. [Constitutional Requirement 1]**
[✅ PASS / ❌ FAIL / ⚠️ PARTIAL] - [Design compliance details]

**II. [Constitutional Requirement 2]**
[✅ PASS / ❌ FAIL / ⚠️ PARTIAL] - [Design compliance details]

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
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths. The delivered plan must not include Option labels.
  
  Language-specific templates will provide more detailed structures based on
  idiomatic patterns for that language/framework.
-->

```text
# Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# Option 2: Web application (frontend + backend)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# Option 3: Mobile + API (iOS/Android)
api/
└── [same as backend above]

mobile/
└── [platform-specific structure]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

[Document any constitutional violations and their justifications]

**No violations detected** - All constitutional requirements are satisfied without exceptions.
