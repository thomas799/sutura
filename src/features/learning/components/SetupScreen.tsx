import { DetailLevelSwitch } from '@/features/detail-level';

import { MODE_OPTIONS, TOPIC_OPTIONS } from '../config/rounds';
import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';
import { ActionButton } from './ActionButton';
import { ModeOption } from './ModeOption';
import { TopicOption } from './TopicOption';

const HEADING_CLASS = 'mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400';

export const SetupScreen = () => {
  const text = useLearningText();
  const start = useLearningStore((state) => state.start);

  const handleStart = () => start();

  return (
    <>
      <DetailLevelSwitch />
      <section>
        <h3 className={HEADING_CLASS}>{text.chooseTopic}</h3>
        <div className="flex flex-col gap-1.5">
          {TOPIC_OPTIONS.map(({ title, topic }) => (
            <TopicOption key={topic} title={title} topic={topic} />
          ))}
        </div>
      </section>
      <section>
        <h3 className={HEADING_CLASS}>{text.chooseMode}</h3>
        <div className="flex flex-col gap-1.5">
          {MODE_OPTIONS.map(({ hint, mode, title }) => (
            <ModeOption hint={hint} key={mode} mode={mode} title={title} />
          ))}
        </div>
      </section>
      <ActionButton isPrimary label={text.start} onClick={handleStart} />
    </>
  );
};
