import {
  type BoneEntity,
  getBone,
  getSuturesOfBone,
  LANDMARK_ENTITIES,
  type LandmarkEntity,
  resolveBoneMeshId,
  type SutureEntity,
} from '@/features/atlas-content';

const isDefined = (id: string | undefined): id is string => Boolean(id);

// A paired bone that borders its twin (parietal, maxilla, ...) links to the opposite side.
export const getBoneNeighbourIds = ({ bone, side }: BoneEntity) =>
  bone.neighbours
    .map((boneId) =>
      boneId === bone.id
        ? resolveBoneMeshId(boneId, side === 'left' ? 'right' : 'left')
        : resolveBoneMeshId(boneId, side),
    )
    .filter(isDefined);

export const getBoneSutureIds = ({ bone }: BoneEntity) =>
  getSuturesOfBone(bone.id).map((suture) => suture.id);

export const getSutureBoneIds = ({ suture }: SutureEntity) =>
  suture.bones.map((boneId) => resolveBoneMeshId(boneId, 'right')).filter(isDefined);

export const getBoneLandmarkIds = ({ bone, side }: BoneEntity) =>
  LANDMARK_ENTITIES.filter(
    (entity) =>
      entity.landmark.bones.includes(bone.id) && (!side || !entity.side || entity.side === side),
  ).map((entity) => entity.id);

// A midline landmark touches both halves of a paired bone, a lateral one only its own side.
export const getLandmarkBoneIds = ({ landmark, side }: LandmarkEntity) =>
  landmark.bones.flatMap((boneId) =>
    side
      ? [resolveBoneMeshId(boneId, side)].filter(isDefined)
      : (getBone(boneId)?.parts.map((part) => part.meshId) ?? []),
  );

export const getLandmarkSutureIds = ({ landmark }: LandmarkEntity) => landmark.sutures;
