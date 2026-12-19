import {
  getEntity,
  getEntityDescription,
  getEntityNames,
  getEntityTitle,
} from '@/features/atlas-content';
import { useAtlasStore, useUiText } from '@/shared';

import {
  getBoneLandmarkIds,
  getBoneNeighbourIds,
  getBoneSutureIds,
  getLandmarkBoneIds,
  getLandmarkSutureIds,
  getSutureBoneIds,
} from '../utils';
import { EntityActions } from './EntityActions';
import { LinkList } from './LinkList';
import { SourceList } from './SourceList';

export const InfoPanel = () => {
  const text = useUiText();
  const selectedId = useAtlasStore((state) => state.selectedId);
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const select = useAtlasStore((state) => state.select);
  const entity = selectedId ? getEntity(selectedId) : undefined;

  if (!entity) return null;

  const handleClose = () => select(null);

  return (
    <aside className="flex w-80 shrink-0 flex-col gap-4 overflow-y-auto border-l border-white/10 bg-slate-900 p-4">
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold text-white">{entity.latin}</h2>
          <p className="text-sm text-slate-300">{getEntityTitle(entity, secondLanguage)}</p>
          <p className="text-xs text-slate-500">{getEntityTitle(entity, 'en')}</p>
        </div>
        <button
          aria-label={text.close}
          className="rounded p-1 text-slate-400 hover:text-white"
          onClick={handleClose}
          type="button"
        >
          ✕
        </button>
      </header>
      {entity.kind === 'bone' && (
        <p className="text-xs uppercase tracking-wide text-slate-400">
          {text[entity.bone.region]} · {getEntityNames(entity).la}
        </p>
      )}
      <p className="text-sm leading-relaxed text-slate-200">
        {getEntityDescription(entity, secondLanguage)}
      </p>
      {entity.kind === 'bone' && (
        <>
          <LinkList ids={getBoneNeighbourIds(entity)} title={text.neighbours} />
          <LinkList ids={getBoneSutureIds(entity)} title={text.sutures} />
          <LinkList ids={getBoneLandmarkIds(entity)} title={text.landmarks} />
        </>
      )}
      {entity.kind === 'suture' && (
        <LinkList ids={getSutureBoneIds(entity)} title={text.sutureBones} />
      )}
      {entity.kind === 'landmark' && (
        <>
          <LinkList ids={getLandmarkBoneIds(entity)} title={text.landmarkBones} />
          <LinkList ids={getLandmarkSutureIds(entity)} title={text.sutures} />
        </>
      )}
      <EntityActions id={entity.id} />
      <SourceList entity={entity} />
    </aside>
  );
};
