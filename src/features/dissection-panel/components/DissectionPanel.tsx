import { CALVARIA_CUT_OFFSET, setCameraView } from '@/features/viewer';
import { useAtlasStore, useDissectionStore, useUiText } from '@/shared';

import { SECTION_OPTIONS } from '../config';
import { RangeField } from './RangeField';
import { SectionOption } from './SectionOption';

export const DissectionPanel = () => {
  const text = useUiText();
  const section = useDissectionStore((state) => state.section);
  const sectionOffset = useDissectionStore((state) => state.sectionOffset);
  const explode = useDissectionStore((state) => state.explode);
  const hasBones = useAtlasStore((state) => state.layers.bones);
  const isSeeThrough = useAtlasStore((state) => state.isSeeThrough);
  const toggleSeeThrough = useAtlasStore((state) => state.toggleSeeThrough);
  const setSection = useDissectionStore((state) => state.setSection);
  const setSectionOffset = useDissectionStore((state) => state.setSectionOffset);
  const setExplode = useDissectionStore((state) => state.setExplode);

  const handleRemoveCalvaria = () => {
    setSection('axial', CALVARIA_CUT_OFFSET);
    setCameraView('inside');
  };

  return (
    <div className="absolute bottom-4 left-4 flex w-64 flex-col gap-3 rounded-lg border border-white/10 bg-slate-900/90 p-3 shadow-xl backdrop-blur">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {text.inside}
      </h3>
      {hasBones && (
        <>
          <button
            className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
            onClick={handleRemoveCalvaria}
            type="button"
          >
            {text.removeCalvaria}
          </button>
          <label
            className="flex cursor-pointer items-center gap-2 text-xs text-slate-200"
            title={text.hintSeeThrough}
          >
            <input
              checked={isSeeThrough}
              className="size-4 accent-blue-500"
              onChange={toggleSeeThrough}
              type="checkbox"
            />
            {text.seeThrough}
          </label>
        </>
      )}
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-300">{text.section}</span>
        <div className="flex flex-wrap gap-1">
          {SECTION_OPTIONS.map(({ labelKey, mode }) => (
            <SectionOption key={mode} label={text[labelKey]} mode={mode} />
          ))}
        </div>
      </div>
      {section !== 'none' && (
        <RangeField
          label={text.sectionPosition}
          max={1}
          min={-1}
          onChange={setSectionOffset}
          value={sectionOffset}
        />
      )}
      {hasBones && (
        <RangeField label={text.explode} max={1} min={0} onChange={setExplode} value={explode} />
      )}
    </div>
  );
};
