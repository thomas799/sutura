import { getEntity, getEntityPlacement, isEntityAvailable } from '@/features/atlas-content';
import {
  type DetailLevel,
  type Layer,
  type Topic,
  useAtlasStore,
  useDetailLevelStore,
  useDissectionStore,
} from '@/shared';

import { BONE_DETAIL_LAYERS } from '../config';
import { focusEntity } from './camera';

// Soft tissue has nowhere to be on an exploded skull, so a new topic starts with it assembled.
export const openTopic = (topic: Topic) => {
  useDissectionStore.getState().setExplode(0);
  useAtlasStore.getState().setTopic(topic);
};

// A structure must not stay selected or isolated once its layer is off.
export const switchLayer = (layer: Layer) => {
  // Everything but the bones and their names is hidden while the skull is apart.
  if (layer !== 'labels') useDissectionStore.getState().setExplode(0);

  const keepOutside = (id: null | string) => {
    const entity = id ? getEntity(id) : undefined;
    const entityLayer = entity && getEntityPlacement(entity).layer;
    const isGone =
      !entityLayer ||
      entityLayer === layer ||
      (layer === 'bones' && BONE_DETAIL_LAYERS.includes(entityLayer));
    return isGone ? null : id;
  };
  const { layers, toggleLayer } = useAtlasStore.getState();
  if (layers[layer]) {
    useAtlasStore.setState(({ isolatedId, selectedId }) => ({
      hoveredId: null,
      isolatedId: keepOutside(isolatedId),
      selectedId: keepOutside(selectedId),
    }));
  }
  toggleLayer(layer);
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
  // Sutures, points and openings are drawn on the bones and disappear with them.
  if (BONE_DETAIL_LAYERS.includes(layer) && !useAtlasStore.getState().layers.bones) {
    toggleLayer('bones');
  }
  if (isolatedId && isolatedId !== id) useAtlasStore.setState({ isolatedId: null });
  show(id);
  select(id);
  focusEntity(id);
};
