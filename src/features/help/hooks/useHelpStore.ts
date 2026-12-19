import { create } from 'zustand';

import { HELP_STORAGE_KEY } from '../config';

type HelpState = { close: () => void; isOpen: boolean; open: () => void };

// Opens on the first visit only; the reader can bring it back from the toolbar.
export const useHelpStore = create<HelpState>()((set) => ({
  close: () => {
    localStorage.setItem(HELP_STORAGE_KEY, 'true');
    set({ isOpen: false });
  },
  isOpen: localStorage.getItem(HELP_STORAGE_KEY) === null,
  open: () => set({ isOpen: true }),
}));
