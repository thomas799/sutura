import { type Layer, useAtlasStore } from '@/shared';

import type { SceneFilter } from '../config';

// Bone names may accompany any filter, so they do not count.
const isComparable = (layer: string) => layer !== 'labels';

export const useIsFilterActive = ({ preset }: SceneFilter) =>
  useAtlasStore(({ layers }) =>
    Object.entries(layers)
      .filter(([layer]) => isComparable(layer))
      .every(([layer, isOn]) => preset.layers.includes(layer as Layer) === isOn),
  );
