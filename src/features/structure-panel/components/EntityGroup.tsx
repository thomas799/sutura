import type { AtlasEntity } from '@/features/atlas-content';

import { useAtlasStore, useUiText } from '@/shared';

import { EntityRow } from './EntityRow';
import { VisibilityCheckbox } from './VisibilityCheckbox';

type EntityGroupProps = { entities: AtlasEntity[]; title: string };

const getSwatch = (entity: AtlasEntity) =>
  entity.kind === 'suture' ? entity.suture.color : undefined;

export const EntityGroup = ({ entities, title }: EntityGroupProps) => {
  const text = useUiText();
  const hiddenCount = useAtlasStore(
    (state) => entities.filter((entity) => state.hiddenIds[entity.id]).length,
  );
  const setManyHidden = useAtlasStore((state) => state.setManyHidden);

  const handleVisibilityChange = (isVisible: boolean) =>
    setManyHidden(
      entities.map((entity) => entity.id),
      !isVisible,
    );

  return (
    <section>
      <h3 className="flex items-center gap-2 px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        <VisibilityCheckbox
          isChecked={hiddenCount === 0}
          isIndeterminate={hiddenCount > 0 && hiddenCount < entities.length}
          label={hiddenCount === 0 ? text.hide : text.show}
          onChange={handleVisibilityChange}
        />
        {title}
      </h3>
      <ul>
        {entities.map((entity) => (
          <EntityRow entity={entity} key={entity.id} swatch={getSwatch(entity)} />
        ))}
      </ul>
    </section>
  );
};
