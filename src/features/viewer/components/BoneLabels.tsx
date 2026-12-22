import { BONE_ENTITIES } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import type { MeshSource } from '../types';

import { BoneLabel } from './BoneLabel';

type BoneLabelsProps = { sources: Map<string, MeshSource> };

export const BoneLabels = ({ sources }: BoneLabelsProps) => {
  const isEnabled = useAtlasStore(
    (state) => state.layers.bones && state.layers.labels && !state.pickHandler,
  );
  const hiddenIds = useAtlasStore((state) => state.hiddenIds);
  const isolatedId = useAtlasStore((state) => state.isolatedId);

  if (!isEnabled) return null;

  return BONE_ENTITIES.filter(
    (entity) => !hiddenIds[entity.id] && (!isolatedId || isolatedId === entity.id),
  ).map((entity) => {
    const source = sources.get(entity.id);
    return source && <BoneLabel key={entity.id} source={source} text={entity.latin} />;
  });
};
