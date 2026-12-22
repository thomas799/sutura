import { useState } from 'react';

import type { Question } from '../types';

import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { ActionButton } from './ActionButton';
import { EntitySummary } from './EntitySummary';

type CardAnswerProps = { question: Question };

const UNKNOWN_ID = '';

export const CardAnswer = ({ question }: CardAnswerProps) => {
  const text = useLearningText();
  const [isRevealed, setIsRevealed] = useState(false);
  const answer = useLearningStore((state) => state.answer);
  const next = useLearningStore((state) => state.next);

  const handleReveal = () => setIsRevealed(true);
  const handleKnown = () => {
    answer(question.contentId);
    next();
  };
  const handleUnknown = () => {
    answer(UNKNOWN_ID);
    next();
  };

  if (!isRevealed) return <ActionButton isPrimary label={text.showAnswer} onClick={handleReveal} />;

  return (
    <div className="flex flex-col gap-2">
      <EntitySummary entityId={question.entityId} />
      <ActionButton isPrimary label={text.isKnown} onClick={handleKnown} />
      <ActionButton label={text.isUnknown} onClick={handleUnknown} />
    </div>
  );
};
