import type { BufferGeometry, Object3D, Vector3 } from 'three';

import type { MuscleEntity, NerveEntity, VesselEntity } from '@/features/atlas-content';

export type MeshSource = {
  center: Vector3;
  geometry: BufferGeometry;
  labelAnchor: Vector3;
  labelNormal: Vector3;
  node: Object3D;
};

export type SoftTissueEntity = MuscleEntity | NerveEntity | VesselEntity;
