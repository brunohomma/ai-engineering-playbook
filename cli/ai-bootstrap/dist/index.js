#!/usr/bin/env node
import path from "node:path";
import { homedir } from "node:os";
import fs from "fs-extra";
import inquirer from "inquirer";
import { copyDirectory } from "./utils/file.js";
import { ensureGitignoreEntries } from "./utils/gitignore.js";
const TEMPLATE_BASE = path.join(homedir(), "workspace", "tools", "ai-engineering-playbook", "templates", "base");
async function run() {
    const args = process.argv.slice(2);
    const [command] = args;
    if (!command || command === "--help" || command === "-h" || command === "help") {
        printHelp();
        return;
    }
    if (command !== "init") {
        console.error(`[ai-bootstrap] Unknown command: ${command}`);
        console.error("[ai-bootstrap] Run 'ai-bootstrap --help' to see available commands.");
        process.exitCode = 1;
        return;
    }
    const projectRoot = process.cwd();
    const aiTarget = path.join(projectRoot, ".ai");
    const codexTarget = path.join(projectRoot, ".codex");
    console.log(`[ai-bootstrap] Project root: ${projectRoot}`);
    console.log(`[ai-bootstrap] Template source: ${TEMPLATE_BASE}`);
    if (!(await fs.pathExists(TEMPLATE_BASE))) {
        throw new Error(`Template base not found at ${TEMPLATE_BASE}`);
    }
    const aiExists = await fs.pathExists(aiTarget);
    const codexExists = await fs.pathExists(codexTarget);
    if (aiExists || codexExists) {
        const { shouldOverwrite } = await inquirer.prompt([
            {
                type: "confirm",
                name: "shouldOverwrite",
                message: "Existing .ai or .codex directories were found. Overwrite them?",
                default: false,
            },
        ]);
        if (!shouldOverwrite) {
            console.log("[ai-bootstrap] Aborted. No files were changed.");
            return;
        }
    }
    console.log("[ai-bootstrap] Copying .ai template...");
    await copyDirectory(path.join(TEMPLATE_BASE, ".ai"), aiTarget);
    console.log("[ai-bootstrap] Copying .codex template...");
    await copyDirectory(path.join(TEMPLATE_BASE, ".codex"), codexTarget);
    console.log("[ai-bootstrap] Updating .gitignore...");
    await ensureGitignoreEntries(projectRoot, [".ai-local/", ".codex/"]);
    console.log("[ai-bootstrap] Bootstrap completed successfully.");
}
function printHelp() {
    console.log(`ai-bootstrap

Usage:
  ai-bootstrap init
  ai-bootstrap --help

Commands:
  init      Copy .ai and .codex templates into the current project
  help      Show CLI usage information

Options:
  -h, --help  Show CLI usage information
`);
}
run().catch((error) => {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`[ai-bootstrap] Failed: ${message}`);
    process.exitCode = 1;
});
