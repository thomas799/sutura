import { type Topic, useAtlasStore, useDetailLevelStore } from '@/shared';

import type { Localized } from '../types';

import { LEARNED_LEVEL } from '../config/rounds';
import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { useProgressStore } from '../hooks/useProgressStore';
import { getTopicContentIds } from '../utils/pool';
import { ChoiceButton } from './ChoiceButton';

type TopicOptionProps = { title: Localized; topic: Topic };

export const TopicOption = ({ title, topic }: TopicOptionProps) => {
  const text = useLearningText();
  const language = useAtlasStore((state) => state.secondLanguage);
  const isActive = useLearningStore((state) => state.settings.topic === topic);
  const setSettings = useLearningStore((state) => state.setSettings);
  const levels = useProgressStore((state) => state.levels);
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);
  const contentIds = getTopicContentIds(topic, detailLevel);
  const learnedCount = contentIds.filter((id) => (levels[id] ?? 0) >= LEARNED_LEVEL).length;

  const handleClick = () => setSettings({ topic });

  return (
    <ChoiceButton
      hint={`${text.learned}: ${learnedCount} / ${contentIds.length}`}
      isActive={isActive}
      onClick={handleClick}
      title={title[language]}
    />
  );
};
