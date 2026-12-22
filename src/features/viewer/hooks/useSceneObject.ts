import { useCallback } from 'react';
import { type Object3D } from 'three';

import { sceneRegistry } from '../sceneRegistry';
import { focusEntity } from '../utils/camera';

// Returns a ref callback that makes the object reachable by its entity id. It must stay stable:
// a new callback on every render would unregister and register the object again.
export const useSceneObject = (id: string) =>
  useCallback(
    (object: null | Object3D) => {
      if (!object) {
        sceneRegistry.objects.delete(id);
        return;
      }
      sceneRegistry.objects.set(id, object);
      if (sceneRegistry.pendingFocusId === id) focusEntity(id);
    },
    [id],
  );
