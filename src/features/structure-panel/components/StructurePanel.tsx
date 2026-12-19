import { type ChangeEvent, useState } from 'react';

import { useUiText } from '@/shared';

import { STRUCTURE_GROUPS } from '../config';
import { EntityGroup } from './EntityGroup';
import { SearchResults } from './SearchResults';

export const StructurePanel = () => {
  const text = useUiText();
  const [query, setQuery] = useState('');

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-white/10 bg-slate-900">
      <div className="border-b border-white/10 p-3">
        <input
          className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
          id="structure-search"
          onChange={handleQueryChange}
          placeholder={text.search}
          type="search"
          value={query}
        />
      </div>
      <div className="flex-1 overflow-y-auto px-1 pb-3">
        {query ? (
          <SearchResults query={query} />
        ) : (
          STRUCTURE_GROUPS.map((group) => (
            <EntityGroup
              entities={group.entities}
              key={group.titleKey}
              title={text[group.titleKey]}
            />
          ))
        )}
      </div>
    </aside>
  );
};
