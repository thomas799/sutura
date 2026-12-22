import type { DetailLevel, Topic } from '@/shared';

import {
  type AtlasEntity,
  BONE_ENTITIES,
  filterByLevel,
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

const getForamenIds = (entity: AtlasEntity) => {
  if (entity.kind === 'nerve') return entity.nerve.foramina;
  return entity.kind === 'vessel' ? entity.vessel.foramina : [];
};

export const getRelatedForamina = (entity: AtlasEntity, detailLevel: DetailLevel) => {
  const foramenIds = getForamenIds(entity);
  return filterByLevel(FORAMEN_ENTITIES, detailLevel).filter(({ id }) => foramenIds.includes(id));
};

export const getSutureBonesLabel = (boneIds: string[]) => {
  const names = boneIds.map((boneId) => getBone(boneId)?.names.la ?? boneId);
  return (names.length === 1 ? [names[0], names[0]] : names).join(' + ');
};

const hasRelation = (entity: AtlasEntity, detailLevel: DetailLevel) =>
  entity.kind === 'muscle' ||
  entity.kind === 'suture' ||
  getRelatedForamina(entity, detailLevel).length > 0;

export const getPool = (topic: Topic, mode: QuestionMode, detailLevel: DetailLevel) => {
  const entities = filterByLevel(TOPIC_ENTITIES[topic], detailLevel);
  return mode === 'relation'
    ? entities.filter((entity) => hasRelation(entity, detailLevel))
    : entities;
};

export const getTopicContentIds = (topic: Topic, detailLevel: DetailLevel) => [
  ...new Set(filterByLevel(TOPIC_ENTITIES[topic], detailLevel).map(getContentId)),
];
