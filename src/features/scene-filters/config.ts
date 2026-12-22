import type { Layer, UiTextKey } from '@/shared';

export const FILTER_OPTIONS: { labelKey: UiTextKey; layer: Layer }[] = [
  { labelKey: 'bones', layer: 'bones' },
  { labelKey: 'nerves', layer: 'nerves' },
  { labelKey: 'muscles', layer: 'muscles' },
  { labelKey: 'vessels', layer: 'vessels' },
];
