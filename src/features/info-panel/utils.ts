import type { SecondLanguage, UiTextKey } from '@/shared';

import {
  type AtlasEntity,
  type BoneEntity,
  FORAMEN_ENTITIES,
  getBone,
  getSuturesOfBone,
  LANDMARK_ENTITIES,
  type LandmarkEntity,
  MUSCLE_ENTITIES,
  NERVE_ENTITIES,
  resolveBoneMeshId,
  type SutureEntity,
  VESSEL_ENTITIES,
} from '@/features/atlas-content';

import { FIBER_TEXT_KEYS } from './config';

type EntityFact =
  { textKey: UiTextKey; titleKey: UiTextKey } | { titleKey: UiTextKey; value: string };
type EntityRelation = { ids: string[]; titleKey: UiTextKey };

const isDefined = (id: string | undefined): id is string => Boolean(id);

// A paired bone that borders its twin (parietal, maxilla, ...) links to the opposite side.
const getBoneNeighbourIds = ({ bone, side }: BoneEntity) =>
  bone.neighbours
    .map((boneId) =>
      boneId === bone.id
        ? resolveBoneMeshId(boneId, side === 'left' ? 'right' : 'left')
        : resolveBoneMeshId(boneId, side),
    )
    .filter(isDefined);

const getBoneSutureIds = ({ bone }: BoneEntity) =>
  getSuturesOfBone(bone.id).map((suture) => suture.id);

const getSutureBoneIds = ({ suture }: SutureEntity) =>
  suture.bones.map((boneId) => resolveBoneMeshId(boneId, 'right')).filter(isDefined);

const getBoneLandmarkIds = ({ bone, side }: BoneEntity) =>
  LANDMARK_ENTITIES.filter(
    (entity) =>
      entity.landmark.bones.includes(bone.id) && (!side || !entity.side || entity.side === side),
  ).map((entity) => entity.id);

// A midline landmark touches both halves of a paired bone, a lateral one only its own side.
const getLandmarkBoneIds = ({ landmark, side }: LandmarkEntity) =>
  landmark.bones.flatMap((boneId) =>
    side
      ? [resolveBoneMeshId(boneId, side)].filter(isDefined)
      : (getBone(boneId)?.parts.map((part) => part.meshId) ?? []),
  );

const getLandmarkSutureIds = ({ landmark }: LandmarkEntity) => landmark.sutures;

const getBonePartIds = (boneIds: string[]) =>
  boneIds.map((boneId) => resolveBoneMeshId(boneId, 'left')).filter(isDefined);

const getBoneForamenIds = ({ bone }: BoneEntity) =>
  FORAMEN_ENTITIES.filter((entity) => entity.foramen.bones.includes(bone.id)).map(({ id }) => id);

const getBoneMuscleIds = ({ bone }: BoneEntity) =>
  MUSCLE_ENTITIES.filter((entity) => entity.muscle.bones.includes(bone.id)).map(({ id }) => id);

const getForamenNerveIds = (foramenId: string) =>
  NERVE_ENTITIES.filter((entity) => entity.nerve.foramina.includes(foramenId)).map(({ id }) => id);

const getForamenVesselIds = (foramenId: string) =>
  VESSEL_ENTITIES.filter((entity) => entity.vessel.foramina.includes(foramenId)).map(
    ({ id }) => id,
  );

const getNerveMuscleIds = (nerveId: string) =>
  MUSCLE_ENTITIES.filter((entity) => entity.muscle.nerve === nerveId).map(({ id }) => id);

export const getEntityRelations = (entity: AtlasEntity): EntityRelation[] => {
  switch (entity.kind) {
    case 'bone':
      return [
        { ids: getBoneNeighbourIds(entity), titleKey: 'neighbours' },
        { ids: getBoneForamenIds(entity), titleKey: 'foramina' },
        { ids: getBoneMuscleIds(entity), titleKey: 'musclesOnBone' },
        { ids: getBoneSutureIds(entity), titleKey: 'sutures' },
        { ids: getBoneLandmarkIds(entity), titleKey: 'landmarks' },
      ];
    case 'foramen':
      return [
        { ids: getForamenNerveIds(entity.id), titleKey: 'transmitsNerves' },
        { ids: getForamenVesselIds(entity.id), titleKey: 'transmitsVessels' },
        { ids: getBonePartIds(entity.foramen.bones), titleKey: 'foramenBones' },
      ];
    case 'landmark':
      return [
        { ids: getLandmarkBoneIds(entity), titleKey: 'landmarkBones' },
        { ids: getLandmarkSutureIds(entity), titleKey: 'sutures' },
      ];
    case 'muscle':
      return [
        { ids: [entity.muscle.nerve], titleKey: 'innervatedBy' },
        { ids: getBonePartIds(entity.muscle.bones), titleKey: 'muscleBones' },
      ];
    case 'nerve':
      return [
        { ids: entity.nerve.foramina, titleKey: 'passesThrough' },
        { ids: getNerveMuscleIds(entity.id), titleKey: 'innervates' },
      ];
    case 'suture':
      return [{ ids: getSutureBoneIds(entity), titleKey: 'sutureBones' }];
    case 'vessel':
      return [{ ids: entity.vessel.foramina, titleKey: 'passesThrough' }];
  }
};

export const getEntityFacts = (entity: AtlasEntity, language: SecondLanguage): EntityFact[] => {
  if (entity.kind === 'muscle') {
    return [
      { titleKey: 'action', value: entity.muscle.action[language] },
      { titleKey: 'origin', value: entity.muscle.origin[language] },
      { titleKey: 'insertion', value: entity.muscle.insertion[language] },
    ];
  }
  if (entity.kind === 'nerve') {
    return [{ textKey: FIBER_TEXT_KEYS[entity.nerve.fibers], titleKey: 'fibers' }];
  }
  return [];
};
