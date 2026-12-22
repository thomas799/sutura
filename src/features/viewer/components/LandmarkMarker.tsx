import type { Vector3 } from 'three';

import type { LandmarkEntity } from '@/features/atlas-content';

import { useAtlasStore, useDissectionStore } from '@/shared';

import { LANDMARK_COLOR, LANDMARK_RADIUS, SELECTED_EMISSIVE } from '../config';
import { useLandmarkVisibility } from '../hooks/useLandmarkVisibility';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSceneObject } from '../hooks/useSceneObject';
import { skipRaycast } from '../utils/raycast';
import { getSectionPlane, isPointClipped } from '../utils/section';

type LandmarkMarkerProps = { entity: LandmarkEntity; position: Vector3 };

export const LandmarkMarker = ({ entity, position }: LandmarkMarkerProps) => {
  const isInLayer = useLandmarkVisibility(entity);
  // A landmark is where several bones meet, so it disappears once they move apart or are cut away.
  const isDetached = useDissectionStore(
    (state) =>
      state.explode > 0 ||
      isPointClipped(getSectionPlane(state.section, state.sectionOffset), position),
  );
  const isVisible = isInLayer && !isDetached;
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const handlers = useMeshPointerHandlers(entity.id);

  const register = useSceneObject(entity.id);

  return (
    <mesh
      position={position}
      raycast={isVisible ? undefined : skipRaycast}
      ref={register}
      renderOrder={3}
      scale={isSelected || isHovered ? 1.4 : 1}
      visible={isVisible}
      {...handlers}
    >
      <sphereGeometry args={[LANDMARK_RADIUS, 16, 12]} />
      <meshStandardMaterial
        color={LANDMARK_COLOR}
        emissive={isSelected ? SELECTED_EMISSIVE : LANDMARK_COLOR}
        emissiveIntensity={isSelected || isHovered ? 0.9 : 0.4}
        roughness={0.4}
      />
    </mesh>
  );
};
