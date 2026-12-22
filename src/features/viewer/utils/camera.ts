import { Box3, MathUtils, PerspectiveCamera, Vector3 } from 'three';

import { getEntity, getEntityView } from '@/features/atlas-content';

import { CAMERA_VIEWS, type CameraView, FOCUS_MARGIN, FOCUS_MIN_SIZE } from '../config';
import { sceneRegistry } from '../sceneRegistry';

export const setCameraView = (view: CameraView) => {
  const [x, y, z] = CAMERA_VIEWS[view];
  sceneRegistry.pendingFocusId = null;
  void sceneRegistry.controls?.setLookAt(x, y, z, 0, 0, 0, true);
};

const fitFromView = (box: Box3, view: CameraView) => {
  const { controls } = sceneRegistry;
  if (!(controls?.camera instanceof PerspectiveCamera)) return;

  const target = box.getCenter(new Vector3());
  const size = Math.max(...box.getSize(new Vector3()).toArray()) * FOCUS_MARGIN;
  const distance = size / 2 / Math.tan(MathUtils.degToRad(controls.camera.fov / 2));
  const position = new Vector3(...CAMERA_VIEWS[view]).setLength(distance).add(target);
  void controls.setLookAt(...position.toArray(), ...target.toArray(), true);
};

export const focusEntity = (id: string) => {
  const object = sceneRegistry.objects.get(id);
  sceneRegistry.pendingFocusId = object ? null : id;
  if (!object) return;
  // Small targets such as landmarks get a box big enough to keep the surroundings in view.
  const box = new Box3().setFromObject(object);
  const size = box.getSize(new Vector3());
  box.expandByVector(
    size.subScalar(FOCUS_MIN_SIZE).negate().max(new Vector3()).multiplyScalar(0.5),
  );

  const entity = getEntity(id);
  const view = entity && getEntityView(entity);
  if (view) {
    fitFromView(box, view);
    return;
  }
  void sceneRegistry.controls?.fitToBox(box, true, {
    paddingBottom: 0.3,
    paddingLeft: 0.3,
    paddingRight: 0.3,
    paddingTop: 0.3,
  });
};
