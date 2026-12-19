import type { Bone } from '@/features/atlas-content';

export const MODEL_URL = `${import.meta.env.BASE_URL}models/skull.glb`;

export const BONE_COLOR = '#e9dfc9';
export const HOVER_EMISSIVE = '#2a2a2a';
export const SELECTED_EMISSIVE = '#1e3a8a';
export const GHOST_OPACITY = 0.12;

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

const DISTANCE = 5;

export const CAMERA_VIEWS = {
  back: [0, 0, -DISTANCE],
  bottom: [0, -DISTANCE, 0.001],
  front: [0, 0, DISTANCE],
  left: [DISTANCE, 0, 0],
  right: [-DISTANCE, 0, 0],
  top: [0, DISTANCE, -0.001],
} as const satisfies Record<string, readonly [number, number, number]>;

export type CameraView = keyof typeof CAMERA_VIEWS;

// Pointer travel in pixels above which a press is a rotation drag, not a click.
export const DRAG_THRESHOLD = 4;
