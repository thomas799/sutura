import { useAtlasStore, useDissectionStore } from '@/shared';

export const useSoftTissueVisibility = (id: string) => {
  const isExploded = useDissectionStore((state) => state.explode > 0);
  const isShown = useAtlasStore(
    (state) => !state.hiddenIds[id] && (!state.isolatedId || state.isolatedId === id),
  );
  return isShown && !isExploded;
};
