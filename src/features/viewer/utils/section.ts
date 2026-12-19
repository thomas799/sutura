import { Plane, Vector3 } from 'three';

import type { SectionMode } from '@/shared';

import { SECTION_AXES, SKULL_HALF_EXTENT } from '../config';

export const getSectionPlane = (section: SectionMode, offset: number) => {
  if (section === 'none') return null;

  const { axis } = SECTION_AXES[section];
  const normal = new Vector3();
  normal[axis] = -1;
  return new Plane(normal, offset * SKULL_HALF_EXTENT[axis]);
};

// Raycasts ignore clipping, so hits on the removed side of the plane are filtered by hand.
export const isPointClipped = (plane: null | Plane, point: Vector3) =>
  plane !== null && plane.distanceToPoint(point) < 0;
