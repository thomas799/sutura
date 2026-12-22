import type { Vector3 } from 'three';

import type { ForamenEntity } from '@/features/atlas-content';

import { useAtlasStore, useDissectionStore } from '@/shared';

import { FADED_OPACITY, FORAMEN_COLOR, FORAMEN_RADIUS, SELECTED_SOFT_COLOR } from '../config';
import { useIsFaded } from '../hooks/useIsFaded';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { getSectionPlane, isPointClipped } from '../utils/section';

type ForamenPointProps = { entity: ForamenEntity; isVisible: boolean; position: Vector3 };

export const ForamenPoint = ({ entity, isVisible, position }: ForamenPointProps) => {
  const isCutOff = useDissectionStore((state) =>
    isPointClipped(getSectionPlane(state.section, state.sectionOffset), position),
  );
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const isFaded = useIsFaded(entity) && !isHovered;
  const handlers = useMeshPointerHandlers(entity.id);

  if (!isVisible || isCutOff) return null;

  return (
    <mesh
      position={position}
      renderOrder={4}
      scale={isSelected ? 1.7 : isHovered ? 1.4 : 1}
      {...handlers}
    >
      <sphereGeometry args={[FORAMEN_RADIUS, 16, 12]} />
      {/* A selected opening is drawn over everything, otherwise it could be lost inside the bone. */}
      <meshBasicMaterial
        color={isSelected ? SELECTED_SOFT_COLOR : FORAMEN_COLOR}
        depthTest={!isSelected}
        opacity={isFaded ? FADED_OPACITY : 1}
        transparent
      />
    </mesh>
  );
};
