import { getEntity, getEntityPlacement } from '@/features/atlas-content';
import { type Topic, useAtlasStore, useDissectionStore } from '@/shared';

import { focusEntity } from './camera';

// Soft tissue has nowhere to be on an exploded skull, so a new topic starts with it assembled.
export const openTopic = (topic: Topic) => {
  useDissectionStore.getState().setExplode(0);
  useAtlasStore.getState().setTopic(topic);
};

// Selects a structure from anywhere in the interface and makes sure it is actually on screen.
export const openEntity = (id: string) => {
  const entity = getEntity(id);
  if (!entity) return;

  const placement = getEntityPlacement(entity);
  const { isolatedId, layers, select, show } = useAtlasStore.getState();

  if (placement && !layers[placement.layer]) openTopic(placement.topic);
  if (isolatedId && isolatedId !== id) useAtlasStore.setState({ isolatedId: null });
  show(id);
  select(id);
  focusEntity(id);
};
