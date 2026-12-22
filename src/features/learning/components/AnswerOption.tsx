import type { Question, QuestionOption } from '../types';

import { useLearningStore } from '../hooks/useLearningStore';

type AnswerOptionProps = { option: QuestionOption; question: Question };

const getStateClass = (isAnswered: boolean, isRight: boolean, isGiven: boolean) => {
  if (!isAnswered) return 'bg-slate-800 hover:bg-slate-700';
  if (isRight) return 'bg-emerald-600/60';
  return isGiven ? 'bg-rose-600/60' : 'bg-slate-800 opacity-50';
};

export const AnswerOption = ({ option, question }: AnswerOptionProps) => {
  const answered = useLearningStore((state) => state.answered);
  const answer = useLearningStore((state) => state.answer);
  const isRight = question.acceptedIds.includes(option.id);

  const handleClick = () => answer(option.id);

  return (
    <button
      className={`rounded-md px-3 py-2.5 text-left text-sm text-white ${getStateClass(answered !== null, isRight, answered?.givenId === option.id)}`}
      disabled={answered !== null}
      onClick={handleClick}
      type="button"
    >
      {option.label}
    </button>
  );
};
