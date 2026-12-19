import { type AtlasEntity, getEntityNames, getEntityReferences } from '@/features/atlas-content';
import { useAtlasStore, useUiText } from '@/shared';

import { SOURCE_LINKS } from '../config';

type SourceListProps = { entity: AtlasEntity };

const LINK_CLASS = 'text-blue-300 underline-offset-2 hover:underline';

export const SourceList = ({ entity }: SourceListProps) => {
  const text = useUiText();
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const names = getEntityNames(entity);
  const sourceNames = { en: names.en, secondLanguage, translated: names[secondLanguage] };

  return (
    <section>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {text.sources}
      </h4>
      <ul className="space-y-1 text-sm">
        {getEntityReferences(entity).map((reference) => (
          <li className="text-slate-200" key={reference.title}>
            {reference.url ? (
              <a className={LINK_CLASS} href={reference.url} rel="noreferrer" target="_blank">
                {reference.title}
              </a>
            ) : (
              reference.title
            )}
            {reference.note && <span className="text-slate-400"> — {reference.note}</span>}
          </li>
        ))}
        {SOURCE_LINKS.map((link) => (
          <li key={link.label(sourceNames)}>
            <a
              className={LINK_CLASS}
              href={link.build(sourceNames)}
              rel="noreferrer"
              target="_blank"
            >
              {link.label(sourceNames)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
