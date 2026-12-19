import type { Primitive } from '@gltf-transform/core';

import { computeVertexNormals } from './geometry.ts';

type Geometry = { indices: Uint32Array; normals: Float32Array; positions: Float32Array };

const CELL_SIZE = 0.03;

const cellKey = (x: number, y: number, z: number) =>
  `${Math.floor(x / CELL_SIZE)},${Math.floor(y / CELL_SIZE)},${Math.floor(z / CELL_SIZE)}`;

const buildGrid = (positions: Float32Array) => {
  const grid = new Map<string, number[]>();

  for (let i = 0; i < positions.length; i += 3) {
    const key = cellKey(positions[i], positions[i + 1], positions[i + 2]);
    const cell = grid.get(key);
    if (cell) cell.push(i);
    else grid.set(key, [i]);
  }

  return grid;
};

export const findNearVertices = (
  source: Float32Array,
  target: Float32Array,
  maxDistance: number,
) => {
  const grid = buildGrid(target);
  const near = new Uint8Array(source.length / 3);

  for (let i = 0; i < source.length; i += 3) {
    const [x, y, z] = [source[i], source[i + 1], source[i + 2]];
    const cx = Math.floor(x / CELL_SIZE);
    const cy = Math.floor(y / CELL_SIZE);
    const cz = Math.floor(z / CELL_SIZE);

    search: for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          for (const j of grid.get(`${cx + dx},${cy + dy},${cz + dz}`) ?? []) {
            if (Math.hypot(x - target[j], y - target[j + 1], z - target[j + 2]) < maxDistance) {
              near[i / 3] = 1;
              break search;
            }
          }
        }
      }
    }
  }

  return near;
};

export const readGeometry = (primitive: Primitive): Geometry => {
  const indices = Uint32Array.from(primitive.getIndices()!.getArray()!);
  const positions = primitive.getAttribute('POSITION')!.getArray() as Float32Array;

  return { indices, normals: computeVertexNormals(positions, indices), positions };
};

// A suture band is every triangle of a bone that lies within contact distance of its neighbour,
// lifted slightly along the normals so it draws on top of the bone surface.
export const extractSutureBand = (
  bone: Geometry,
  neighbour: Geometry,
  contactDistance: number,
  surfaceOffset: number,
) => {
  const near = findNearVertices(bone.positions, neighbour.positions, contactDistance);
  const positions: number[] = [];

  for (let t = 0; t < bone.indices.length; t += 3) {
    const corners = [bone.indices[t], bone.indices[t + 1], bone.indices[t + 2]];
    if (!corners.every((v) => near[v])) continue;

    for (const v of corners) {
      for (let axis = 0; axis < 3; axis++) {
        positions.push(bone.positions[v * 3 + axis] + bone.normals[v * 3 + axis] * surfaceOffset);
      }
    }
  }

  return new Float32Array(positions);
};
