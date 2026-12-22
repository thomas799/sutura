import { searchEntities } from '@/features/atlas-content';
import { useUiText } from '@/shared';

import { EntityGroup } from './EntityGroup';

type SearchResultsProps = { query: string };

export const SearchResults = ({ query }: SearchResultsProps) => {
  const text = useUiText();
  const results = searchEntities(query);

  if (!results.length) return <p className="p-3 text-sm text-slate-500">{text.noResults}</p>;

  return <EntityGroup entities={results} isInitiallyOpen title={text.searchResults} />;
};
