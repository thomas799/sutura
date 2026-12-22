import type { Topic } from '@/shared';

import {
  type AtlasEntity,
  BONE_ENTITIES,
  FORAMEN_ENTITIES,
  getBone,
  getContentId,
  LANDMARK_ENTITIES,
  MUSCLE_ENTITIES,
  NERVE_ENTITIES,
  SUTURE_ENTITIES,
  VESSEL_ENTITIES,
} from '@/features/atlas-content';

import type { QuestionMode } from '../types';

const TOPIC_ENTITIES: Record<Topic, AtlasEntity[]> = {
  muscles: MUSCLE_ENTITIES,
  nerves: [...NERVE_ENTITIES, ...FORAMEN_ENTITIES],
  skull: [...BONE_ENTITIES, ...SUTURE_ENTITIES, ...LANDMARK_ENTITIES],
  vessels: VESSEL_ENTITIES,
};

export const getRelatedForamina = (entity: AtlasEntity) => {
  if (entity.kind === 'nerve') return entity.nerve.foramina;
  return entity.kind === 'vessel' ? entity.vessel.foramina : [];
};

export const getSutureBonesLabel = (boneIds: string[]) => {
  const names = boneIds.map((boneId) => getBone(boneId)?.names.la ?? boneId);
  return (names.length === 1 ? [names[0], names[0]] : names).join(' + ');
};

const hasRelation = (entity: AtlasEntity) =>
  entity.kind === 'muscle' || entity.kind === 'suture' || getRelatedForamina(entity).length > 0;

export const getPool = (topic: Topic, mode: QuestionMode) =>
  mode === 'relation' ? TOPIC_ENTITIES[topic].filter(hasRelation) : TOPIC_ENTITIES[topic];

export const getTopicContentIds = (topic: Topic) => [
  ...new Set(TOPIC_ENTITIES[topic].map(getContentId)),
];
