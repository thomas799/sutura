import type { DETAIL_LEVELS } from './config/detailLevels';

export type ColorMode = 'natural' | 'study';

export type DetailLevel = (typeof DETAIL_LEVELS)[number];

export type Layer =
  'bones' | 'foramina' | 'labels' | 'landmarks' | 'muscles' | 'nerves' | 'sutures' | 'vessels';

// What the scene shows: the layers that are on and whether the bones let the inside be seen.
export type ScenePreset = { isSeeThrough: boolean; layers: Layer[] };

export type SecondLanguage = 'ru' | 'uk';

export type SectionMode = 'axial' | 'coronal' | 'none' | 'sagittal';

export type Topic = 'muscles' | 'nerves' | 'skull' | 'vessels';
