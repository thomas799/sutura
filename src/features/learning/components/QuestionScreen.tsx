import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { AnswerFeedback } from './AnswerFeedback';
import { AnswerOption } from './AnswerOption';
import { CardAnswer } from './CardAnswer';
import { QuestionPrompt } from './QuestionPrompt';

const SKIPPED_ID = '';

export const QuestionScreen = () => {
  const text = useLearningText();
  const mode = useLearningStore((state) => state.settings.mode);
  const index = useLearningStore((state) => state.index);
  const questions = useLearningStore((state) => state.questions);
  const isAnswered = useLearningStore((state) => state.answered !== null);
  const answer = useLearningStore((state) => state.answer);
  const close = useLearningStore((state) => state.close);
  const question = questions[index];

  const handleSkip = () => answer(SKIPPED_ID);

  return (
    <>
      <p className="text-xs text-slate-400">
        {text.question} {index + 1} / {questions.length}
      </p>
      <QuestionPrompt question={question} />
      {mode === 'cards' && <CardAnswer key={question.contentId} question={question} />}
      {question.options.length > 0 && (
        <div className="flex flex-col gap-1.5">
          {question.options.map((option) => (
            <AnswerOption key={option.id} option={option} question={question} />
          ))}
        </div>
      )}
      {mode !== 'cards' && isAnswered && <AnswerFeedback question={question} />}
      {mode !== 'cards' && !isAnswered && (
        <button
          className="self-start text-sm text-slate-400 underline-offset-2 hover:text-white hover:underline"
          onClick={handleSkip}
          type="button"
        >
          {text.skip}
        </button>
      )}
      <button
        className="mt-auto self-start text-xs text-slate-500 hover:text-white"
        onClick={close}
        type="button"
      >
        {text.finish}
      </button>
    </>
  );
};
