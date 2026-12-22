import { create } from 'zustand';

import { useDetailLevelStore } from '@/shared';

import type { Answer, LearningScreen, Question, RoundSettings } from '../types';

import { buildRound } from '../utils/questions';
import { prepareScene, releaseScene, revealAnswer, showQuestion } from '../utils/scene';
import { useProgressStore } from './useProgressStore';

type LearningActions = {
  answer: (givenId: string) => void;
  close: () => void;
  next: () => void;
  open: () => void;
  setSettings: (settings: Partial<RoundSettings>) => void;
  start: (onlyIds?: string[]) => void;
};

type LearningState = {
  answered: Answer | null;
  index: number;
  mistakeIds: string[];
  questions: Question[];
  screen: LearningScreen;
  settings: RoundSettings;
};

export const useLearningStore = create<LearningActions & LearningState>()((set, get) => ({
  answer: (givenId) => {
    const { answered, index, mistakeIds, questions } = get();
    const question = questions[index];
    if (answered) return;

    const isCorrect = question.acceptedIds.includes(givenId);
    useProgressStore.getState().record(question.contentId, isCorrect);
    revealAnswer(question);
    set({
      answered: { givenId, isCorrect },
      mistakeIds: isCorrect ? mistakeIds : [...mistakeIds, question.contentId],
    });
  },
  answered: null,
  close: () => {
    releaseScene();
    set({ screen: 'closed' });
  },
  index: 0,
  mistakeIds: [],
  next: () => {
    const { answer, index, questions, settings } = get();
    if (index + 1 >= questions.length) {
      releaseScene();
      set({ screen: 'result' });
      return;
    }
    set({ answered: null, index: index + 1 });
    showQuestion(questions[index + 1], settings.mode, answer);
  },
  open: () => {
    releaseScene();
    set({ screen: 'setup' });
  },
  questions: [],
  screen: 'closed',
  setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
  settings: { mode: 'name', topic: 'skull' },
  start: (onlyIds) => {
    const { answer, settings } = get();
    const questions = buildRound(
      settings,
      useDetailLevelStore.getState().detailLevel,
      useProgressStore.getState().levels,
      onlyIds,
    );
    prepareScene(settings.topic);
    set({ answered: null, index: 0, mistakeIds: [], questions, screen: 'question' });
    showQuestion(questions[0], settings.mode, answer);
  },
}));
