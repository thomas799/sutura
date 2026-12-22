import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { QuestionScreen } from './QuestionScreen';
import { ResultScreen } from './ResultScreen';
import { SetupScreen } from './SetupScreen';

export const LearningPanel = () => {
  const text = useLearningText();
  const screen = useLearningStore((state) => state.screen);

  return (
    <aside className="flex w-80 shrink-0 flex-col gap-4 overflow-y-auto border-r border-white/10 bg-slate-900 p-4">
      <h2 className="text-lg font-semibold text-white">{text.title}</h2>
      {screen === 'setup' && <SetupScreen />}
      {screen === 'question' && <QuestionScreen />}
      {screen === 'result' && <ResultScreen />}
    </aside>
  );
};
