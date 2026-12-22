import { useEffect, useRef } from 'react';

import { getEntity, getEntityTitle } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

const OFFSET = 14;

// Follows the cursor through a ref so pointer movement does not re-render React.
export const HoverTooltip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const hoveredId = useAtlasStore((state) => (state.pickHandler ? null : state.hoveredId));
  const secondLanguage = useAtlasStore((state) => state.secondLanguage);
  const entity = hoveredId ? getEntity(hoveredId) : undefined;

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${event.clientX + OFFSET}px, ${event.clientY + OFFSET}px)`;
      }
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-20" ref={ref}>
      {entity && (
        <div className="rounded-md bg-slate-950/90 px-2.5 py-1.5 shadow-lg">
          <div className="text-sm font-semibold text-white">{entity.latin}</div>
          <div className="text-xs text-slate-300">{getEntityTitle(entity, secondLanguage)}</div>
        </div>
      )}
    </div>
  );
};
