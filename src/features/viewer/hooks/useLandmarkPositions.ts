import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import { Vector3 } from 'three';

import { LANDMARK_ENTITIES } from '@/features/atlas-content';

import { SKULL_MODEL_URL } from '../config';

// Landmarks ship as empty GLB nodes named by their entity id.
export const useLandmarkPositions = () => {
  const { scene } = useGLTF(SKULL_MODEL_URL);

  return useMemo(() => {
    const positions = new Map<string, Vector3>();
    for (const entity of LANDMARK_ENTITIES) {
      const node = scene.getObjectByName(entity.id);
      if (node) positions.set(entity.id, node.getWorldPosition(new Vector3()));
    }
    return positions;
  }, [scene]);
};
