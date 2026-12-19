import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import { Box3, type Mesh, Vector3 } from 'three';

import type { MeshSource } from '../types';

import { MODEL_URL } from '../config';

const FALLBACK_NORMAL = new Vector3(0, 0, 1);

// Labels sit on the outermost point of a bone, seen from the skull centre (the scene origin).
const getLabelAnchor = (mesh: Mesh) => {
  const normal = new Box3().setFromObject(mesh).getCenter(new Vector3());
  if (normal.lengthSq() < 1e-4) normal.copy(FALLBACK_NORMAL);
  normal.normalize();

  const position = mesh.geometry.getAttribute('position');
  const vertex = new Vector3();
  const anchor = new Vector3();
  let best = -Infinity;

  for (let i = 0; i < position.count; i++) {
    vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
    const score = vertex.dot(normal);
    if (score > best) {
      best = score;
      anchor.copy(vertex);
    }
  }

  return { anchor, normal };
};

// The model ships without normals to stay small; smooth normals are rebuilt on load.
export const useSkullModel = () => {
  const { scene } = useGLTF(MODEL_URL);

  return useMemo(() => {
    const sources = new Map<string, MeshSource>();

    scene.traverse((object) => {
      if (!(object as Mesh).isMesh) return;
      const mesh = object as Mesh;
      mesh.geometry.computeVertexNormals();
      mesh.updateWorldMatrix(true, false);
      const { anchor, normal } = getLabelAnchor(mesh);
      sources.set(mesh.name, {
        geometry: mesh.geometry,
        labelAnchor: anchor,
        labelNormal: normal,
        node: mesh,
      });
    });

    return sources;
  }, [scene]);
};

useGLTF.preload(MODEL_URL);
