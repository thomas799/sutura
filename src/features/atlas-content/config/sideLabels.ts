import type { SecondLanguage } from '@/shared';

import type { Side } from '../types';

// Every paired skull bone name is feminine in Russian and Ukrainian ("кость", "челюсть", "раковина").
export const SIDE_LABELS: Record<'en' | SecondLanguage, Record<Side, string>> = {
  en: { left: 'left', right: 'right' },
  ru: { left: 'левая', right: 'правая' },
  uk: { left: 'ліва', right: 'права' },
};

// Landmark names differ in gender, so their side reads as an adverb.
export const SIDE_ADVERBS: Record<'en' | SecondLanguage, Record<Side, string>> = {
  en: { left: 'left', right: 'right' },
  ru: { left: 'слева', right: 'справа' },
  uk: { left: 'зліва', right: 'справа' },
};
