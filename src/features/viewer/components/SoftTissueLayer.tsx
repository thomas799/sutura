import { filterByLevel } from '@/features/atlas-content';
import { useDetailLevelStore } from '@/shared';

import type { SoftTissueEntity } from '../types';

import { useModelSources } from '../hooks/useModelSources';
import { SoftTissueMesh } from './SoftTissueMesh';

type SoftTissueLayerProps = { entities: SoftTissueEntity[]; url: string };

export const SoftTissueLayer = ({ entities, url }: SoftTissueLayerProps) => {
  const sources = useModelSources(url);
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);

  return filterByLevel(entities, detailLevel).map((entity) => {
    const source = sources.get(entity.id);
    return source && <SoftTissueMesh entity={entity} key={entity.id} source={source} />;
  });
};
