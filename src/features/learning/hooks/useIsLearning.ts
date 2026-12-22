import { useLearningStore } from './useLearningStore';

export const useIsLearning = () => useLearningStore((state) => state.screen !== 'closed');
