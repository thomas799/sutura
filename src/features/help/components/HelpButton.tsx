import { useAtlasStore } from '@/shared';

import { HELP_BUTTON } from '../config';
import { useHelpStore } from '../hooks/useHelpStore';

export const HelpButton = () => {
  const open = useHelpStore((state) => state.open);
  const language = useAtlasStore((state) => state.secondLanguage);

  return (
    <button
      className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
      onClick={open}
      type="button"
    >
      ? {HELP_BUTTON[language]}
    </button>
  );
};
