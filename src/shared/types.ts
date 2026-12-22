import type { DETAIL_LEVELS } from './config/detailLevels';

export type ColorMode = 'natural' | 'study';

export type DetailLevel = (typeof DETAIL_LEVELS)[number];

export type Layer =
  'bones' | 'foramina' | 'labels' | 'landmarks' | 'muscles' | 'nerves' | 'sutures' | 'vessels';

export type SecondLanguage = 'ru' | 'uk';

export type SectionMode = 'axial' | 'coronal' | 'none' | 'sagittal';

export type Topic = 'muscles' | 'nerves' | 'skull' | 'vessels';
