import { FORAMEN_ENTITIES } from '@/features/atlas-content';

import type { Question } from '../types';

import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { getPickedName } from '../utils/pickedName';
import { ActionButton } from './ActionButton';
import { EntitySummary } from './EntitySummary';

type AnswerFeedbackProps = { question: Question };

const isForamenId = (id: string) => FORAMEN_ENTITIES.some((entity) => entity.id === id);

export const AnswerFeedback = ({ question }: AnswerFeedbackProps) => {
  const text = useLearningText();
  const answered = useLearningStore((state) => state.answered);
  const mode = useLearningStore((state) => state.settings.mode);
  const next = useLearningStore((state) => state.next);

  if (!answered) return null;

  const pickedName = mode === 'find' && !answered.isCorrect && getPickedName(answered.givenId);
  const [rightId] = question.acceptedIds;

  return (
    <div className="flex flex-col gap-3">
      <p
        aria-live="polite"
        className={`text-sm font-semibold ${answered.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}
      >
        {answered.isCorrect ? text.correct : text.wrong}
      </p>
      {pickedName && (
        <p className="text-xs text-slate-400">
          {text.youClicked}: {pickedName}
        </p>
      )}
      <EntitySummary
        entityId={mode === 'relation' && isForamenId(rightId) ? rightId : question.entityId}
      />
      <ActionButton isPrimary label={text.next} onClick={next} />
    </div>
  );
};
