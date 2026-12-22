import type { ForamenEntity } from '@/features/atlas-content';

import { useForamenPoints } from '../hooks/useForamenPoints';
import { useForamenVisibility } from '../hooks/useForamenVisibility';
import { useSceneObject } from '../hooks/useSceneObject';
import { ForamenPoint } from './ForamenPoint';

type ForamenMarkersProps = { entity: ForamenEntity };

export const ForamenMarkers = ({ entity }: ForamenMarkersProps) => {
  const points = useForamenPoints(entity.id);
  const isVisible = useForamenVisibility(entity);
  const register = useSceneObject(entity.id);

  return (
    <group ref={register} visible={isVisible}>
      {points.map(({ name, position }) => (
        <ForamenPoint entity={entity} isVisible={isVisible} key={name} position={position} />
      ))}
    </group>
  );
};
