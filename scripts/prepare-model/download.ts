import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { BODY_PARTS_URL, CACHE_DIR, Z_ANATOMY_URL, type ZAnatomyFile } from './config/sources.ts';

const loadCached = async (url: string, cacheName: string): Promise<Buffer> => {
  const file = join(CACHE_DIR, cacheName);

  if (!existsSync(file)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to download ${url}: ${response.status}`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
  }

  return readFile(file);
};

export const loadSourceStl = (fmaId: number) =>
  loadCached(`${BODY_PARTS_URL}/FMA${fmaId}.stl`, `bodyparts3d/FMA${fmaId}.stl`);

export const loadSourceFbx = (name: ZAnatomyFile) =>
  loadCached(`${Z_ANATOMY_URL}/${name}.fbx`, `z-anatomy/${name}.fbx`);
