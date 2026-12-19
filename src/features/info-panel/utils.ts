import {
  type BoneEntity,
  getSuturesOfBone,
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
