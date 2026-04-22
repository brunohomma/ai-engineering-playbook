import path from "node:path";

import fs from "fs-extra";

export async function ensureGitignoreEntries(
  projectRoot: string,
  entries: string[],
): Promise<void> {
  const gitignorePath = path.join(projectRoot, ".gitignore");
  const exists = await fs.pathExists(gitignorePath);
  const originalContent = exists ? await fs.readFile(gitignorePath, "utf8") : "";
  const lines = originalContent
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const missingEntries = entries.filter((entry) => !lines.includes(entry));

  if (missingEntries.length === 0) {
    return;
  }

  const normalizedOriginal = originalContent.trimEnd();
  const contentParts = [normalizedOriginal, ...missingEntries].filter(Boolean);
  const nextContent = `${contentParts.join("\n")}\n`;

  await fs.writeFile(gitignorePath, nextContent, "utf8");
}
