import { useUiText } from '@/shared';

import { SCENE_FILTERS } from '../config';
import { FilterChip } from './FilterChip';

export const FilterBar = () => {
  const text = useUiText();

  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-center">
      <div
        aria-label={text.filters}
        className="pointer-events-auto flex flex-wrap items-center gap-0.5 rounded-2xl border border-white/10 bg-slate-900/90 p-1 shadow-xl backdrop-blur"
        role="group"
      >
        {SCENE_FILTERS.map((filter) => (
          <FilterChip filter={filter} key={filter.labelKey} />
        ))}
      </div>
    </div>
  );
};
