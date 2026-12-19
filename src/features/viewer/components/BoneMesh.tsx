import type { BufferGeometry, Object3D } from 'three';

import type { BoneEntity } from '@/features/atlas-content';

import { GHOST_OPACITY } from '../config';
import { useBoneAppearance } from '../hooks/useBoneAppearance';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { sceneRegistry } from '../sceneRegistry';

type BoneMeshProps = { entity: BoneEntity; geometry: BufferGeometry; source: Object3D };

const skipRaycast = () => null;

export const BoneMesh = ({ entity, geometry, source }: BoneMeshProps) => {
  const { color, emissive, isGhost, isHidden } = useBoneAppearance(entity);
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
      raycast={isGhost ? skipRaycast : undefined}
      ref={register}
      renderOrder={isGhost ? 1 : 0}
      scale={source.scale}
      visible={!isHidden}
      {...(isGhost ? {} : handlers)}
    >
      <meshStandardMaterial
        color={color}
        depthWrite={!isGhost}
        emissive={emissive}
        key={isGhost ? 'ghost' : 'solid'}
        opacity={isGhost ? GHOST_OPACITY : 1}
        roughness={0.75}
        transparent={isGhost}
      />
    </mesh>
  );
};
