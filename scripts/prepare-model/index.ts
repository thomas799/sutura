import type { Document } from '@gltf-transform/core';

import { simplify, weld } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

import { BODY_PARTS_BONES, Z_ANATOMY_BONES } from './config/bones.ts';
import { FORAMEN_POINTS } from './config/foramina.ts';
import { LANDMARK_BONES, LANDMARK_CONTACT_DISTANCE } from './config/landmarks.ts';
import { MUSCLE_PARTS } from './config/muscles.ts';
import { NERVE_PARTS } from './config/nerves.ts';
import { SIMPLIFY_ERROR, SIMPLIFY_RATIO } from './config/sources.ts';
import {
  SUTURE_BONE_PAIRS,
  SUTURE_CONTACT_DISTANCE,
  SUTURE_SURFACE_OFFSET,
} from './config/sutures.ts';
import { VESSEL_PARTS } from './config/vessels.ts';
import { addMesh, addPoint, createDocument, writeModel } from './document.ts';
import { loadSourceStl } from './download.ts';
import { mergePositions, toSceneSpace } from './geometry.ts';
import { findJunctionPoint } from './landmarks.ts';
import { buildBodyPartsLayer, buildZAnatomyLayer } from './layers.ts';
import { parseBinaryStl } from './stl.ts';
import { extractSutureBand, readGeometry } from './sutures.ts';
import { loadZAnatomyMeshes } from './zAnatomy.ts';

const MM_TO_SCENE = 1 / 100;

const buildBones = async (document: Document) => {
  for (const [meshId, fmaId] of Object.entries(BODY_PARTS_BONES)) {
    addMesh(document, meshId, toSceneSpace(parseBinaryStl(await loadSourceStl(fmaId))));
  }

  await document.transform(
    weld(),
    simplify({ error: SIMPLIFY_ERROR, ratio: SIMPLIFY_RATIO, simplifier: MeshoptSimplifier }),
  );

  // Added after simplification: these meshes are already light.
  const readMesh = await loadZAnatomyMeshes('SkeletalSystem100');
  for (const [meshId, name] of Object.entries(Z_ANATOMY_BONES)) {
    addMesh(document, meshId, readMesh(name));
  }

  await document.transform(weld());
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
    const merged = mergePositions(bands);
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
    addPoint(document, pointId, point);
  }
};

const buildForamina = (document: Document) => {
  for (const [id, [x, y, z]] of Object.entries(FORAMEN_POINTS)) {
    addPoint(document, `${id}_left`, [x, y, z]);
    if (x !== 0) addPoint(document, `${id}_right`, [-x, y, z]);
  }
};

const main = async () => {
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const skull = createDocument();
  await buildBones(skull);
  await buildSutures(skull);
  buildLandmarks(skull);
  buildForamina(skull);

  await writeModel(skull, 'skull.glb');
  await writeModel(await buildBodyPartsLayer(MUSCLE_PARTS), 'muscles.glb');
  await writeModel(await buildZAnatomyLayer(NERVE_PARTS, 'NervousSystem100'), 'nerves.glb');
  await writeModel(await buildZAnatomyLayer(VESSEL_PARTS, 'CardioVascular41'), 'vessels.glb');
};

await main();
