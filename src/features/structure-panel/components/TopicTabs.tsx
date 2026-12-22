import { useUiText } from '@/shared';

import { TOPIC_TABS } from '../config';
import { TopicTab } from './TopicTab';

type TopicTabsProps = { onOpen: () => void };

export const TopicTabs = ({ onOpen }: TopicTabsProps) => {
  const text = useUiText();

  return (
    <div aria-label={text.topic} className="grid grid-cols-2 gap-1" role="group">
      {TOPIC_TABS.map(({ labelKey, topic }) => (
        <TopicTab key={topic} label={text[labelKey]} onOpen={onOpen} topic={topic} />
      ))}
    </div>
  );
};
