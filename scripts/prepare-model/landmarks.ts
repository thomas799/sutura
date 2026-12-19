import { findNearVertices } from './sutures.ts';

type Positions = Float32Array;

// Averages the outermost junction vertices so the marker lands on the outer surface.
const OUTER_SHELL = 0.02;

export const findJunctionPoint = (bones: Positions[], contactDistance: number) => {
  const [first, ...others] = bones;
  const nearAll = others
    .map((other) => findNearVertices(first, other, contactDistance))
    .reduce((acc, near) => acc.map((value, i) => value & near[i]));

  const candidates: [number, number, number][] = [];
  for (let v = 0; v < nearAll.length; v++) {
    if (nearAll[v]) candidates.push([first[v * 3], first[v * 3 + 1], first[v * 3 + 2]]);
  }
  if (!candidates.length) return null;

  const radius = (p: [number, number, number]) => Math.hypot(...p);
  const outermost = Math.max(...candidates.map(radius));
  const shell = candidates.filter((p) => radius(p) > outermost - OUTER_SHELL);

  return [0, 1, 2].map((axis) => shell.reduce((sum, p) => sum + p[axis], 0) / shell.length) as [
    number,
    number,
    number,
  ];
};
