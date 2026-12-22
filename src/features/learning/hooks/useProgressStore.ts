import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { MAX_LEVEL, PROGRESS_STORAGE_KEY } from '../config/rounds';

type ProgressState = {
  levels: Record<string, number>;
  record: (contentId: string, isCorrect: boolean) => void;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      levels: {},
      record: (contentId, isCorrect) =>
        set(({ levels }) => ({
          levels: {
            ...levels,
            [contentId]: isCorrect ? Math.min((levels[contentId] ?? 0) + 1, MAX_LEVEL) : 0,
          },
        })),
    }),
    { name: PROGRESS_STORAGE_KEY },
  ),
);
