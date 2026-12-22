import { SKULL_CENTER } from './config/sources.ts';

export type Point = [number, number, number];

// Source data is millimetres, X = patient left, Y = posterior, Z = up.
// The app works in Y-up decimetres with the face looking at +Z.
export const toSceneSpace = (positions: Float32Array) => {
  const result = new Float32Array(positions.length);

  for (let i = 0; i < positions.length; i += 3) {
    result[i] = (positions[i] - SKULL_CENTER[0]) / 100;
    result[i + 1] = (positions[i + 2] - SKULL_CENTER[2]) / 100;
    result[i + 2] = -(positions[i + 1] - SKULL_CENTER[1]) / 100;
  }

  return result;
};

export const computeVertexNormals = (positions: Float32Array, indices: Uint32Array) => {
  const normals = new Float32Array(positions.length);

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
    const ab = [0, 1, 2].map((k) => positions[b + k] - positions[a + k]);
    const ac = [0, 1, 2].map((k) => positions[c + k] - positions[a + k]);
    const face = [
      ab[1] * ac[2] - ab[2] * ac[1],
      ab[2] * ac[0] - ab[0] * ac[2],
      ab[0] * ac[1] - ab[1] * ac[0],
    ];
    for (const vertex of [a, b, c]) {
      for (let k = 0; k < 3; k++) normals[vertex + k] += face[k];
    }
  }

  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    for (let k = 0; k < 3; k++) normals[i + k] /= length;
  }

  return normals;
};

export const mergePositions = (sets: Float32Array[]) => {
  const merged = new Float32Array(sets.reduce((sum, set) => sum + set.length, 0));
  let offset = 0;
  for (const set of sets) {
    merged.set(set, offset);
    offset += set.length;
  }
  return merged;
};

// Expects an unindexed triangle list; drops every triangle that reaches below the height.
export const cutBelow = (positions: Float32Array, height: number) => {
  const kept: number[] = [];
  for (let t = 0; t < positions.length; t += 9) {
    if (Math.min(positions[t + 1], positions[t + 4], positions[t + 7]) < height) continue;
    for (let k = 0; k < 9; k++) kept.push(positions[t + k]);
  }
  return new Float32Array(kept);
};

// Swaps the second and third corner of every triangle.
export const flipWinding = (positions: Float32Array) => {
  const flipped = new Float32Array(positions);
  for (let t = 0; t < positions.length; t += 9) {
    flipped.set(positions.subarray(t + 6, t + 9), t + 3);
    flipped.set(positions.subarray(t + 3, t + 6), t + 6);
  }
  return flipped;
};
