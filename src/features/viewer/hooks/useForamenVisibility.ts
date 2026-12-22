import { type ForamenEntity, getEntity } from '@/features/atlas-content';
import { useAtlasStore, useDissectionStore } from '@/shared';

import { areConnected } from '../utils/connections';

// While something is isolated, only the openings connected to it stay.
export const useForamenVisibility = (entity: ForamenEntity) => {
  const isExploded = useDissectionStore((state) => state.explode > 0);
  const isShown = useAtlasStore((state) => {
    if (!state.layers.bones || !state.layers.foramina || state.hiddenIds[entity.id]) return false;
    const isolated = state.isolatedId ? getEntity(state.isolatedId) : undefined;
    return !isolated || areConnected(entity, isolated);
  });
  return isShown && !isExploded;
};
