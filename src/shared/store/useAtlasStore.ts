import { create } from 'zustand';

import type { ColorMode, Layer, ScenePreset, SecondLanguage, Topic } from '../types';

import { TOPIC_PRESETS } from '../config/topics';

type AtlasActions = {
  hide: (id: string) => void;
  isolate: (id: string) => void;
  select: (id: null | string) => void;
  setColorMode: (mode: ColorMode) => void;
  setHovered: (id: null | string) => void;
  setManyHidden: (ids: string[], isHidden: boolean) => void;
  setPickHandler: (handler: AtlasState['pickHandler']) => void;
  setSecondLanguage: (language: SecondLanguage) => void;
  setTopic: (topic: Topic, preset?: ScenePreset) => void;
  show: (id: string) => void;
  showAll: () => void;
  toggleLayer: (layer: Layer) => void;
  toggleSeeThrough: () => void;
};

type AtlasState = {
  colorMode: ColorMode;
  hiddenIds: Record<string, true>;
  hoveredId: null | string;
  isolatedId: null | string;
  isSeeThrough: boolean;
  layers: Record<Layer, boolean>;
  // Set while a quiz runs: clicks on the model go here instead of opening a card, names stay hidden.
  pickHandler: ((id: string) => void) | null;
  secondLanguage: SecondLanguage;
  selectedId: null | string;
  topic: Topic;
};

const getLayerState = (layers: Layer[], isLabelled: boolean): Record<Layer, boolean> => ({
  bones: layers.includes('bones'),
  foramina: layers.includes('foramina'),
  labels: isLabelled,
  landmarks: layers.includes('landmarks'),
  muscles: layers.includes('muscles'),
  nerves: layers.includes('nerves'),
  sutures: layers.includes('sutures'),
  vessels: layers.includes('vessels'),
});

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
  isSeeThrough: false,
  layers: getLayerState(TOPIC_PRESETS.skull.layers, false),
  pickHandler: null,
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
  setPickHandler: (pickHandler) => set({ pickHandler }),
  setSecondLanguage: (secondLanguage) => set({ secondLanguage }),
  setTopic: (topic, preset = TOPIC_PRESETS[topic]) =>
    set((state) => ({
      isolatedId: null,
      isSeeThrough: preset.isSeeThrough,
      layers: getLayerState(preset.layers, state.layers.labels),
      topic,
    })),
  show: (id) =>
    set((state) => {
      const { [id]: _shown, ...hiddenIds } = state.hiddenIds;
      return { hiddenIds };
    }),
  showAll: () =>
    set((state) => ({
      hiddenIds: {},
      isolatedId: null,
      layers: { ...state.layers, bones: true },
    })),
  toggleLayer: (layer) =>
    set((state) => ({ layers: { ...state.layers, [layer]: !state.layers[layer] } })),
  toggleSeeThrough: () => set((state) => ({ isSeeThrough: !state.isSeeThrough })),
  topic: 'skull',
}));
