# MCP Skill

Guidance for designing and using Model Context Protocol integrations.

## Focus areas

- Model tools, resources, and prompts as deliberate product surfaces.
- Think in terms of an MCP server mindset: capability boundaries, clear contracts, and predictable behavior.
- Evaluate security concerns such as secret exposure, unsafe mutations, and excessive trust in external systems.
- Use MCP when the task benefits from structured capabilities, discoverability, or durable integration contracts.
- Prefer simpler tools or direct code when MCP would add indirection without meaningful leverage.

## Heuristics

- Keep server capabilities narrow and well-scoped.
- Make failure modes explicit and observable.
- Avoid exposing more authority than the client needs.
