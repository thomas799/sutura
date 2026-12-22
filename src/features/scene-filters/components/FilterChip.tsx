import { openTopic } from '@/features/viewer';
import { useAtlasStore, useUiText } from '@/shared';

import type { SceneFilter } from '../config';

import { useIsFilterActive } from '../hooks/useIsFilterActive';

type FilterChipProps = { filter: SceneFilter };

export const FilterChip = ({ filter }: FilterChipProps) => {
  const text = useUiText();
  const isActive = useIsFilterActive(filter);
  const currentTopic = useAtlasStore((state) => state.topic);
  const select = useAtlasStore((state) => state.select);

  const handleClick = () => {
    select(null);
    if (isActive) openTopic(currentTopic);
    else openTopic(filter.topic ?? currentTopic, filter.preset);
  };

  return (
    <button
      aria-pressed={isActive}
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
      onClick={handleClick}
      title={isActive ? text.hintFilterOff : undefined}
      type="button"
    >
      {text[filter.labelKey]}
    </button>
  );
};
