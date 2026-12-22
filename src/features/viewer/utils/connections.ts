import type { AtlasEntity } from '@/features/atlas-content';

const isConnectedTo = (entity: AtlasEntity, other: AtlasEntity) => {
  if (entity.id === other.id) return true;
  if (entity.kind === 'foramen') {
    return other.kind === 'bone' && entity.foramen.bones.includes(other.bone.id);
  }
  if (entity.kind === 'nerve') return entity.nerve.foramina.includes(other.id);
  if (entity.kind === 'vessel') return entity.vessel.foramina.includes(other.id);
  return entity.kind === 'muscle' && entity.muscle.nerve === other.id;
};

export const areConnected = (a: AtlasEntity, b: AtlasEntity) =>
  isConnectedTo(a, b) || isConnectedTo(b, a);
