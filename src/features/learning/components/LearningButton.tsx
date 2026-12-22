import { useIsLearning } from '../hooks/useIsLearning';
import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';

export const LearningButton = () => {
  const text = useLearningText();
  const isLearning = useIsLearning();
  const open = useLearningStore((state) => state.open);
  const close = useLearningStore((state) => state.close);

  return (
    <button
      aria-pressed={isLearning}
      className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
      onClick={isLearning ? close : open}
      type="button"
    >
      {isLearning ? text.exit : text.learn}
    </button>
  );
};
