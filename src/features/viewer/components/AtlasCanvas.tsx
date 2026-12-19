import { CameraControls } from '@react-three/drei';
import { Canvas, type RootState } from '@react-three/fiber';
import { Suspense } from 'react';

import { useAtlasStore } from '@/shared';

import { CAMERA_VIEWS } from '../config';
import { sceneRegistry } from '../sceneRegistry';
import { SkullModel } from './SkullModel';

const registerControls = (controls: CameraControls | null) => {
  sceneRegistry.controls = controls;
};

const clearSelection = () => useAtlasStore.getState().select(null);

const enableClipping = ({ gl }: RootState) => {
  gl.localClippingEnabled = true;
};

export const AtlasCanvas = () => (
  <Canvas
    camera={{ fov: 35, position: [...CAMERA_VIEWS.front] }}
    gl={{ preserveDrawingBuffer: true }}
    onCreated={enableClipping}
    onPointerMissed={clearSelection}
  >
    <color args={['#1e2430']} attach="background" />
    <hemisphereLight args={['#ffffff', '#4b5563', 1.2]} />
    <directionalLight intensity={1.6} position={[2, 3, 4]} />
    <directionalLight intensity={0.6} position={[-3, -1, -2]} />
    <Suspense fallback={null}>
      <SkullModel />
    </Suspense>
    <CameraControls makeDefault maxDistance={9} minDistance={0.6} ref={registerControls} />
  </Canvas>
);
