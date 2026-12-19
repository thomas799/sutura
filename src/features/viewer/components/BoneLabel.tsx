import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Vector3 } from 'three';

import type { MeshSource } from '../types';

type BoneLabelProps = { source: MeshSource; text: string };

const toCamera = new Vector3();

// Hides the label while its side of the bone faces away from the camera.
export const BoneLabel = ({ source, text }: BoneLabelProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  useFrame(({ camera }) => {
    if (!ref.current) return;
    toCamera.subVectors(camera.position, source.labelAnchor);
    ref.current.style.visibility = toCamera.dot(source.labelNormal) > 0 ? 'visible' : 'hidden';
  });

  return (
    <Html center position={source.labelAnchor} zIndexRange={[10, 0]}>
      <span
        className="pointer-events-none whitespace-nowrap rounded bg-slate-900/70 px-1.5 py-0.5 text-[11px] text-white"
        ref={ref}
      >
        {text}
      </span>
    </Html>
  );
};
