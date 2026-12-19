import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Vector3 } from 'three';

import { useDissectionStore } from '@/shared';

import type { MeshSource } from '../types';

import { useExplodedPosition } from '../hooks/useExplodedPosition';
import { getSectionPlane, isPointClipped } from '../utils/section';

type BoneLabelProps = { source: MeshSource; text: string };

const toCamera = new Vector3();

// Hides the label while its side of the bone faces away from the camera or is cut off.
export const BoneLabel = ({ source, text }: BoneLabelProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const position = useExplodedPosition(source.labelAnchor, source);

  useFrame(({ camera }) => {
    if (!ref.current) return;
    const { section, sectionOffset } = useDissectionStore.getState();
    toCamera.subVectors(camera.position, position);
    const isVisible =
      toCamera.dot(source.labelNormal) > 0 &&
      !isPointClipped(getSectionPlane(section, sectionOffset), position);
    ref.current.style.visibility = isVisible ? 'visible' : 'hidden';
  });

  return (
    <Html center position={position} zIndexRange={[10, 0]}>
      <span
        className="pointer-events-none whitespace-nowrap rounded bg-slate-900/70 px-1.5 py-0.5 text-[11px] text-white"
        ref={ref}
      >
        {text}
      </span>
    </Html>
  );
};
