import type { CameraControls } from '@react-three/drei';
import type { Object3D } from 'three';

type SceneRegistry = {
  controls: CameraControls | null;
  objects: Map<string, Object3D>;
  // Waits for a layer that is still loading; the camera moves once its object appears.
  pendingFocusId: null | string;
};

// Imperative handles for code outside the canvas (toolbar, panels) to move the camera.
export const sceneRegistry: SceneRegistry = {
  controls: null,
  objects: new Map(),
  pendingFocusId: null,
};
