import { create } from 'zustand';

import type { ColorMode, Layer, SecondLanguage } from '../types';

type AtlasActions = {
  hide: (id: string) => void;
  isolate: (id: string) => void;
  select: (id: null | string) => void;
  setColorMode: (mode: ColorMode) => void;
  setHovered: (id: null | string) => void;
  setManyHidden: (ids: string[], isHidden: boolean) => void;
  setSecondLanguage: (language: SecondLanguage) => void;
  show: (id: string) => void;
  showAll: () => void;
  toggleLayer: (layer: Layer) => void;
};

type AtlasState = {
  colorMode: ColorMode;
  hiddenIds: Record<string, true>;
  hoveredId: null | string;
  isolatedId: null | string;
  layers: Record<Layer, boolean>;
  secondLanguage: SecondLanguage;
  selectedId: null | string;
};

export const useAtlasStore = create<AtlasActions & AtlasState>()((set) => ({
  colorMode: 'natural',
  hiddenIds: {},
  hide: (id) =>
    set((state) => ({
      hiddenIds: { ...state.hiddenIds, [id]: true },
      isolatedId: state.isolatedId === id ? null : state.isolatedId,
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),
  hoveredId: null,
  isolate: (id) => set({ isolatedId: id, selectedId: id }),
  isolatedId: null,
  layers: { labels: false, landmarks: true, sutures: true },
  secondLanguage: 'ru',
  select: (id) => set({ selectedId: id }),
  selectedId: null,
  setColorMode: (colorMode) => set({ colorMode }),
  setHovered: (hoveredId) => set({ hoveredId }),
  setManyHidden: (ids, isHidden) =>
    set((state) => {
      const hiddenIds = { ...state.hiddenIds };
      for (const id of ids) {
        if (isHidden) hiddenIds[id] = true;
        else delete hiddenIds[id];
      }
      return { hiddenIds };
    }),
  setSecondLanguage: (secondLanguage) => set({ secondLanguage }),
  show: (id) =>
    set((state) => {
      const { [id]: _shown, ...hiddenIds } = state.hiddenIds;
      return { hiddenIds };
    }),
  showAll: () => set({ hiddenIds: {}, isolatedId: null }),
  toggleLayer: (layer) =>
    set((state) => ({ layers: { ...state.layers, [layer]: !state.layers[layer] } })),
}));
