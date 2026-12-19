import type { AtlasEntity } from '@/features/atlas-content';

import { EntityRow } from './EntityRow';

type EntityGroupProps = { entities: AtlasEntity[]; title: string };

const getSwatch = (entity: AtlasEntity) =>
  entity.kind === 'suture' ? entity.suture.color : undefined;

export const EntityGroup = ({ entities, title }: EntityGroupProps) => (
  <section>
    <h3 className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
      {title}
    </h3>
    <ul>
      {entities.map((entity) => (
        <EntityRow entity={entity} key={entity.id} swatch={getSwatch(entity)} />
      ))}
    </ul>
  </section>
);
