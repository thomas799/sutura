import type { DetailLevel, UiTextKey } from '@/shared';

export const LEVEL_OPTIONS: { hintKey: UiTextKey; labelKey: UiTextKey; level: DetailLevel }[] = [
  { hintKey: 'hintLevelBasic', labelKey: 'levelBasic', level: 'basic' },
  { hintKey: 'hintLevelMedium', labelKey: 'levelMedium', level: 'medium' },
  { hintKey: 'hintLevelFull', labelKey: 'levelFull', level: 'full' },
];
