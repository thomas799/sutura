import type { SutureEntity } from '@/features/atlas-content';

import { useAtlasStore, useDissectionStore } from '@/shared';

import type { MeshSource } from '../types';

import { SELECTED_EMISSIVE } from '../config';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSceneObject } from '../hooks/useSceneObject';
import { useSectionPlanes } from '../hooks/useSectionPlanes';
import { useSutureVisibility } from '../hooks/useSutureVisibility';
import { skipRaycast } from '../utils/raycast';

type SutureMeshProps = { entity: SutureEntity; source: MeshSource };

export const SutureMesh = ({ entity, source }: SutureMeshProps) => {
  const isInLayer = useSutureVisibility(entity);
  // A suture spans two bones, so it has nowhere to be once they move apart.
  const isExploded = useDissectionStore((state) => state.explode > 0);
  const isVisible = isInLayer && !isExploded;
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const handlers = useMeshPointerHandlers(entity.id);
  const planes = useSectionPlanes();

  const register = useSceneObject(entity.id);

  return (
    <mesh
      geometry={source.geometry}
      position={source.node.position}
      quaternion={source.node.quaternion}
      raycast={isVisible ? undefined : skipRaycast}
      ref={register}
      renderOrder={2}
      scale={source.node.scale}
      visible={isVisible}
      {...handlers}
    >
      <meshStandardMaterial
        clippingPlanes={planes}
        color={entity.suture.color}
        emissive={isSelected ? SELECTED_EMISSIVE : entity.suture.color}
        emissiveIntensity={isSelected || isHovered ? 0.8 : 0.25}
        key={planes.length}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
        roughness={0.6}
      />
    </mesh>
  );
};
