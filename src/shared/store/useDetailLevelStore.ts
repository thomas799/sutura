import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { DetailLevel } from '../types';

type DetailLevelState = {
  detailLevel: DetailLevel;
  setDetailLevel: (detailLevel: DetailLevel) => void;
};

export const useDetailLevelStore = create<DetailLevelState>()(
  persist(
    (set) => ({
      detailLevel: 'full',
      setDetailLevel: (detailLevel) => set({ detailLevel }),
    }),
    { name: 'sutura:detail-level' },
  ),
);
