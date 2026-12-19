import { BONE_ENTITIES, SUTURE_ENTITIES } from '@/features/atlas-content';

import { useSkullModel } from '../hooks/useSkullModel';
import { BoneLabels } from './BoneLabels';
import { BoneMesh } from './BoneMesh';
import { SutureMesh } from './SutureMesh';

export const SkullModel = () => {
  const sources = useSkullModel();

  return (
    <>
      {BONE_ENTITIES.map((entity) => {
        const source = sources.get(entity.id);
        return (
          source && (
            <BoneMesh
              entity={entity}
              geometry={source.geometry}
              key={entity.id}
              source={source.node}
            />
          )
        );
      })}
      {SUTURE_ENTITIES.map((entity) => {
        const source = sources.get(entity.id);
        return (
          source && (
            <SutureMesh
              entity={entity}
              geometry={source.geometry}
              key={entity.id}
              source={source.node}
            />
          )
        );
      })}
      <BoneLabels sources={sources} />
    </>
  );
};
