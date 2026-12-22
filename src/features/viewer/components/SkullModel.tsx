import {
  BONE_ENTITIES,
  FORAMEN_ENTITIES,
  LANDMARK_ENTITIES,
  SUTURE_ENTITIES,
} from '@/features/atlas-content';

import { SKULL_MODEL_URL } from '../config';
import { useLandmarkPositions } from '../hooks/useLandmarkPositions';
import { useModelSources } from '../hooks/useModelSources';
import { BoneLabels } from './BoneLabels';
import { BoneMesh } from './BoneMesh';
import { ForamenMarkers } from './ForamenMarkers';
import { LandmarkMarker } from './LandmarkMarker';
import { SutureMesh } from './SutureMesh';

export const SkullModel = () => {
  const sources = useModelSources(SKULL_MODEL_URL);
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
      {FORAMEN_ENTITIES.map((entity) => (
        <ForamenMarkers entity={entity} key={entity.id} />
      ))}
      <BoneLabels sources={sources} />
    </>
  );
};
