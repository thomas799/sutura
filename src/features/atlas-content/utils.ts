import type { SecondLanguage } from '@/shared';

import bonesJson from './config/bones.json';
import { SIDE_LABELS } from './config/sideLabels';
import suturesJson from './config/sutures.json';
import {
  type AtlasEntity,
  type Bone,
  type BoneEntity,
  boneSchema,
  type Side,
  type Suture,
  type SutureEntity,
  sutureSchema,
} from './types';

export const BONES: Bone[] = boneSchema.array().parse(bonesJson);
export const SUTURES: Suture[] = sutureSchema.array().parse(suturesJson);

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

const ENTITY_BY_ID = new Map<string, AtlasEntity>(
  [...BONE_ENTITIES, ...SUTURE_ENTITIES].map((entity) => [entity.id, entity]),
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

export const getEntityNames = (entity: AtlasEntity) =>
  entity.kind === 'bone' ? entity.bone.names : entity.suture.names;

export const getEntityReferences = (entity: AtlasEntity) =>
  entity.kind === 'bone' ? entity.bone.references : entity.suture.references;

export const getEntityDescription = (entity: AtlasEntity, language: SecondLanguage) =>
  (entity.kind === 'bone' ? entity.bone.description : entity.suture.description)[language];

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
  return entity.kind === 'bone' && entity.side
    ? `${name}, ${SIDE_LABELS[language][entity.side]}`
    : name;
};
