import { Vector3 } from 'three';

import { useDissectionStore } from '@/shared';

import type { MeshSource } from '../types';

import { EXPLODE_SCALE } from '../config';

const getExplodedPosition = (base: Vector3, source: MeshSource, explode: number) =>
  base.clone().addScaledVector(source.center, explode * EXPLODE_SCALE);

export const useExplodedPosition = (base: Vector3, source: MeshSource) =>
  getExplodedPosition(
    base,
    source,
    useDissectionStore((state) => state.explode),
  );
