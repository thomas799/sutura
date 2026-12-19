import type { BufferGeometry, Object3D, Vector3 } from 'three';

export type MeshSource = {
  geometry: BufferGeometry;
  labelAnchor: Vector3;
  labelNormal: Vector3;
  node: Object3D;
};
