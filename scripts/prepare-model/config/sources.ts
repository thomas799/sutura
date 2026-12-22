import type { Point } from '../geometry.ts';

export const CACHE_DIR = '.cache';
export const MODELS_DIR = 'public/models';

const BODY_PARTS_COMMIT = '2c83c698788cff57f6317bddcf712e7acfbea7d8';
export const BODY_PARTS_URL = `https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/${BODY_PARTS_COMMIT}/assets/BodyParts3D_data/stl`;

const Z_ANATOMY_COMMIT = 'b6da5cd4a98309b62ee9ffc7720c77a8e18cee40';
export const Z_ANATOMY_URL = `https://raw.githubusercontent.com/LluisV/Z-Anatomy-Sample/${Z_ANATOMY_COMMIT}/Assets/Models/1.0%20Models`;

export type ZAnatomyFile = 'CardioVascular41' | 'NervousSystem100' | 'SkeletalSystem100';

// Z-Anatomy is built on the same skull. This maps its centimetres onto the scene; the factors were
// fitted on the bones both models share unchanged and leave an error below 0.1 mm there.
export const Z_ANATOMY_TO_SCENE = {
  offset: [0.0003, -15.5015, 0.0147],
  scale: [0.09683, 0.09683, 0.09683],
} as const;

export const SIMPLIFY_RATIO = 0.5;
export const SIMPLIFY_ERROR = 0.0005;

// The middle of the BodyParts3D skull in its own millimetres; the scene origin sits here.
export const SKULL_CENTER: Point = [-0.63775, -96.40049, 1536.935];

// Everything below this height belongs to the neck and is cut off, in scene units.
export const NECK_CUT_HEIGHT = -1.15;
