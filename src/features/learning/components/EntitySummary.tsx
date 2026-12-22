import { getEntity, getEntityDescription, getEntityNames } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

type EntitySummaryProps = { entityId: string };

export const EntitySummary = ({ entityId }: EntitySummaryProps) => {
  const language = useAtlasStore((state) => state.secondLanguage);
  const entity = getEntity(entityId);

  if (!entity) return null;

  const names = getEntityNames(entity);

  return (
    <div className="rounded-md bg-slate-800/60 p-3">
      <div className="text-sm font-semibold text-white">{entity.latin}</div>
      <div className="text-sm text-slate-300">{names[language]}</div>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {getEntityDescription(entity, language)}
      </p>
    </div>
  );
};
