# Engineering Instructions

This project follows a pragmatic engineering baseline for AI-assisted development.

## Core rules

- Prefer clean architecture when it improves boundaries, clarity, and change safety.
- Keep controllers and endpoints thin. They should translate input and output, not own business rules.
- Centralize business logic in a service layer or equivalent application layer.
- Do not place domain decisions, orchestration, or policies inside controllers.
- Use strong typing and explicit contracts whenever the language and framework support them.
- Keep error handling predictable, consistent, and visible at system boundaries.
- Design with performance awareness. Avoid unnecessary queries, allocations, and blocking work.
- Favor designs that are easy to test in isolation and through integration flows.
- Apply SOLID principles pragmatically, not dogmatically.

## Working expectations

- Name modules and abstractions clearly.
- Optimize for maintainability and low coupling.
- Prefer explicit dependencies over hidden framework magic when practical.
- Keep changes focused and reversible.
