import { focusEntity } from '@/features/viewer';
import { useAtlasStore, useUiText } from '@/shared';

type EntityActionsProps = { id: string };

const BUTTON_CLASS =
  'rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700';

export const EntityActions = ({ id }: EntityActionsProps) => {
  const text = useUiText();
  const isolate = useAtlasStore((state) => state.isolate);
  const hide = useAtlasStore((state) => state.hide);

  const handleIsolate = () => {
    isolate(id);
    focusEntity(id);
  };
  const handleHide = () => hide(id);
  const handleFocus = () => focusEntity(id);

  return (
    <div className="flex flex-wrap gap-2">
      <button className={BUTTON_CLASS} onClick={handleIsolate} type="button">
        {text.isolate}
      </button>
      <button className={BUTTON_CLASS} onClick={handleHide} type="button">
        {text.hide}
      </button>
      <button className={BUTTON_CLASS} onClick={handleFocus} type="button">
        {text.focus}
      </button>
    </div>
  );
};
