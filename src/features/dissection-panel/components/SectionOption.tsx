import { SECTION_AXES, setCameraView } from '@/features/viewer';
import { type SectionMode, useDissectionStore } from '@/shared';

type SectionOptionProps = { label: string; mode: SectionMode };

export const SectionOption = ({ label, mode }: SectionOptionProps) => {
  const isActive = useDissectionStore((state) => state.section === mode);
  const setSection = useDissectionStore((state) => state.setSection);

  const handleClick = () => {
    setSection(mode);
    if (mode !== 'none') setCameraView(SECTION_AXES[mode].view);
  };

  return (
    <button
      aria-pressed={isActive}
      className={`rounded px-2 py-1 text-xs ${isActive ? 'bg-blue-600/50 text-white' : 'text-slate-300 hover:bg-white/10'}`}
      onClick={handleClick}
      type="button"
    >
      {label}
    </button>
  );
};
