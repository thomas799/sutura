import { DissectionPanel } from '@/features/dissection-panel';
import { HelpOverlay } from '@/features/help';
import { InfoPanel } from '@/features/info-panel';
import { StructurePanel } from '@/features/structure-panel';
import { Toolbar } from '@/features/toolbar';
import { AtlasCanvas, HoverTooltip } from '@/features/viewer';

import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

export const App = () => {
  useKeyboardShortcuts();

  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
      <Toolbar />
      <div className="flex min-h-0 flex-1">
        <StructurePanel />
        <main className="relative min-w-0 flex-1">
          <AtlasCanvas />
          <DissectionPanel />
          <HelpOverlay />
        </main>
        <InfoPanel />
      </div>
      <HoverTooltip />
    </div>
  );
};
