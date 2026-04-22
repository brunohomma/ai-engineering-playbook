# AI Engineering Playbook

This repository is the central baseline for AI-assisted software engineering. It provides reusable project templates, initial agent and skill definitions, and a bootstrap CLI for injecting those conventions into other repositories.

## What this project does

This project has four main functions:

1. Store a reusable `.ai` baseline with engineering instructions, agent prompts, and skill references.
2. Store a reusable `.codex` baseline with an initial Codex configuration file.
3. Provide a CLI named `ai-bootstrap` that copies those templates into any target project.
4. Serve as the versioned source of truth for future improvements to agents, skills, templates, and automation.

## Repository structure

```text
.
├── agents/
├── cli/
│   └── ai-bootstrap/
├── core/
├── skills/
└── templates/
    └── base/
        ├── .ai/
        │   ├── instructions.md
        │   ├── agents/
        │   └── skills/
        └── .codex/
            └── config.toml
```

## Main capabilities

### 1. Base engineering instructions

The `.ai/instructions.md` template defines the shared engineering baseline for projects using this playbook, including:

- clean architecture
- thin controllers and endpoints
- service-layer driven business logic
- strong typing
- predictable error handling
- performance awareness
- testability
- pragmatic SOLID

### 2. Predefined agents

The `.ai/agents/` directory ships with initial agent profiles for:

- `developer`
- `reviewer`
- `tester`
- `architect`
- `git`

These files are intended to give consistent starting behavior for implementation, review, testing, architecture, and Git workflow tasks.

### 3. Predefined skills

The `.ai/skills/` directory includes initial guidance for:

- Django backend engineering
- Node.js and TypeScript backend engineering
- RAG systems
- MCP usage and design

These skill files act as reusable context for common engineering and AI-related problem spaces.

### 4. Bootstrap CLI

The CLI copies the base templates from this repository into another project.

The main command is:

```bash
ai-bootstrap init
```

When `ai-bootstrap init` runs, it:

1. Detects the current working directory.
2. Checks whether `.ai` already exists.
3. Checks whether `.codex` already exists.
4. Prompts for confirmation before overwriting existing template directories.
5. Copies `.ai/` from `templates/base/.ai`.
6. Copies `.codex/` from `templates/base/.codex`.
7. Updates `.gitignore` to ensure these entries exist:
   - `.ai-local/`
   - `.codex/`

The CLI also supports:

```bash
ai-bootstrap --help
```

This prints the available commands and expected usage.

## How to set up this repository

### Prerequisites

- Node.js installed
- npm installed
- access to this repository in `~/workspace/tools/ai-engineering-playbook`

### Install the CLI locally

From the repository root:

```bash
cd cli/ai-bootstrap
npm install
npm run build
npm link
```

After that, the `ai-bootstrap` command should be available in your shell.

You can verify the CLI interface with:

```bash
ai-bootstrap --help
```

## How to use the CLI in another project

### Step 1. Move into the target project

```bash
cd /path/to/your-project
```

### Step 2. Run the bootstrap command

```bash
ai-bootstrap init
```

### Step 3. Review the generated files

The CLI will create:

- `.ai/`
- `.codex/`

It will also update `.gitignore` if needed.

### Step 4. Adapt the templates to the target project

Review and customize:

- `.ai/instructions.md`
- `.ai/agents/*`
- `.ai/skills/*`
- `.codex/config.toml`

The templates are intentionally minimal and are expected to evolve per project.

## Typical workflow

Use this repository in the following way:

1. Maintain and improve the base templates here.
2. Rebuild and relink the CLI when the bootstrap logic changes.
3. Run `ai-bootstrap init` inside a target repository.
4. Adjust the generated `.ai` and `.codex` files to match the target system.
5. Commit those generated files in the target repository when they are ready.

## Source files worth knowing

- `templates/base/.ai/instructions.md`: shared engineering rules
- `templates/base/.ai/agents/`: initial agent definitions
- `templates/base/.ai/skills/`: initial skill definitions
- `templates/base/.codex/config.toml`: initial Codex configuration
- `cli/ai-bootstrap/src/index.ts`: CLI entrypoint
- `cli/ai-bootstrap/src/utils/file.ts`: template copy helper
- `cli/ai-bootstrap/src/utils/gitignore.ts`: `.gitignore` update helper

## Notes

- The templates in this repository are the canonical baseline.
- The generated files in target projects are starting points, not fixed policy.
- This repository is designed to evolve as team conventions, automation, and AI workflows mature.
