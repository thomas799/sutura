import {
  DETAIL_LEVELS,
  type DetailLevel,
  type Layer,
  type SecondLanguage,
  type Topic,
} from '@/shared';

import bonesJson from './config/bones.json';
import foraminaJson from './config/foramina.json';
import landmarksJson from './config/landmarks.json';
import musclesJson from './config/muscles.json';
import nervesJson from './config/nerves.json';
import { SIDE_ADVERBS, SIDE_LABELS } from './config/sideLabels';
import suturesJson from './config/sutures.json';
import vesselsJson from './config/vessels.json';
import {
  type AtlasEntity,
  type Bone,
  type BoneEntity,
  boneSchema,
  type Foramen,
  type ForamenEntity,
  foramenSchema,
  type Landmark,
  type LandmarkEntity,
  landmarkSchema,
  type Muscle,
  type MuscleEntity,
  muscleSchema,
  type Nerve,
  type NerveEntity,
  nerveSchema,
  type Side,
  type Suture,
  type SutureEntity,
  sutureSchema,
  type Vessel,
  type VesselEntity,
  vesselSchema,
} from './types';

export const BONES: Bone[] = boneSchema.array().parse(bonesJson);
export const SUTURES: Suture[] = sutureSchema.array().parse(suturesJson);
export const LANDMARKS: Landmark[] = landmarkSchema.array().parse(landmarksJson);
export const FORAMINA: Foramen[] = foramenSchema.array().parse(foraminaJson);
export const NERVES: Nerve[] = nerveSchema.array().parse(nervesJson);
export const MUSCLES: Muscle[] = muscleSchema.array().parse(musclesJson);
export const VESSELS: Vessel[] = vesselSchema.array().parse(vesselsJson);

export const BONE_ENTITIES: BoneEntity[] = BONES.flatMap((bone) =>
  bone.parts.map((part) => ({
    bone,
    id: part.meshId,
    kind: 'bone' as const,
    latin: part.la ?? bone.names.la,
    side: part.side,
  })),
);

export const SUTURE_ENTITIES: SutureEntity[] = SUTURES.map((suture) => ({
  id: suture.id,
  kind: 'suture',
  latin: suture.names.la,
  suture,
}));

export const LANDMARK_ENTITIES: LandmarkEntity[] = LANDMARKS.flatMap((landmark) =>
  landmark.points.map((point) => ({
    id: point.pointId,
    kind: 'landmark' as const,
    landmark,
    latin: point.la ?? landmark.names.la,
    side: point.side,
  })),
);

export const FORAMEN_ENTITIES: ForamenEntity[] = FORAMINA.map((foramen) => ({
  foramen,
  id: foramen.id,
  kind: 'foramen',
  latin: foramen.names.la,
}));

export const NERVE_ENTITIES: NerveEntity[] = NERVES.map((nerve) => ({
  id: nerve.id,
  kind: 'nerve',
  latin: nerve.names.la,
  nerve,
}));

export const MUSCLE_ENTITIES: MuscleEntity[] = MUSCLES.map((muscle) => ({
  id: muscle.id,
  kind: 'muscle',
  latin: muscle.names.la,
  muscle,
}));

export const VESSEL_ENTITIES: VesselEntity[] = VESSELS.map((vessel) => ({
  id: vessel.id,
  kind: 'vessel',
  latin: vessel.names.la,
  vessel,
}));

const ENTITY_BY_ID = new Map<string, AtlasEntity>(
  [
    ...BONE_ENTITIES,
    ...SUTURE_ENTITIES,
    ...LANDMARK_ENTITIES,
    ...FORAMEN_ENTITIES,
    ...NERVE_ENTITIES,
    ...MUSCLE_ENTITIES,
    ...VESSEL_ENTITIES,
  ].map((entity) => [entity.id, entity]),
);

export const getEntity = (id: string) => ENTITY_BY_ID.get(id);

export const getBone = (boneId: string) => BONES.find((bone) => bone.id === boneId);

export const getSuturesOfBone = (boneId: string) =>
  SUTURES.filter((suture) => suture.bones.includes(boneId));

