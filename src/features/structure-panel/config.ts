import { BONE_ENTITIES, LANDMARK_ENTITIES, SUTURE_ENTITIES } from '@/features/atlas-content';

export const STRUCTURE_GROUPS = [
  {
    entities: BONE_ENTITIES.filter((entity) => entity.bone.region === 'neurocranium'),
    titleKey: 'neurocranium',
  },
  {
    entities: BONE_ENTITIES.filter((entity) => entity.bone.region === 'viscerocranium'),
    titleKey: 'viscerocranium',
  },
  {
    entities: SUTURE_ENTITIES.filter((entity) => entity.suture.region === 'neurocranium'),
    titleKey: 'suturesCranial',
  },
  {
    entities: SUTURE_ENTITIES.filter((entity) => entity.suture.region === 'viscerocranium'),
    titleKey: 'suturesFacial',
  },
  { entities: LANDMARK_ENTITIES, titleKey: 'landmarks' },
] as const;
