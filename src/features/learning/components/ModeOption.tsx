import { useAtlasStore } from '@/shared';

import type { Localized, QuestionMode } from '../types';

import { useLearningStore } from '../hooks/useLearningStore';
import { ChoiceButton } from './ChoiceButton';

type ModeOptionProps = { hint: Localized; mode: QuestionMode; title: Localized };

export const ModeOption = ({ hint, mode, title }: ModeOptionProps) => {
  const language = useAtlasStore((state) => state.secondLanguage);
  const isActive = useLearningStore((state) => state.settings.mode === mode);
  const setSettings = useLearningStore((state) => state.setSettings);

  const handleClick = () => setSettings({ mode });

  return (
    <ChoiceButton
      hint={hint[language]}
      isActive={isActive}
      onClick={handleClick}
      title={title[language]}
    />
  );
};
