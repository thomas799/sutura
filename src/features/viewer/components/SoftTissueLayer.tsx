import type { SoftTissueEntity } from '../types';

import { useModelSources } from '../hooks/useModelSources';
import { SoftTissueMesh } from './SoftTissueMesh';

type SoftTissueLayerProps = { entities: SoftTissueEntity[]; url: string };

export const SoftTissueLayer = ({ entities, url }: SoftTissueLayerProps) => {
  const sources = useModelSources(url);

  return entities.map((entity) => {
    const source = sources.get(entity.id);
    return source && <SoftTissueMesh entity={entity} key={entity.id} source={source} />;
  });
};
