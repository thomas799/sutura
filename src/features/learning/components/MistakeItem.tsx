import { getEntity, getEntityNames } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

type MistakeItemProps = { entityId: string };

export const MistakeItem = ({ entityId }: MistakeItemProps) => {
  const language = useAtlasStore((state) => state.secondLanguage);
  const entity = getEntity(entityId);

  return (
    entity && (
      <li className="rounded-md bg-slate-800/60 px-3 py-2">
        <div className="text-sm text-white">{entity.latin}</div>
        <div className="text-xs text-slate-400">{getEntityNames(entity)[language]}</div>
      </li>
    )
  );
};
