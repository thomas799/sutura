import { DoubleSide, FrontSide } from 'three';

import type { BoneEntity } from '@/features/atlas-content';

import type { MeshSource } from '../types';

import { useBoneAppearance } from '../hooks/useBoneAppearance';
import { useExplodedPosition } from '../hooks/useExplodedPosition';
import { useMeshPointerHandlers } from '../hooks/useMeshPointerHandlers';
import { useSceneObject } from '../hooks/useSceneObject';
import { useSectionPlanes } from '../hooks/useSectionPlanes';
import { skipRaycast } from '../utils/raycast';

type BoneMeshProps = { entity: BoneEntity; source: MeshSource };

export const BoneMesh = ({ entity, source }: BoneMeshProps) => {
  const { color, emissive, isGhost, isHidden, opacity } = useBoneAppearance(entity);
  const handlers = useMeshPointerHandlers(entity.id);
  const planes = useSectionPlanes();
  const position = useExplodedPosition(source.node.position, source);
  const isCut = planes.length > 0;

  const register = useSceneObject(entity.id);

  return (
    <mesh
      geometry={source.geometry}
      position={position}
      quaternion={source.node.quaternion}
      raycast={isGhost || isHidden ? skipRaycast : undefined}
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
        opacity={opacity}
        roughness={0.75}
        side={isCut ? DoubleSide : FrontSide}
        transparent={isGhost}
      />
    </mesh>
  );
};
