import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { CACHE_DIR, SOURCE_URL } from './config.ts';

export const loadSourceStl = async (fmaId: number): Promise<Buffer> => {
  const file = join(CACHE_DIR, `FMA${fmaId}.stl`);

  if (!existsSync(file)) {
    const response = await fetch(`${SOURCE_URL}/FMA${fmaId}.stl`);
    if (!response.ok) {
      throw new Error(`Failed to download FMA${fmaId}: ${response.status}`);
    }
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
  }

  return readFile(file);
};
