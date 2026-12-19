// Binary STL: 80-byte header, uint32 triangle count, then 50 bytes per triangle.
export const parseBinaryStl = (buffer: Buffer): Float32Array<ArrayBuffer> => {
  const triangleCount = buffer.readUInt32LE(80);
  const positions = new Float32Array(triangleCount * 9);

  for (let triangle = 0; triangle < triangleCount; triangle++) {
    const offset = 84 + triangle * 50 + 12;
    for (let k = 0; k < 9; k++) {
      positions[triangle * 9 + k] = buffer.readFloatLE(offset + k * 4);
    }
  }

  return positions;
};
