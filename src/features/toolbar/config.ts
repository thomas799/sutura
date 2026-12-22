import type { CameraView } from '@/features/viewer';
import type { Layer, UiTextKey } from '@/shared';

export const VIEW_BUTTONS: { labelKey: UiTextKey; view: CameraView }[] = [
  { labelKey: 'viewFront', view: 'front' },
  { labelKey: 'viewLeft', view: 'left' },
  { labelKey: 'viewRight', view: 'right' },
  { labelKey: 'viewTop', view: 'top' },
  { labelKey: 'viewBottom', view: 'bottom' },
  { labelKey: 'viewBack', view: 'back' },
];

export const LAYER_OPTIONS: { labelKey: UiTextKey; layer: Layer }[] = [
  { labelKey: 'bones', layer: 'bones' },
  { labelKey: 'sutures', layer: 'sutures' },
  { labelKey: 'landmarks', layer: 'landmarks' },
  { labelKey: 'foramina', layer: 'foramina' },
  { labelKey: 'nerves', layer: 'nerves' },
  { labelKey: 'muscles', layer: 'muscles' },
  { labelKey: 'vessels', layer: 'vessels' },
  { labelKey: 'labels', layer: 'labels' },
];

export const BUTTON_CLASS =
  'rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10';
export const ACTIVE_BUTTON_CLASS = 'bg-blue-600/40 text-white hover:bg-blue-600/50';
