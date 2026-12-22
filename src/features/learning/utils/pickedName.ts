import {
  BONE_ENTITIES,
  getContentId,
  getEntity,
  getEntityNames,
  LANDMARK_ENTITIES,
} from '@/features/atlas-content';

// Clicks are stored by content id, which for paired bones and landmarks is not an entity id.
export const getPickedName = (contentId: string) => {
  const entity =
    getEntity(contentId) ??
    [...BONE_ENTITIES, ...LANDMARK_ENTITIES].find((other) => getContentId(other) === contentId);
  return entity && getEntityNames(entity).la;
};
