import type { Document } from '@gltf-transform/core';

import { simplify, weld } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

import { NECK_CUT_HEIGHT, SIMPLIFY_ERROR, type ZAnatomyFile } from './config/sources.ts';
import { addMesh, createDocument } from './document.ts';
import { loadSourceStl } from './download.ts';
import { cutBelow, mergePositions, toSceneSpace } from './geometry.ts';
import { parseBinaryStl } from './stl.ts';
import { loadZAnatomyMeshes } from './zAnatomy.ts';

// Soft tissue is smooth, so the error limit alone decides how far it is simplified.
const simplifySoftTissue = (document: Document) =>
  document.transform(
    weld(),
    simplify({ error: SIMPLIFY_ERROR, ratio: 0, simplifier: MeshoptSimplifier }),
  );

export const buildBodyPartsLayer = async (parts: Record<string, number[]>) => {
  const document = createDocument();

  for (const [id, fmaIds] of Object.entries(parts)) {
    const buffers = await Promise.all(fmaIds.map(loadSourceStl));
    const positions = buffers.map((buffer) => toSceneSpace(parseBinaryStl(buffer)));
    addMesh(document, id, cutBelow(mergePositions(positions), NECK_CUT_HEIGHT));
  }

  await simplifySoftTissue(document);
  return document;
};

export const buildZAnatomyLayer = async (parts: Record<string, string[]>, file: ZAnatomyFile) => {
  const document = createDocument();
  const readMesh = await loadZAnatomyMeshes(file);

  for (const [id, names] of Object.entries(parts)) {
    addMesh(document, id, cutBelow(mergePositions(names.map(readMesh)), NECK_CUT_HEIGHT));
  }

  await simplifySoftTissue(document);
  return document;
};
