# TypeScript Backend Skill

Senior guidance for Node.js and TypeScript services.

## Principles

- Use strong typing to make data flow, failure modes, and contracts explicit.
- Organize modules around maintainable backend boundaries rather than framework convenience alone.
- Prefer explicit interfaces, DTOs, and service contracts for change safety.
- Keep the codebase easy to refactor by limiting coupling and hidden side effects.

## Heuristics

- Model input and output shapes explicitly at boundaries.
- Avoid `any`, silent coercion, and overly broad shared abstractions.
- Refactor toward smaller modules when responsibilities start to blur.
