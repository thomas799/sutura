import { openTopic, setCameraView } from '@/features/viewer';
import { type Topic, useAtlasStore } from '@/shared';

type TopicTabProps = { label: string; onOpen: () => void; topic: Topic };

export const TopicTab = ({ label, onOpen, topic }: TopicTabProps) => {
  const isActive = useAtlasStore((state) => state.topic === topic);
  const select = useAtlasStore((state) => state.select);

  const handleClick = () => {
    select(null);
    openTopic(topic);
    setCameraView('front');
    onOpen();
  };

  return (
    <button
      aria-pressed={isActive}
      className={`rounded-md px-2 py-2 text-xs font-medium ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
      onClick={handleClick}
      type="button"
    >
      {label}
    </button>
  );
};
