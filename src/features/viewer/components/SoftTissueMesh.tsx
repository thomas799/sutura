import { DoubleSide } from 'three';

import { useAtlasStore } from '@/shared';

import type { MeshSource, SoftTissueEntity } from '../types';

import {
  COVERED_SELECTION_OPACITY,
  FADED_OPACITY,
  HOVER_EMISSIVE,
  SELECTED_SOFT_COLOR,
} from '../config';
import { useIsFaded } from '../hooks/useIsFaded';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSceneObject } from '../hooks/useSceneObject';
import { useSectionPlanes } from '../hooks/useSectionPlanes';
import { useSoftTissueVisibility } from '../hooks/useSoftTissueVisibility';
import { getSoftTissueColor } from '../utils/color';

type SoftTissueMeshProps = { entity: SoftTissueEntity; source: MeshSource };

export const SoftTissueMesh = ({ entity, source }: SoftTissueMeshProps) => {
  const isVisible = useSoftTissueVisibility(entity.id);
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const isFaded = useIsFaded(entity) && !isHovered;
  const handlers = useMeshPointerHandlers(entity.id);
  const planes = useSectionPlanes();
  const register = useSceneObject(entity.id);

  if (!isVisible) return null;

  const { position, quaternion, scale } = source.node;

  return (
    <group position={position} quaternion={quaternion} ref={register} scale={scale}>
      <mesh geometry={source.geometry} {...handlers}>
        <meshStandardMaterial
          clippingPlanes={planes}
          color={isSelected ? SELECTED_SOFT_COLOR : getSoftTissueColor(entity)}
          depthWrite={!isFaded}
          emissive={isHovered ? HOVER_EMISSIVE : '#000000'}
          key={`${isFaded}-${planes.length}`}
          opacity={isFaded ? FADED_OPACITY : 1}
          roughness={0.65}
          side={DoubleSide}
          transparent={isFaded}
        />
      </mesh>
      {isSelected && (
        <mesh geometry={source.geometry} renderOrder={3}>
          <meshBasicMaterial
            clippingPlanes={planes}
            color={SELECTED_SOFT_COLOR}
            depthTest={false}
            depthWrite={false}
            key={planes.length}
            opacity={COVERED_SELECTION_OPACITY}
            transparent
          />
        </mesh>
      )}
    </group>
  );
};
