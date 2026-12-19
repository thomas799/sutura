import { type BoneEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import { BONE_COLOR, HOVER_EMISSIVE, SELECTED_EMISSIVE, STUDY_COLORS } from '../config';

export const useBoneAppearance = (entity: BoneEntity) => {
  const isHidden = useAtlasStore((state) => Boolean(state.hiddenIds[entity.id]));
  const isGhost = useAtlasStore(
    (state) => state.isolatedId !== null && state.isolatedId !== entity.id,
  );
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const colorMode = useAtlasStore((state) => state.colorMode);

  return {
    color: colorMode === 'study' ? STUDY_COLORS[entity.bone.id] : BONE_COLOR,
    emissive: isSelected ? SELECTED_EMISSIVE : isHovered ? HOVER_EMISSIVE : '#000000',
    isGhost,
    isHidden,
  };
};
