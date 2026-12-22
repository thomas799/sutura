import { useUiText } from '@/shared';

import { FILTER_OPTIONS } from '../config';
import { FilterCheckbox } from './FilterCheckbox';

export const FilterBar = () => {
  const text = useUiText();

  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-center">
      <div
        aria-label={text.filters}
        className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-slate-900/90 p-1 shadow-xl backdrop-blur"
        role="group"
      >
        {FILTER_OPTIONS.map(({ labelKey, layer }) => (
          <FilterCheckbox key={layer} label={text[labelKey]} layer={layer} />
        ))}
      </div>
    </div>
  );
};
