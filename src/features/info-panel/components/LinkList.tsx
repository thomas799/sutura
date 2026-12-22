import { getEntity, isEntityAvailable } from '@/features/atlas-content';
import { useDetailLevelStore } from '@/shared';

import { EntityLink } from './EntityLink';

type LinkListProps = { ids: string[]; title: string };

export const LinkList = ({ ids, title }: LinkListProps) => {
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);
  const availableIds = ids.filter((id) => {
    const entity = getEntity(id);
    return entity && isEntityAvailable(entity, detailLevel);
  });

  if (!availableIds.length) return null;

  return (
    <section>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {availableIds.map((id) => (
          <EntityLink id={id} key={id} />
        ))}
      </div>
    </section>
  );
};
