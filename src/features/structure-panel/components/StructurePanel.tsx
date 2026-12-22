import { type ChangeEvent, useState } from 'react';

import { filterByLevel } from '@/features/atlas-content';
import { DetailLevelSwitch } from '@/features/detail-level';
import { useAtlasStore, useDetailLevelStore, useUiText } from '@/shared';

import { STRUCTURE_GROUPS } from '../config';
import { EntityGroup } from './EntityGroup';
import { SearchResults } from './SearchResults';
import { TopicTabs } from './TopicTabs';

export const StructurePanel = () => {
  const text = useUiText();
  const topic = useAtlasStore((state) => state.topic);
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);
  const [query, setQuery] = useState('');

  const groups = STRUCTURE_GROUPS[topic]
    .map((group) => ({ ...group, entities: filterByLevel(group.entities, detailLevel) }))
    .filter((group) => group.entities.length > 0);

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const handleTopicOpen = () => setQuery('');

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-white/10 bg-slate-900">
      <div className="flex flex-col gap-2 border-b border-white/10 p-3">
        <DetailLevelSwitch />
        <TopicTabs onOpen={handleTopicOpen} />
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
          groups.map((group, index) => (
            <EntityGroup
              entities={group.entities}
              isInitiallyOpen={index === 0}
              key={group.titleKey}
              title={text[group.titleKey]}
            />
          ))
        )}
      </div>
    </aside>
  );
};
