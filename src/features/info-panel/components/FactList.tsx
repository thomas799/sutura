import type { AtlasEntity } from '@/features/atlas-content';

import { useAtlasStore, useUiText } from '@/shared';

import { getEntityFacts } from '../utils';

type FactListProps = { entity: AtlasEntity };

export const FactList = ({ entity }: FactListProps) => {
  const text = useUiText();
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const facts = getEntityFacts(entity, secondLanguage);

  if (!facts.length) return null;

  return (
    <dl className="space-y-2 text-sm">
      {facts.map((fact) => (
        <div key={fact.titleKey}>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {text[fact.titleKey]}
          </dt>
          <dd className="text-slate-200">{'value' in fact ? fact.value : text[fact.textKey]}</dd>
        </div>
      ))}
    </dl>
  );
};
