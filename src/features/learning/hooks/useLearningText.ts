import { useAtlasStore } from '@/shared';

import { LEARNING_TEXT } from '../config/text';

export const useLearningText = () => LEARNING_TEXT[useAtlasStore((state) => state.secondLanguage)];
