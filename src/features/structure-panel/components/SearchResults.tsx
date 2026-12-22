import { filterByLevel, searchEntities } from '@/features/atlas-content';
import { useDetailLevelStore, useUiText } from '@/shared';

import { EntityGroup } from './EntityGroup';

type SearchResultsProps = { query: string };

export const SearchResults = ({ query }: SearchResultsProps) => {
  const text = useUiText();
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);
  const results = filterByLevel(searchEntities(query), detailLevel);

  if (!results.length) return <p className="p-3 text-sm text-slate-500">{text.noResults}</p>;

  return <EntityGroup entities={results} isInitiallyOpen title={text.searchResults} />;
};
