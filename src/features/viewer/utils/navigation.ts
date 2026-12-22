import { getEntity, getEntityPlacement, isEntityAvailable } from '@/features/atlas-content';
import {
  type DetailLevel,
  type ScenePreset,
  type Topic,
  useAtlasStore,
  useDetailLevelStore,
  useDissectionStore,
} from '@/shared';

import { focusEntity } from './camera';

// Soft tissue has nowhere to be on an exploded skull, so a new topic starts with it assembled.
export const openTopic = (topic: Topic, preset?: ScenePreset) => {
  useDissectionStore.getState().setExplode(0);
  useAtlasStore.getState().setTopic(topic, preset);
};

// Whatever the new level leaves out must not stay selected or isolated.
export const changeDetailLevel = (detailLevel: DetailLevel) => {
  const keepAvailable = (id: null | string) => {
    const entity = id ? getEntity(id) : undefined;
    return entity && isEntityAvailable(entity, detailLevel) ? entity.id : null;
  };

  useAtlasStore.setState(({ isolatedId, selectedId }) => ({
    hoveredId: null,
    isolatedId: keepAvailable(isolatedId),
    selectedId: keepAvailable(selectedId),
  }));
  useDetailLevelStore.getState().setDetailLevel(detailLevel);
};

// Selects a structure from anywhere in the interface and makes sure it is actually on screen.
export const openEntity = (id: string) => {
  const entity = getEntity(id);
  if (!entity) return;

  const { layer, topic } = getEntityPlacement(entity);
  const { isolatedId, layers, select, show, toggleLayer } = useAtlasStore.getState();

  if (!layers[layer]) {
    if (topic) openTopic(topic);
    else toggleLayer(layer);
  }
  if (isolatedId && isolatedId !== id) useAtlasStore.setState({ isolatedId: null });
  show(id);
  select(id);
  focusEntity(id);
};
