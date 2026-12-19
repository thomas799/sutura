import type { ThreeEvent } from '@react-three/fiber';

import { useAtlasStore } from '@/shared';

import { DRAG_THRESHOLD } from '../config';
import { focusEntity } from '../utils';

export const useMeshPointerHandlers = (id: string) => {
  const select = useAtlasStore((state) => state.select);
  const setHovered = useAtlasStore((state) => state.setHovered);

  const onPointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(id);
  };

  const onPointerOut = () => {
    if (useAtlasStore.getState().hoveredId === id) setHovered(null);
  };

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > DRAG_THRESHOLD) return;
    select(id);
  };

  const onDoubleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    select(id);
    focusEntity(id);
  };

  return { onClick, onDoubleClick, onPointerOut, onPointerOver };
};
