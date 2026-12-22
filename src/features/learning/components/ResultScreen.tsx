import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { ActionButton } from './ActionButton';
import { MistakeItem } from './MistakeItem';

export const ResultScreen = () => {
  const text = useLearningText();
  const mistakeIds = useLearningStore((state) => state.mistakeIds);
  const questions = useLearningStore((state) => state.questions);
  const start = useLearningStore((state) => state.start);
  const open = useLearningStore((state) => state.open);
  const mistakes = questions.filter((question) => mistakeIds.includes(question.contentId));

  const handleRepeat = () => start(mistakeIds);
  const handleAgain = () => start();

  return (
    <>
      <p className="text-sm text-slate-300">
        {text.result}
        <span className="block text-3xl font-semibold text-white">
          {questions.length - mistakes.length} / {questions.length}
        </span>
      </p>
      {mistakes.length > 0 ? (
        <section>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            {text.mistakes}
          </h3>
          <ul className="flex flex-col gap-1.5">
            {mistakes.map((question) => (
              <MistakeItem entityId={question.entityId} key={question.contentId} />
            ))}
          </ul>
        </section>
      ) : (
        <p className="text-sm text-emerald-400">{text.noMistakes}</p>
      )}
      {mistakes.length > 0 && (
        <ActionButton isPrimary label={text.repeatMistakes} onClick={handleRepeat} />
      )}
      <ActionButton isPrimary={!mistakes.length} label={text.again} onClick={handleAgain} />
      <ActionButton label={text.settings} onClick={open} />
    </>
  );
};
