import type { Topic } from '@/shared';

import type { Localized, QuestionMode } from '../types';

export const PROGRESS_STORAGE_KEY = 'sutura:progress';

export const ROUND_LENGTH = 10;
export const OPTION_COUNT = 4;

// A structure moves up a level on every right answer and back to zero on a mistake.
export const MAX_LEVEL = 3;
export const LEARNED_LEVEL = 2;

export const TOPIC_OPTIONS: { title: Localized; topic: Topic }[] = [
  { title: { ru: 'Кости и швы', uk: 'Кістки та шви' }, topic: 'skull' },
  { title: { ru: 'Нервы и отверстия', uk: 'Нерви й отвори' }, topic: 'nerves' },
  { title: { ru: 'Мышцы', uk: 'М’язи' }, topic: 'muscles' },
  { title: { ru: 'Сосуды', uk: 'Судини' }, topic: 'vessels' },
];

export const MODE_OPTIONS: { hint: Localized; mode: QuestionMode; title: Localized }[] = [
  {
    hint: {
      ru: 'Листайте и вспоминайте перевод и описание',
      uk: 'Гортайте й пригадуйте переклад та опис',
    },
    mode: 'cards',
    title: { ru: 'Карточки', uk: 'Картки' },
  },
  {
    hint: {
      ru: 'Часть выделена, выберите её название из четырёх',
      uk: 'Частину виділено, оберіть її назву з чотирьох',
    },
    mode: 'name',
    title: { ru: 'Назови', uk: 'Назви' },
  },
  {
    hint: {
      ru: 'Дано название, нажмите на нужную часть модели',
      uk: 'Дано назву, натисніть на потрібну частину моделі',
    },
    mode: 'find',
    title: { ru: 'Найди', uk: 'Знайди' },
  },
  {
    hint: {
      ru: 'Что через что проходит, что соединяет и что делает',
      uk: 'Що крізь що проходить, що з’єднує і що робить',
    },
    mode: 'relation',
    title: { ru: 'Связи', uk: 'Зв’язки' },
  },
];

export const RELATION_PROMPTS: Record<Topic, Localized> = {
  muscles: { ru: 'Какая мышца это делает?', uk: 'Який м’яз це робить?' },
  nerves: { ru: 'Через что проходит этот нерв?', uk: 'Крізь що проходить цей нерв?' },
  skull: { ru: 'Какие кости соединяет этот шов?', uk: 'Які кістки з’єднує цей шов?' },
  vessels: { ru: 'Через что проходит этот сосуд?', uk: 'Крізь що проходить ця судина?' },
};
