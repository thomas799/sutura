import type { Topic, UiTextKey } from '@/shared';

import {
  type AtlasEntity,
  BONE_ENTITIES,
  FORAMEN_ENTITIES,
  LANDMARK_ENTITIES,
  MUSCLE_ENTITIES,
  NERVE_ENTITIES,
  SUTURE_ENTITIES,
  VESSEL_ENTITIES,
} from '@/features/atlas-content';

type StructureGroup = { entities: AtlasEntity[]; titleKey: UiTextKey };

export const TOPIC_TABS: { labelKey: UiTextKey; topic: Topic }[] = [
  { labelKey: 'topicSkull', topic: 'skull' },
  { labelKey: 'topicNerves', topic: 'nerves' },
  { labelKey: 'topicMuscles', topic: 'muscles' },
  { labelKey: 'topicVessels', topic: 'vessels' },
];

export const STRUCTURE_GROUPS: Record<Topic, StructureGroup[]> = {
  muscles: [
    {
      entities: MUSCLE_ENTITIES.filter((entity) => entity.muscle.group === 'masticatory'),
      titleKey: 'masticatoryMuscles',
    },
    {
      entities: MUSCLE_ENTITIES.filter((entity) => entity.muscle.group === 'facial'),
      titleKey: 'facialMuscles',
    },
  ],
  nerves: [
    { entities: NERVE_ENTITIES, titleKey: 'cranialNerves' },
    {
      entities: FORAMEN_ENTITIES.filter((entity) => entity.foramen.region === 'base'),
      titleKey: 'foraminaBase',
    },
    {
      entities: FORAMEN_ENTITIES.filter((entity) => entity.foramen.region === 'face'),
      titleKey: 'foraminaFace',
    },
  ],
  skull: [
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
  ],
  vessels: [
    {
      entities: VESSEL_ENTITIES.filter((entity) => entity.vessel.group === 'artery'),
      titleKey: 'arteries',
    },
    {
      entities: VESSEL_ENTITIES.filter((entity) => entity.vessel.group === 'vein'),
      titleKey: 'veins',
    },
    {
      entities: VESSEL_ENTITIES.filter((entity) => entity.vessel.group === 'sinus'),
      titleKey: 'sinuses',
    },
  ],
};
