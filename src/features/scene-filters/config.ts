import type { ScenePreset, Topic, UiTextKey } from '@/shared';

export type SceneFilter = {
  labelKey: UiTextKey;
  preset: ScenePreset;
  // The list on the left follows the filter; without a topic it stays as it is.
  topic?: Topic;
};

export const SCENE_FILTERS: SceneFilter[] = [
  { labelKey: 'filterBones', preset: { isSeeThrough: false, layers: ['bones'] }, topic: 'skull' },
  {
    labelKey: 'filterNerves',
    preset: { isSeeThrough: false, layers: ['nerves'] },
    topic: 'nerves',
  },
  {
    labelKey: 'filterMuscles',
    preset: { isSeeThrough: false, layers: ['muscles'] },
    topic: 'muscles',
  },
  {
    labelKey: 'filterVessels',
    preset: { isSeeThrough: false, layers: ['vessels'] },
    topic: 'vessels',
  },
  {
    labelKey: 'filterNervesVessels',
    preset: { isSeeThrough: false, layers: ['nerves', 'vessels'] },
    topic: 'nerves',
  },
  {
    labelKey: 'filterEverything',
    preset: {
      isSeeThrough: true,
      layers: ['bones', 'foramina', 'landmarks', 'muscles', 'nerves', 'sutures', 'vessels'],
    },
  },
];
