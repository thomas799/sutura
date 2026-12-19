import { BONE_ENTITIES, SUTURE_ENTITIES } from '@/features/atlas-content';

export const STRUCTURE_GROUPS = [
  {
    entities: BONE_ENTITIES.filter((entity) => entity.bone.region === 'neurocranium'),
    titleKey: 'neurocranium',
  },
  {
    entities: BONE_ENTITIES.filter((entity) => entity.bone.region === 'viscerocranium'),
    titleKey: 'viscerocranium',
  },
  { entities: SUTURE_ENTITIES, titleKey: 'sutures' },
] as const;
