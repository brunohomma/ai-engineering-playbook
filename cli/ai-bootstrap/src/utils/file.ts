import fs from "fs-extra";

export async function copyDirectory(source: string, target: string): Promise<void> {
  await fs.remove(target);
  await fs.copy(source, target, { overwrite: true, errorOnExist: false });
}
