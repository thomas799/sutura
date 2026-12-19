import { create } from 'zustand';

import type { SectionMode } from '../types';

type DissectionActions = {
  setExplode: (explode: number) => void;
  setSection: (section: SectionMode, sectionOffset?: number) => void;
  setSectionOffset: (sectionOffset: number) => void;
};

type DissectionState = {
  explode: number;
  section: SectionMode;
  // Normalised plane position: -1 and 1 are the skull's extreme points along the section axis.
  sectionOffset: number;
};

export const useDissectionStore = create<DissectionActions & DissectionState>()((set) => ({
  explode: 0,
  section: 'none',
  sectionOffset: 0,
  setExplode: (explode) => set({ explode }),
  setSection: (section, sectionOffset = 0) => set({ section, sectionOffset }),
  setSectionOffset: (sectionOffset) => set({ sectionOffset }),
}));