// Paired bones resolve to the part on the requested side, so links keep the reader on one side.
export const resolveBoneMeshId = (boneId: string, preferredSide?: Side) => {
  const parts = getBone(boneId)?.parts ?? [];
  return (parts.find((part) => part.side === preferredSide) ?? parts[0])?.meshId;
};

const getEntityContent = (entity: AtlasEntity) => {
  switch (entity.kind) {
    case 'bone':
      return entity.bone;
    case 'foramen':
      return entity.foramen;
    case 'landmark':
      return entity.landmark;
    case 'muscle':
      return entity.muscle;
    case 'nerve':
      return entity.nerve;
    case 'suture':
      return entity.suture;
    case 'vessel':
      return entity.vessel;
  }
};

// Paired bones and landmarks share one content record, so this id is the same for both sides.
export const getContentId = (entity: AtlasEntity) => getEntityContent(entity).id;

export const isEntityAvailable = (entity: AtlasEntity, detailLevel: DetailLevel) => {
  const content = getEntityContent(entity);
  return (
    !('level' in content) ||
    DETAIL_LEVELS.indexOf(content.level) <= DETAIL_LEVELS.indexOf(detailLevel)
  );
};

export const filterByLevel = <Entity extends AtlasEntity>(
  entities: Entity[],
  detailLevel: DetailLevel,
) => entities.filter((entity) => isEntityAvailable(entity, detailLevel));

// Bones are always on screen, so they belong to no layer and no topic of their own.
export const getEntityPlacement = (entity: AtlasEntity): null | { layer: Layer; topic: Topic } => {
  switch (entity.kind) {
    case 'bone':
      return null;
    case 'foramen':
      return { layer: 'foramina', topic: 'nerves' };
    case 'landmark':
      return { layer: 'landmarks', topic: 'skull' };
    case 'muscle':
      return { layer: 'muscles', topic: 'muscles' };
    case 'nerve':
      return { layer: 'nerves', topic: 'nerves' };
    case 'suture':
      return { layer: 'sutures', topic: 'skull' };
    case 'vessel':
      return { layer: 'vessels', topic: 'vessels' };
  }
};

// Bone names belong to no structure, so that layer is never empty.
export const isLayerAvailable = (layer: Layer, detailLevel: DetailLevel) =>
  layer === 'labels' ||
  filterByLevel([...ENTITY_BY_ID.values()], detailLevel).some(
    (entity) => getEntityPlacement(entity)?.layer === layer,
  );

export const getEntityView = (entity: AtlasEntity) => {
  switch (entity.kind) {
    case 'bone':
    case 'landmark':
    case 'suture':
      return null;
    case 'foramen':
      return entity.foramen.view;
    case 'muscle':
      return entity.muscle.view;
    case 'nerve':
      return entity.nerve.view;
    case 'vessel':
      return entity.vessel.view;
  }
};

export const getEntityNames = (entity: AtlasEntity) => getEntityContent(entity).names;

export const getEntityReferences = (entity: AtlasEntity) => getEntityContent(entity).references;

export const getEntityDescription = (entity: AtlasEntity, language: SecondLanguage) =>
  getEntityContent(entity).description[language];

const normalize = (text: string) => text.toLocaleLowerCase().replace(/ё/g, 'е').trim();

export const searchEntities = (query: string): AtlasEntity[] => {
  const needle = normalize(query);
  if (!needle) return [];

  return [...ENTITY_BY_ID.values()].filter((entity) =>
    [entity.latin, ...Object.values(getEntityNames(entity))].some((name) =>
      normalize(name).includes(needle),
    ),
  );
};

export const getEntityTitle = (entity: AtlasEntity, language: 'en' | SecondLanguage) => {
  const name = getEntityNames(entity)[language];
  if (!('side' in entity) || !entity.side) return name;

  const sideLabels = entity.kind === 'bone' ? SIDE_LABELS : SIDE_ADVERBS;
  return `${name}, ${sideLabels[language][entity.side]}`;
};
