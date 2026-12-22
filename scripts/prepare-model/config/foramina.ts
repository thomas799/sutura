import type { Point } from '../geometry.ts';

// Placed by hand on the finished skull, in scene units. Keys must match `id` values in
// src/features/atlas-content/config/foramina.json. A paired opening lists its left side only,
// the right one is mirrored; an opening on the midline has x = 0.
export const FORAMEN_POINTS: Record<string, Point> = {
  canalis_caroticus: [0.293, -0.245, -0.038],
  canalis_nervi_hypoglossi: [0.135, -0.385, -0.15],
  canalis_opticus: [0.105, 0.028, 0.3],
  canalis_pterygoideus: [0.142, -0.14, 0.305],
  fissura_orbitalis_inferior: [0.31, -0.233, 0.48],
  fissura_orbitalis_superior: [0.172, -0.02, 0.33],
  foramen_incisivum: [0, -0.5, 0.8],
  foramen_infraorbitale: [0.265, -0.33, 0.715],
  foramen_jugulare: [0.305, -0.25, -0.108],
  foramen_lacerum: [0.125, -0.19, 0.09],
  foramen_magnum: [0, -0.39, -0.26],
  foramen_mandibulae: [0.356, -0.571, 0.242],
  foramen_mentale: [0.205, -0.885, 0.685],
  foramen_ovale: [0.229, -0.205, 0.14],
  foramen_palatinum_majus: [0.142, -0.472, 0.46],
  foramen_rotundum: [0.16, -0.09, 0.3],
  foramen_sphenopalatinum: [0.1, -0.272, 0.364],
  foramen_spinosum: [0.281, -0.25, 0.1],
  foramen_stylomastoideum: [0.451, -0.325, -0.09],
  foramen_supraorbitale: [0.262, 0.112, 0.72],
  lamina_cribrosa: [0.022, -0.05, 0.55],
  meatus_acusticus_externus: [0.47, -0.22, -0.014],
  meatus_acusticus_internus: [0.27, -0.19, -0.084],
};
