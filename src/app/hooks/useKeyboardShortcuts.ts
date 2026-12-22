import { useEffect } from 'react';

import { focusEntity } from '@/features/viewer';
import { useAtlasStore } from '@/shared';

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

const handleKeyDown = (event: KeyboardEvent) => {
  if (isTyping(event.target) || event.metaKey || event.ctrlKey) return;

  const { hide, isolate, pickHandler, select, selectedId, showAll } = useAtlasStore.getState();

  // During a quiz these keys would hide or reveal the answer.
  if (pickHandler) return;

  switch (event.key.toLowerCase()) {
    case '/':
      event.preventDefault();
      document.getElementById('structure-search')?.focus();
      break;
    case 'a':
      showAll();
      break;
    case 'escape':
      select(null);
      break;
    case 'f':
      if (selectedId) focusEntity(selectedId);
      break;
    case 'h':
      if (selectedId) hide(selectedId);
      break;
    case 'i':
      if (selectedId) isolate(selectedId);
      break;
  }
};

export const useKeyboardShortcuts = () => {
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
};
