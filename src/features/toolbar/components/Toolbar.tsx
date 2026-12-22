import { HelpButton } from '@/features/help';
import { LearningButton } from '@/features/learning';
import { setCameraView } from '@/features/viewer';
import { useAtlasStore, useUiText } from '@/shared';

import { BUTTON_CLASS, VIEW_BUTTONS } from '../config';
import { LayersMenu } from './LayersMenu';
import { ToggleButton } from './ToggleButton';
import { ViewButton } from './ViewButton';

const Divider = () => <span className="mx-1 h-5 w-px bg-white/10" />;

export const Toolbar = () => {
  const text = useUiText();
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const setSecondLanguage = useAtlasStore((state) => state.setSecondLanguage);
  const showAll = useAtlasStore((state) => state.showAll);

  const handleReset = () => setCameraView('front');
  const handleRu = () => setSecondLanguage('ru');
  const handleUk = () => setSecondLanguage('uk');

  return (
    <header className="flex h-12 shrink-0 items-center gap-1 border-b border-white/10 bg-slate-900 px-3">
      <span className="mr-3 text-base font-semibold tracking-wide text-white">Sutura</span>
      {VIEW_BUTTONS.map(({ labelKey, view }) => (
        <ViewButton key={view} label={text[labelKey]} view={view} />
      ))}
      <button className={BUTTON_CLASS} onClick={handleReset} title={text.hintReset} type="button">
        {text.viewReset}
      </button>
      <Divider />
      <LayersMenu />
      <button className={BUTTON_CLASS} onClick={showAll} title={text.hintShowAll} type="button">
        {text.showAll}
      </button>
      <div className="ml-auto flex items-center gap-1">
        <LearningButton />
        <HelpButton />
        <ToggleButton isActive={secondLanguage === 'ru'} label="RU" onClick={handleRu} />
        <ToggleButton isActive={secondLanguage === 'uk'} label="UA" onClick={handleUk} />
      </div>
    </header>
  );
};
