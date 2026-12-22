import { getEntity, type LandmarkEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

// While a bone is isolated, only the landmarks on its edges stay visible.
export const useLandmarkVisibility = (entity: LandmarkEntity) =>
  useAtlasStore((state) => {
    if (!state.layers.bones || !state.layers.landmarks || state.hiddenIds[entity.id]) return false;
    if (!state.isolatedId || state.isolatedId === entity.id) return true;

    const isolated = getEntity(state.isolatedId);
    return isolated?.kind === 'bone' && entity.landmark.bones.includes(isolated.bone.id);
  });
