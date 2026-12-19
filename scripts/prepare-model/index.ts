import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { meshopt, simplify, weld } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

import {
  BONE_MESHES,
  LANDMARK_BONES,
  LANDMARK_CONTACT_DISTANCE,
  OUTPUT_FILE,
  SIMPLIFY_ERROR,
  SIMPLIFY_RATIO,
  SUTURE_BONE_PAIRS,
  SUTURE_CONTACT_DISTANCE,
  SUTURE_SURFACE_OFFSET,
} from './config.ts';
import { loadSourceStl } from './download.ts';
import { getBoundsCenter, toSceneSpace } from './geometry.ts';
import { findJunctionPoint } from './landmarks.ts';
import { parseBinaryStl } from './stl.ts';
import { extractSutureBand, readGeometry } from './sutures.ts';

const MM_TO_SCENE = 1 / 100;

const addMesh = (document: Document, name: string, positions: Float32Array<ArrayBuffer>) => {
  const buffer = document.getRoot().listBuffers()[0];
  const position = document.createAccessor().setType('VEC3').setArray(positions).setBuffer(buffer);
  const primitive = document.createPrimitive().setAttribute('POSITION', position);
  const mesh = document.createMesh(name).addPrimitive(primitive);
  const node = document.createNode(name).setMesh(mesh);
  document.getRoot().listScenes()[0].addChild(node);
};

const buildBones = async (document: Document) => {
  const sources = await Promise.all(
    Object.entries(BONE_MESHES).map(async ([meshId, fmaId]) => ({
      meshId,
      positions: parseBinaryStl(await loadSourceStl(fmaId)),
    })),
  );
  const center = getBoundsCenter(sources.map((source) => source.positions));

  for (const { meshId, positions } of sources) {
    addMesh(document, meshId, toSceneSpace(positions, center));
  }

  await document.transform(
    weld(),
    simplify({ error: SIMPLIFY_ERROR, ratio: SIMPLIFY_RATIO, simplifier: MeshoptSimplifier }),
  );
};

const buildSutures = async (document: Document) => {
  const primitiveByName = new Map(
    document
      .getRoot()
      .listMeshes()
      .map((mesh) => [mesh.getName(), mesh.listPrimitives()[0]]),
  );
  const geometryOf = (meshId: string) => readGeometry(primitiveByName.get(meshId)!);

  for (const [sutureId, pairs] of Object.entries(SUTURE_BONE_PAIRS)) {
    const bands = pairs.flatMap(([a, b]) => [
      extractSutureBand(
        geometryOf(a),
        geometryOf(b),
        SUTURE_CONTACT_DISTANCE * MM_TO_SCENE,
        SUTURE_SURFACE_OFFSET * MM_TO_SCENE,
      ),
      extractSutureBand(
        geometryOf(b),
        geometryOf(a),
        SUTURE_CONTACT_DISTANCE * MM_TO_SCENE,
        SUTURE_SURFACE_OFFSET * MM_TO_SCENE,
      ),
    ]);
    const merged = new Float32Array(bands.reduce((sum, band) => sum + band.length, 0));
    bands.reduce((offset, band) => (merged.set(band, offset), offset + band.length), 0);
    addMesh(document, sutureId, merged);
    console.log(`${sutureId}: ${merged.length / 9} triangles`);
  }

  await document.transform(weld());
};

const buildLandmarks = (document: Document) => {
  const positionsByName = new Map(
    document
      .getRoot()
      .listMeshes()
      .map((mesh) => [
        mesh.getName(),
        mesh.listPrimitives()[0].getAttribute('POSITION')!.getArray() as Float32Array,
      ]),
  );

  for (const [pointId, boneIds] of Object.entries(LANDMARK_BONES)) {
    const point = findJunctionPoint(
      boneIds.map((boneId) => positionsByName.get(boneId)!),
      LANDMARK_CONTACT_DISTANCE * MM_TO_SCENE,
    );
    if (!point) throw new Error(`No junction found for ${pointId}`);
    document.getRoot().listScenes()[0].addChild(document.createNode(pointId).setTranslation(point));
  }
};

const main = async () => {
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const document = new Document();
  document.createBuffer();
  document.createScene('skull');

  await buildBones(document);
  await buildSutures(document);
  buildLandmarks(document);

  document.createExtension(EXTMeshoptCompression).setRequired(true);
  await document.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));

  await mkdir(dirname(OUTPUT_FILE), { recursive: true });
  await new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
    .write(OUTPUT_FILE, document);

  console.log(`Written ${OUTPUT_FILE}`);
};

await main();
