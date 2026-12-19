import { Box3, Vector3 } from 'three';

import { CAMERA_VIEWS, type CameraView, FOCUS_MIN_SIZE } from '../config';
import { sceneRegistry } from '../sceneRegistry';

export const setCameraView = (view: CameraView) => {
  const [x, y, z] = CAMERA_VIEWS[view];
  void sceneRegistry.controls?.setLookAt(x, y, z, 0, 0, 0, true);
};

export const focusEntity = (id: string) => {
  const object = sceneRegistry.objects.get(id);
  if (!object) return;
  // Small targets such as landmarks get a box big enough to keep the surroundings in view.
  const box = new Box3().setFromObject(object);
  const size = box.getSize(new Vector3());
  box.expandByVector(
    size.subScalar(FOCUS_MIN_SIZE).negate().max(new Vector3()).multiplyScalar(0.5),
  );
  void sceneRegistry.controls?.fitToBox(box, true, {
    paddingBottom: 0.3,
    paddingLeft: 0.3,
    paddingRight: 0.3,
    paddingTop: 0.3,
  });
};
