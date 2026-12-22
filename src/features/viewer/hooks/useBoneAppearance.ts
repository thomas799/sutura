import { type BoneEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import {
  BONE_COLOR,
  GHOST_OPACITY,
  HOVER_EMISSIVE,
  SEE_THROUGH_OPACITY,
  SELECTED_EMISSIVE,
  STUDY_COLORS,
} from '../config';

export const useBoneAppearance = (entity: BoneEntity) => {
  const isHidden = useAtlasStore((state) => Boolean(state.hiddenIds[entity.id]));
  const isOutsideIsolation = useAtlasStore(
    (state) => state.isolatedId !== null && state.isolatedId !== entity.id,
  );
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  // A bone the reader has picked stays solid even while the rest of the skull is see-through.
  const isSeeThrough = useAtlasStore((state) => state.isSeeThrough) && !isSelected;
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const colorMode = useAtlasStore((state) => state.colorMode);

  return {
    color: colorMode === 'study' ? STUDY_COLORS[entity.bone.id] : BONE_COLOR,
    emissive: isSelected ? SELECTED_EMISSIVE : isHovered ? HOVER_EMISSIVE : '#000000',
    isGhost: isOutsideIsolation || isSeeThrough,
    isHidden,
    opacity: isOutsideIsolation ? GHOST_OPACITY : isSeeThrough ? SEE_THROUGH_OPACITY : 1,
  };
};
