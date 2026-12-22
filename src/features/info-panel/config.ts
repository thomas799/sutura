import type { Nerve } from '@/features/atlas-content';
import type { SecondLanguage, UiTextKey } from '@/shared';

export const FIBER_TEXT_KEYS: Record<Nerve['fibers'], UiTextKey> = {
  mixed: 'fibersMixed',
  motor: 'fibersMotor',
  sensory: 'fibersSensory',
};

type SourceNames = { en: string; secondLanguage: SecondLanguage; translated: string };

// Search-based links land on the article when the title matches exactly and never break.
export const SOURCE_LINKS: {
  build: (names: SourceNames) => string;
  label: (names: SourceNames) => string;
}[] = [
  {
    build: ({ secondLanguage, translated }) =>
      `https://${secondLanguage}.wikipedia.org/w/index.php?go=Go&search=${encodeURIComponent(translated)}`,
    label: ({ secondLanguage }) => `Wikipedia (${secondLanguage === 'uk' ? 'UA' : 'RU'})`,
  },
  {
    build: ({ en }) =>
      `https://en.wikipedia.org/w/index.php?go=Go&search=${encodeURIComponent(en)}`,
    label: () => 'Wikipedia (EN)',
  },
  {
    build: ({ en }) => `https://radiopaedia.org/search?q=${encodeURIComponent(en)}`,
    label: () => 'Radiopaedia',
  },
  {
    build: ({ en }) => `https://teachmeanatomy.info/?s=${encodeURIComponent(en)}`,
    label: () => 'TeachMeAnatomy',
  },
];
