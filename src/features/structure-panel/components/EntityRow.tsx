import { type AtlasEntity, getEntityTitle } from '@/features/atlas-content';
import { focusEntity } from '@/features/viewer';
import { useAtlasStore, useUiText } from '@/shared';

import { VisibilityCheckbox } from './VisibilityCheckbox';

type EntityRowProps = { entity: AtlasEntity; swatch?: string };

export const EntityRow = ({ entity, swatch }: EntityRowProps) => {
  const text = useUiText();
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const isSelected = useAtlasStore((state) => state.selectedId === entity.id);
  const isHidden = useAtlasStore((state) => Boolean(state.hiddenIds[entity.id]));
  const select = useAtlasStore((state) => state.select);
  const setHovered = useAtlasStore((state) => state.setHovered);
  const hide = useAtlasStore((state) => state.hide);
  const show = useAtlasStore((state) => state.show);

  const handleSelect = () => {
    if (isHidden) show(entity.id);
    select(entity.id);
    focusEntity(entity.id);
  };

  const handleVisibilityChange = (isVisible: boolean) =>
    isVisible ? show(entity.id) : hide(entity.id);
  const handleEnter = () => setHovered(entity.id);
  const handleLeave = () => setHovered(null);

  return (
    <li
      className={`flex items-center gap-2 rounded px-2 py-1 ${isSelected ? 'bg-blue-600/30' : 'hover:bg-white/5'}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <VisibilityCheckbox
        isChecked={!isHidden}
        label={isHidden ? text.show : text.hide}
        onChange={handleVisibilityChange}
      />
      {swatch && <span className="size-2.5 shrink-0 rounded-full" style={{ background: swatch }} />}
      <button className="min-w-0 flex-1 text-left" onClick={handleSelect} type="button">
        <div className={`truncate text-sm ${isHidden ? 'text-slate-500' : 'text-slate-100'}`}>
          {entity.latin}
        </div>
        <div className="truncate text-xs text-slate-400">
          {getEntityTitle(entity, secondLanguage)}
        </div>
      </button>
    </li>
  );
};
