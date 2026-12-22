import { type AtlasEntity, getEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import { areConnected } from '../utils/connections';

// Once the reader picks a nerve, vessel, muscle or opening, everything unrelated steps back.
export const useIsFaded = (entity: AtlasEntity) =>
  useAtlasStore((state) => {
    const selected = state.selectedId ? getEntity(state.selectedId) : undefined;
    if (!selected || !['foramen', 'muscle', 'nerve', 'vessel'].includes(selected.kind))
      return false;
    return !areConnected(entity, selected);
  });
