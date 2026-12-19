import { useMemo } from 'react';

import { useDissectionStore } from '@/shared';

import { getSectionPlane } from '../utils/section';

export const useSectionPlanes = () => {
  const section = useDissectionStore((state) => state.section);
  const offset = useDissectionStore((state) => state.sectionOffset);

  return useMemo(() => {
    const plane = getSectionPlane(section, offset);
    return plane ? [plane] : [];
  }, [section, offset]);
};
