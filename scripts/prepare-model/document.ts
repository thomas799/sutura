import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

import type { Point } from './geometry.ts';

import { MODELS_DIR } from './config/sources.ts';

export const createDocument = () => {
  const document = new Document();
  document.createBuffer();
  document.createScene();
  return document;
};

export const addMesh = (document: Document, name: string, positions: Float32Array<ArrayBuffer>) => {
  const buffer = document.getRoot().listBuffers()[0];
  const position = document.createAccessor().setType('VEC3').setArray(positions).setBuffer(buffer);
  const primitive = document.createPrimitive().setAttribute('POSITION', position);
  const mesh = document.createMesh(name).addPrimitive(primitive);
  document.getRoot().listScenes()[0].addChild(document.createNode(name).setMesh(mesh));
};

export const addPoint = (document: Document, name: string, point: Point) => {
  document.getRoot().listScenes()[0].addChild(document.createNode(name).setTranslation(point));
};

export const writeModel = async (document: Document, fileName: string) => {
  document.createExtension(EXTMeshoptCompression).setRequired(true);
  await document.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));

  await mkdir(MODELS_DIR, { recursive: true });
  await new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
    .write(join(MODELS_DIR, fileName), document);

  console.log(`Written ${fileName}`);
};
