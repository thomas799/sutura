import { Suspense } from 'react';

import { MUSCLE_ENTITIES, NERVE_ENTITIES, VESSEL_ENTITIES } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import { MUSCLES_MODEL_URL, NERVES_MODEL_URL, VESSELS_MODEL_URL } from '../config';
import { SoftTissueLayer } from './SoftTissueLayer';

// Each model is downloaded only when its layer is first turned on.
export const SoftTissueLayers = () => {
  const layers = useAtlasStore((state) => state.layers);

  return (
    <>
      <Suspense fallback={null}>
        {layers.muscles && <SoftTissueLayer entities={MUSCLE_ENTITIES} url={MUSCLES_MODEL_URL} />}
      </Suspense>
      <Suspense fallback={null}>
        {layers.nerves && <SoftTissueLayer entities={NERVE_ENTITIES} url={NERVES_MODEL_URL} />}
      </Suspense>
      <Suspense fallback={null}>
        {layers.vessels && <SoftTissueLayer entities={VESSEL_ENTITIES} url={VESSELS_MODEL_URL} />}
      </Suspense>
    </>
  );
};
