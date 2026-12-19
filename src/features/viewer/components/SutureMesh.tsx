import type { BufferGeometry, Object3D } from 'three';

import type { SutureEntity } from '@/features/atlas-content';

import { useAtlasStore } from '@/shared';

import { SELECTED_EMISSIVE } from '../config';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSutureVisibility } from '../hooks/useSutureVisibility';
import { sceneRegistry } from '../sceneRegistry';

type SutureMeshProps = { entity: SutureEntity; geometry: BufferGeometry; source: Object3D };

export const SutureMesh = ({ entity, geometry, source }: SutureMeshProps) => {
  const isVisible = useSutureVisibility(entity);
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHovered = useAtlasStore((state) => state.hoveredId === entity.id);
  const handlers = useMeshPointerHandlers(entity.id);

  const register = (object: null | Object3D) => {
    if (object) sceneRegistry.objects.set(entity.id, object);
    else sceneRegistry.objects.delete(entity.id);
  };

  return (
    <mesh
      geometry={geometry}
      position={source.position}
      quaternion={source.quaternion}
      ref={register}
      renderOrder={2}
      scale={source.scale}
      visible={isVisible}
      {...handlers}
    >
      <meshStandardMaterial
        color={entity.suture.color}
        emissive={isSelected ? SELECTED_EMISSIVE : entity.suture.color}
        emissiveIntensity={isSelected || isHovered ? 0.8 : 0.25}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
        roughness={0.6}
      />
    </mesh>
  );
};
