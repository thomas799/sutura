import { useAtlasStore } from '@/shared';

import { HELP_CLOSE, HELP_STEPS, HELP_TITLE } from '../config';
import { useHelpStore } from '../hooks/useHelpStore';
import { HelpStep } from './HelpStep';

export const HelpOverlay = () => {
  const isOpen = useHelpStore((state) => state.isOpen);
  const close = useHelpStore((state) => state.close);
  const language = useAtlasStore((state) => state.secondLanguage);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/60 p-6">
      <div className="max-h-full w-full max-w-xl overflow-y-auto rounded-xl border border-white/10 bg-slate-900 p-5 shadow-2xl">
        <h2 className="mb-4 text-lg font-semibold text-white">{HELP_TITLE[language]}</h2>
        <ul className="flex flex-col gap-3">
          {HELP_STEPS.map((step) => (
            <HelpStep icon={step.icon} key={step.icon} text={step.text[language]} />
          ))}
        </ul>
        <button
          className="mt-5 w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-500"
          onClick={close}
          type="button"
        >
          {HELP_CLOSE[language]}
        </button>
      </div>
    </div>
  );
};
