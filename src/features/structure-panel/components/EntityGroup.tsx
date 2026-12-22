import { useState } from 'react';

import type { AtlasEntity } from '@/features/atlas-content';

import { useAtlasStore, useUiText } from '@/shared';

import { EntityRow } from './EntityRow';
import { VisibilityCheckbox } from './VisibilityCheckbox';

type EntityGroupProps = { entities: AtlasEntity[]; isInitiallyOpen: boolean; title: string };

const getSwatch = (entity: AtlasEntity) => {
  if (entity.kind === 'suture') return entity.suture.color;
  return entity.kind === 'nerve' ? entity.nerve.color : undefined;
};

export const EntityGroup = ({ entities, isInitiallyOpen, title }: EntityGroupProps) => {
  const text = useUiText();
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  const hiddenCount = useAtlasStore(
    (state) => entities.filter((entity) => state.hiddenIds[entity.id]).length,
  );
  const setManyHidden = useAtlasStore((state) => state.setManyHidden);

  const handleToggle = () => setIsOpen(!isOpen);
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
        <button
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 items-center gap-2 text-left uppercase tracking-wide hover:text-slate-200"
          onClick={handleToggle}
          type="button"
        >
          <span className="min-w-0 flex-1">{title}</span>
          <span className="font-normal text-slate-500">{entities.length}</span>
          <span aria-hidden className={isOpen ? 'rotate-90' : ''}>
            ›
          </span>
        </button>
      </h3>
      {isOpen && (
        <ul>
          {entities.map((entity) => (
            <EntityRow entity={entity} key={entity.id} swatch={getSwatch(entity)} />
          ))}
        </ul>
      )}
    </section>
  );
};
