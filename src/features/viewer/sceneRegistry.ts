import type { CameraControls } from '@react-three/drei';
import type { Object3D } from 'three';

// Imperative handles for code outside the canvas (toolbar, panels) to move the camera.
export const sceneRegistry: { controls: CameraControls | null; objects: Map<string, Object3D> } = {
  controls: null,
  objects: new Map(),
};
