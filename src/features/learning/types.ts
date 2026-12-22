import type { SecondLanguage, Topic } from '@/shared';

export type Answer = { givenId: string; isCorrect: boolean };

export type LearningScreen = 'closed' | 'question' | 'result' | 'setup';

export type Localized = Record<SecondLanguage, string>;

export type Question = {
  // Everything that counts as right: a nerve, for example, may also be answered with its branch.
  acceptedIds: string[];
  contentId: string;
  // The concrete part shown on the model, e.g. the left bone of a pair.
  entityId: string;
  options: QuestionOption[];
};

export type QuestionMode = 'cards' | 'find' | 'name' | 'relation';

export type QuestionOption = { id: string; label: string };

export type RoundSettings = { mode: QuestionMode; topic: Topic };
