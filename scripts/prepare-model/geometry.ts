// Source data is millimetres, X = patient left, Y = posterior, Z = up.
// The app works in Y-up decimetres with the face looking at +Z.
export const toSceneSpace = (positions: Float32Array, center: [number, number, number]) => {
  const result = new Float32Array(positions.length);

  for (let i = 0; i < positions.length; i += 3) {
    result[i] = (positions[i] - center[0]) / 100;
    result[i + 1] = (positions[i + 2] - center[2]) / 100;
    result[i + 2] = -(positions[i + 1] - center[1]) / 100;
  }

  return result;
};

export const getBoundsCenter = (positionSets: Float32Array[]): [number, number, number] => {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];

  for (const positions of positionSets) {
    for (let i = 0; i < positions.length; i += 3) {
      for (let axis = 0; axis < 3; axis++) {
        min[axis] = Math.min(min[axis], positions[i + axis]);
        max[axis] = Math.max(max[axis], positions[i + axis]);
      }
    }
  }

  return [0, 1, 2].map((axis) => (min[axis] + max[axis]) / 2) as [number, number, number];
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
