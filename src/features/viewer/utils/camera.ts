import { CAMERA_VIEWS, type CameraView } from '../config';
import { sceneRegistry } from '../sceneRegistry';

export const setCameraView = (view: CameraView) => {
  const [x, y, z] = CAMERA_VIEWS[view];
  void sceneRegistry.controls?.setLookAt(x, y, z, 0, 0, 0, true);
};

export const focusEntity = (id: string) => {
  const object = sceneRegistry.objects.get(id);
  if (!object) return;
  void sceneRegistry.controls?.fitToBox(object, true, {
    paddingBottom: 0.3,
    paddingLeft: 0.3,
    paddingRight: 0.3,
    paddingTop: 0.3,
  });
};
