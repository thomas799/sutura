import type { ThreeEvent } from '@react-three/fiber';

import { useAtlasStore, useDissectionStore } from '@/shared';

import { DRAG_THRESHOLD } from '../config';
import { focusEntity } from '../utils/camera';
import { getSectionPlane, isPointClipped } from '../utils/section';

const isHitClipped = (event: ThreeEvent<MouseEvent | PointerEvent>) => {
  const { section, sectionOffset } = useDissectionStore.getState();
  return isPointClipped(getSectionPlane(section, sectionOffset), event.point);
};

export const useMeshPointerHandlers = (id: string) => {
  const select = useAtlasStore((state) => state.select);
  const setHovered = useAtlasStore((state) => state.setHovered);

  const onPointerOver = (event: ThreeEvent<PointerEvent>) => {
    if (isHitClipped(event)) return;
    event.stopPropagation();
    setHovered(id);
  };

  const onPointerOut = () => {
    if (useAtlasStore.getState().hoveredId === id) setHovered(null);
  };

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    if (isHitClipped(event)) return;
    event.stopPropagation();
    if (event.delta > DRAG_THRESHOLD) return;
    const { pickHandler } = useAtlasStore.getState();
    if (pickHandler) pickHandler(id);
    else select(id);
  };

  const onDoubleClick = (event: ThreeEvent<MouseEvent>) => {
    if (isHitClipped(event)) return;
    event.stopPropagation();
    if (useAtlasStore.getState().pickHandler) return;
    select(id);
    focusEntity(id);
  };

  return { onClick, onDoubleClick, onPointerOut, onPointerOver };
};
