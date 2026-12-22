import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import { Box3, type Mesh, Vector3 } from 'three';

import type { MeshSource } from '../types';

import { SKULL_MODEL_URL } from '../config';

const FALLBACK_NORMAL = new Vector3(0, 0, 1);

// Labels sit on the outermost point of a bone, seen from the skull centre (the scene origin).
const getLabelAnchor = (mesh: Mesh, center: Vector3) => {
  const normal = center.lengthSq() < 1e-4 ? FALLBACK_NORMAL.clone() : center.clone().normalize();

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

// Models ship without normals to stay small; smooth normals are rebuilt on load.
export const useModelSources = (url: string) => {
  const { scene } = useGLTF(url);

  return useMemo(() => {
    const sources = new Map<string, MeshSource>();

    scene.traverse((object) => {
      if (!(object as Mesh).isMesh) return;
      const mesh = object as Mesh;
      mesh.geometry.computeVertexNormals();
      mesh.updateWorldMatrix(true, false);
      const center = new Box3().setFromObject(mesh).getCenter(new Vector3());
      const { anchor, normal } = getLabelAnchor(mesh, center);
      sources.set(mesh.name, {
        center,
        geometry: mesh.geometry,
        labelAnchor: anchor,
        labelNormal: normal,
        node: mesh,
      });
    });

    return sources;
  }, [scene]);
};

useGLTF.preload(SKULL_MODEL_URL);
