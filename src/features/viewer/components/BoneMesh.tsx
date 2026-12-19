import { DoubleSide, FrontSide, type Object3D } from 'three';

import type { BoneEntity } from '@/features/atlas-content';

import type { MeshSource } from '../types';

import { GHOST_OPACITY } from '../config';
import { useBoneAppearance } from '../hooks/useBoneAppearance';
import { useExplodedPosition } from '../hooks/useExplodedPosition';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSectionPlanes } from '../hooks/useSectionPlanes';
import { sceneRegistry } from '../sceneRegistry';

type BoneMeshProps = { entity: BoneEntity; source: MeshSource };

const skipRaycast = () => null;

export const BoneMesh = ({ entity, source }: BoneMeshProps) => {
  const { color, emissive, isGhost, isHidden } = useBoneAppearance(entity);
  const handlers = useMeshPointerHandlers(entity.id);
  const planes = useSectionPlanes();
  const position = useExplodedPosition(source.node.position, source);
  const isCut = planes.length > 0;

  const register = (object: null | Object3D) => {
    if (object) sceneRegistry.objects.set(entity.id, object);
    else sceneRegistry.objects.delete(entity.id);
  };

  return (
    <mesh
      geometry={source.geometry}
      position={position}
      quaternion={source.node.quaternion}
      raycast={isGhost ? skipRaycast : undefined}
      ref={register}
      renderOrder={isGhost ? 1 : 0}
      scale={source.node.scale}
      visible={!isHidden}
      {...(isGhost ? {} : handlers)}
    >
      {/* Remounted when transparency or clipping toggles: three.js caches both in the compiled shader. */}
      <meshStandardMaterial
        clippingPlanes={planes}
        color={color}
        depthWrite={!isGhost}
        emissive={emissive}
        key={`${isGhost}-${isCut}`}
        opacity={isGhost ? GHOST_OPACITY : 1}
        roughness={0.75}
        side={isCut ? DoubleSide : FrontSide}
        transparent={isGhost}
      />
    </mesh>
  );
};
