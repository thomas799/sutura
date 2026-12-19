import { UI_TEXT } from '../config/uiText';
import { useAtlasStore } from '../store/useAtlasStore';

export const useUiText = () => UI_TEXT[useAtlasStore((state) => state.secondLanguage)];
