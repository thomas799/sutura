import type { Bone, Muscle, Vessel } from '@/features/atlas-content';
import type { Layer } from '@/shared';

const MODELS_URL = `${import.meta.env.BASE_URL}models`;

export const SKULL_MODEL_URL = `${MODELS_URL}/skull.glb`;
export const MUSCLES_MODEL_URL = `${MODELS_URL}/muscles.glb`;
export const NERVES_MODEL_URL = `${MODELS_URL}/nerves.glb`;
export const VESSELS_MODEL_URL = `${MODELS_URL}/vessels.glb`;

export const BONE_COLOR = '#e9dfc9';
export const HOVER_EMISSIVE = '#2a2a2a';
export const SELECTED_EMISSIVE = '#1e3a8a';
export const GHOST_OPACITY = 0.12;
export const SEE_THROUGH_OPACITY = 0.28;

export const MUSCLE_COLORS: Record<Muscle['group'], string> = {
  facial: '#c8675c',
  masticatory: '#a8433f',
};
export const VESSEL_COLORS: Record<Vessel['group'], string> = {
  artery: '#ef4444',
  sinus: '#6366f1',
  vein: '#3b82f6',
};

// How strongly a selected structure shows through whatever covers it.
export const COVERED_SELECTION_OPACITY = 0.45;
export const SELECTED_SOFT_COLOR = '#ffd60a';
export const FADED_OPACITY = 0.12;

// Distinct hues for the study colour mode, keyed by anatomical bone id.
export const STUDY_COLORS: Record<Bone['id'], string> = {
  concha_nasalis_inferior: '#a3e635',
  mandibula: '#60a5fa',
  maxilla: '#f472b6',
  os_ethmoidale: '#fb923c',
  os_frontale: '#facc15',
  os_lacrimale: '#2dd4bf',
  os_nasale: '#f87171',
  os_occipitale: '#a78bfa',
  os_palatinum: '#fbbf24',
  os_parietale: '#4ade80',
  os_sphenoidale: '#e879f9',
  os_temporale: '#38bdf8',
  os_zygomaticum: '#fca5a5',
  vomer: '#c084fc',
};

export const BONE_DETAIL_LAYERS: Layer[] = ['foramina', 'landmarks', 'sutures'];

const DISTANCE = 5;

export const CAMERA_VIEWS = {
  back: [0, 0, -DISTANCE],
  bottom: [0, -DISTANCE, 0.001],
  front: [0, 0, DISTANCE],
  inside: [0, DISTANCE * 0.85, DISTANCE * 0.5],
  left: [DISTANCE, 0, 0],
  right: [-DISTANCE, 0, 0],
  top: [0, DISTANCE, -0.001],
} as const satisfies Record<string, readonly [number, number, number]>;

export type CameraView = keyof typeof CAMERA_VIEWS;

// Pointer travel in pixels above which a press is a rotation drag, not a click.
export const DRAG_THRESHOLD = 4;

// Half-size of the skull along each axis, in scene units.
export const SKULL_HALF_EXTENT = { x: 0.74, y: 1.04, z: 0.99 };

// Each section keeps the part of the skull below the plane along its axis.
export const SECTION_AXES = {
  axial: { axis: 'y', view: 'inside' },
  coronal: { axis: 'z', view: 'front' },
  sagittal: { axis: 'x', view: 'left' },
} as const satisfies Record<string, { axis: keyof typeof SKULL_HALF_EXTENT; view: string }>;

// Normalised axial plane height that removes the calvaria just above the orbits.
export const CALVARIA_CUT_OFFSET = 0.3;

// How far bones travel, as a multiple of their distance from the skull centre.
export const EXPLODE_SCALE = 1;

export const LANDMARK_COLOR = '#22d3ee';
export const LANDMARK_RADIUS = 0.035;
export const FORAMEN_COLOR = '#34d399';
export const FORAMEN_RADIUS = 0.017;

// Smallest box edge the camera zooms to when focusing an entity, in scene units.
export const FOCUS_MIN_SIZE = 0.6;
export const FOCUS_MARGIN = 1.9;
