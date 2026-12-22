import { DissectionPanel } from '@/features/dissection-panel';
import { HelpOverlay } from '@/features/help';
import { InfoPanel } from '@/features/info-panel';
import { LearningPanel, useIsLearning } from '@/features/learning';
import { FilterBar } from '@/features/scene-filters';
import { StructurePanel } from '@/features/structure-panel';
import { Toolbar } from '@/features/toolbar';
import { AtlasCanvas, HoverTooltip } from '@/features/viewer';

import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

export const App = () => {
  useKeyboardShortcuts();
  const isLearning = useIsLearning();

  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
      <Toolbar />
      <div className="flex min-h-0 flex-1">
        {isLearning ? <LearningPanel /> : <StructurePanel />}
        <main className="relative min-w-0 flex-1">
          <AtlasCanvas />
          {!isLearning && <FilterBar />}
          <DissectionPanel />
          <HelpOverlay />
        </main>
        {!isLearning && <InfoPanel />}
      </div>
      <HoverTooltip />
    </div>
  );
};
