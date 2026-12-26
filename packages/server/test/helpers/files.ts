import { open } from 'node:fs/promises';

/** 原地覆盖已有文件，保留 Windows 隐藏属性（如工作树的 `.git` 文件）。 */
export async function overwriteFile(path: string, data: string | Uint8Array) {
  const file = await open(path, 'r+');
  try {
    await file.truncate(0);
    await file.writeFile(data);
  } finally {
    await file.close();
  }
}
