import { BONE_ENTITIES, LANDMARK_ENTITIES, SUTURE_ENTITIES } from '@/features/atlas-content';

import { useLandmarkPositions } from '../hooks/useLandmarkPositions';
import { useSkullModel } from '../hooks/useSkullModel';
import { BoneLabels } from './BoneLabels';
import { BoneMesh } from './BoneMesh';
import { LandmarkMarker } from './LandmarkMarker';
import { SutureMesh } from './SutureMesh';

export const SkullModel = () => {
  const sources = useSkullModel();
  const landmarkPositions = useLandmarkPositions();

  return (
    <>
      {BONE_ENTITIES.map((entity) => {
        const source = sources.get(entity.id);
        return source && <BoneMesh entity={entity} key={entity.id} source={source} />;
      })}
      {SUTURE_ENTITIES.map((entity) => {
        const source = sources.get(entity.id);
        return source && <SutureMesh entity={entity} key={entity.id} source={source} />;
      })}
      {LANDMARK_ENTITIES.map((entity) => {
        const position = landmarkPositions.get(entity.id);
        return position && <LandmarkMarker entity={entity} key={entity.id} position={position} />;
      })}
      <BoneLabels sources={sources} />
    </>
  );
};
