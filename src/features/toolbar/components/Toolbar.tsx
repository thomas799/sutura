import { setCameraView } from '@/features/viewer';
import { useAtlasStore, useUiText } from '@/shared';

import { BUTTON_CLASS, VIEW_BUTTONS } from '../config';
import { ToggleButton } from './ToggleButton';
import { ViewButton } from './ViewButton';

const Divider = () => <span className="mx-1 h-5 w-px bg-white/10" />;

export const Toolbar = () => {
  const text = useUiText();
  const layers = useAtlasStore((state) => state.layers);
  const colorMode = useAtlasStore((state) => state.colorMode);
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const toggleLayer = useAtlasStore((state) => state.toggleLayer);
  const setColorMode = useAtlasStore((state) => state.setColorMode);
  const setSecondLanguage = useAtlasStore((state) => state.setSecondLanguage);
  const showAll = useAtlasStore((state) => state.showAll);

  const handleReset = () => setCameraView('front');
  const handleToggleSutures = () => toggleLayer('sutures');
  const handleToggleLabels = () => toggleLayer('labels');
  const handleToggleColor = () => setColorMode(colorMode === 'study' ? 'natural' : 'study');
  const handleRu = () => setSecondLanguage('ru');
  const handleUk = () => setSecondLanguage('uk');

  return (
    <header className="flex h-12 shrink-0 items-center gap-1 border-b border-white/10 bg-slate-900 px-3">
      <span className="mr-3 text-base font-semibold tracking-wide text-white">Sutura</span>
      {VIEW_BUTTONS.map(({ labelKey, view }) => (
        <ViewButton key={view} label={text[labelKey]} view={view} />
      ))}
      <button className={BUTTON_CLASS} onClick={handleReset} type="button">
        {text.viewReset}
      </button>
      <Divider />
      <ToggleButton isActive={layers.sutures} label={text.sutures} onClick={handleToggleSutures} />
      <ToggleButton isActive={layers.labels} label={text.labels} onClick={handleToggleLabels} />
      <ToggleButton
        isActive={colorMode === 'study'}
        label={text.colorStudy}
        onClick={handleToggleColor}
      />
      <button className={BUTTON_CLASS} onClick={showAll} type="button">
        {text.showAll}
      </button>
      <div className="ml-auto flex items-center gap-1">
        <ToggleButton isActive={secondLanguage === 'ru'} label="RU" onClick={handleRu} />
        <ToggleButton isActive={secondLanguage === 'uk'} label="UA" onClick={handleUk} />
      </div>
    </header>
  );
};
