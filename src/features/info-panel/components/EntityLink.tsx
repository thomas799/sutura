import { getEntity, getEntityTitle } from '@/features/atlas-content';
import { focusEntity } from '@/features/viewer';
import { useAtlasStore } from '@/shared';

type EntityLinkProps = { id: string };

export const EntityLink = ({ id }: EntityLinkProps) => {
  const select = useAtlasStore((state) => state.select);
  const show = useAtlasStore((state) => state.show);
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const entity = getEntity(id);

  if (!entity) return null;

  const handleClick = () => {
    show(id);
    select(id);
    focusEntity(id);
  };

  return (
    <button
      className="rounded-full bg-slate-800 px-2.5 py-1 text-left text-xs text-slate-200 hover:bg-slate-700"
      onClick={handleClick}
      title={getEntityTitle(entity, secondLanguage)}
      type="button"
    >
      {entity.latin}
    </button>
  );
};
