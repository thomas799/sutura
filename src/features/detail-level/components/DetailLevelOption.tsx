import { changeDetailLevel } from '@/features/viewer';
import { type DetailLevel, useDetailLevelStore } from '@/shared';

type DetailLevelOptionProps = { hint: string; label: string; level: DetailLevel };

export const DetailLevelOption = ({ hint, label, level }: DetailLevelOptionProps) => {
  const isActive = useDetailLevelStore((state) => state.detailLevel === level);

  const handleClick = () => changeDetailLevel(level);

  return (
    <button
      aria-pressed={isActive}
      className={`flex-1 rounded px-2 py-1 text-xs font-medium ${isActive ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
      onClick={handleClick}
      title={hint}
      type="button"
    >
      {label}
    </button>
  );
};
