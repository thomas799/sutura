import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import { type Object3D, Vector3 } from 'three';

import { SKULL_MODEL_URL } from '../config';

const isDefined = (node: Object3D | undefined): node is Object3D => Boolean(node);

// A paired opening has a node on each side, one on the midline only a left node.
export const useForamenPoints = (foramenId: string) => {
  const { scene } = useGLTF(SKULL_MODEL_URL);

  return useMemo(
    () =>
      [`${foramenId}_left`, `${foramenId}_right`]
        .map((name) => scene.getObjectByName(name))
        .filter(isDefined)
        .map((node) => ({ name: node.name, position: node.getWorldPosition(new Vector3()) })),
    [foramenId, scene],
  );
};
