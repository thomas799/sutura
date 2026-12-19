import type { SectionMode, UiTextKey } from '@/shared';

export const SECTION_OPTIONS: { labelKey: UiTextKey; mode: SectionMode }[] = [
  { labelKey: 'sectionNone', mode: 'none' },
  { labelKey: 'sectionSagittal', mode: 'sagittal' },
  { labelKey: 'sectionCoronal', mode: 'coronal' },
  { labelKey: 'sectionAxial', mode: 'axial' },
];
