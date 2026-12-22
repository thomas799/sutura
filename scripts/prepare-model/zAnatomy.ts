import { type Mesh, type Object3D, Vector3 } from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

import { Z_ANATOMY_TO_SCENE, type ZAnatomyFile } from './config/sources.ts';
import { loadSourceFbx } from './download.ts';
import { flipWinding } from './geometry.ts';

// FBXLoader only needs `window` to look up browser helpers that these files do not use.
const parseFbx = (buffer: Buffer) => {
  Object.assign(globalThis, { window: globalThis });
  return new FBXLoader().parse(new Uint8Array(buffer).buffer, '');
};

const readPositions = (mesh: Mesh) => {
  const source = mesh.geometry.getAttribute('position');
  const positions = new Float32Array(source.count * 3);
  const { offset, scale } = Z_ANATOMY_TO_SCENE;
  const vertex = new Vector3();

  for (let i = 0; i < source.count; i++) {
    vertex.fromBufferAttribute(source, i).applyMatrix4(mesh.matrixWorld);
    vertex.toArray().forEach((value, axis) => {
      positions[i * 3 + axis] = value * scale[axis] + offset[axis];
    });
  }

  // Mirrored halves carry a negative scale, which turns their triangles inside out.
  return mesh.matrixWorld.determinant() < 0 ? flipWinding(positions) : positions;
};

const isMesh = (object: Object3D): object is Mesh => (object as Mesh).isMesh;

export const loadZAnatomyMeshes = async (file: ZAnatomyFile) => {
  const root = parseFbx(await loadSourceFbx(file));
  root.updateMatrixWorld(true);
  const meshes = new Map<string, Mesh>();
  root.traverse((object) => {
    if (isMesh(object)) meshes.set(object.name, object);
  });

  return (name: string) => {
    const mesh = meshes.get(name);
    if (!mesh) throw new Error(`${file} has no object ${name}`);
    return readPositions(mesh);
  };
};
