import type { SoftTissueEntity } from '../types';

import { MUSCLE_COLORS, VESSEL_COLORS } from '../config';

export const getSoftTissueColor = (entity: SoftTissueEntity) => {
  switch (entity.kind) {
    case 'muscle':
      return MUSCLE_COLORS[entity.muscle.group];
    case 'nerve':
      return entity.nerve.color;
    case 'vessel':
      return VESSEL_COLORS[entity.vessel.group];
  }
};
