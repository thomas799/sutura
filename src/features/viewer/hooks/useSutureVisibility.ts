import { getEntity, type SutureEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

// While a bone is isolated, only the sutures along its edges stay visible.
export const useSutureVisibility = (entity: SutureEntity) =>
  useAtlasStore((state) => {
    if (!state.layers.bones || !state.layers.sutures || state.hiddenIds[entity.id]) return false;
    if (!state.isolatedId || state.isolatedId === entity.id) return true;

    const isolated = getEntity(state.isolatedId);
    return isolated?.kind === 'bone' && entity.suture.bones.includes(isolated.bone.id);
  });
