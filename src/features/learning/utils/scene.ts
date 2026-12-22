import { getContentId, getEntity } from '@/features/atlas-content';
import { openEntity, openTopic, setCameraView } from '@/features/viewer';
import { type Topic, useAtlasStore, useDissectionStore } from '@/shared';

import type { Question, QuestionMode } from '../types';

const ignorePick = () => undefined;

export const prepareScene = (topic: Topic) => {
  useDissectionStore.getState().setSection('none');
  useAtlasStore.getState().showAll();
  openTopic(topic);
  // Deep muscles would otherwise be unreachable behind the bones.
  if (topic === 'muscles') useAtlasStore.setState({ isSeeThrough: true });
};

export const showQuestion = (
  question: Question,
  mode: QuestionMode,
  onPick: (contentId: string) => void,
) => {
  const atlas = useAtlasStore.getState();
  const handlePick = (id: string) => {
    const entity = getEntity(id);
    if (entity) onPick(getContentId(entity));
  };
  atlas.setPickHandler(mode === 'find' ? handlePick : ignorePick);

  // The action of a muscle is the question itself, so pointing at the muscle would give it away.
  const isHidden = mode === 'find' || (mode === 'relation' && atlas.topic === 'muscles');
  if (isHidden) {
    atlas.select(null);
    setCameraView('front');
  } else {
    openEntity(question.entityId);
  }
};

export const revealAnswer = (question: Question) => {
  useAtlasStore.getState().setPickHandler(ignorePick);
  openEntity(question.entityId);
};

export const releaseScene = () => {
  const { select, setPickHandler, topic } = useAtlasStore.getState();
  setPickHandler(null);
  select(null);
  openTopic(topic);
};
