import { useState } from 'react';

import { isLayerAvailable } from '@/features/atlas-content';
import { useAtlasStore, useDetailLevelStore, useUiText } from '@/shared';

import { ACTIVE_BUTTON_CLASS, BUTTON_CLASS, LAYER_OPTIONS } from '../config';
import { LayerOption } from './LayerOption';
import { MenuCheckbox } from './MenuCheckbox';

export const LayersMenu = () => {
  const text = useUiText();
  const [isOpen, setIsOpen] = useState(false);
  const hasBones = useAtlasStore((state) => state.layers.bones);
  const isStudyColored = useAtlasStore((state) => state.colorMode === 'study');
  const detailLevel = useDetailLevelStore((state) => state.detailLevel);
  const setColorMode = useAtlasStore((state) => state.setColorMode);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);
  const handleToggleColor = () => setColorMode(isStudyColored ? 'natural' : 'study');

  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        className={`${BUTTON_CLASS} disabled:opacity-40 ${isOpen ? ACTIVE_BUTTON_CLASS : ''}`}
        disabled={!hasBones}
        onClick={handleToggle}
        title={text.hintLayers}
        type="button"
      >
        {text.layers} ▾
      </button>
      {isOpen && (
        <>
          <button
            aria-label={text.close}
            className="fixed inset-0 z-30 cursor-default"
            onClick={handleClose}
            type="button"
          />
          <div className="absolute left-0 top-full z-40 mt-2 flex w-60 flex-col rounded-lg border border-white/10 bg-slate-900 p-2 shadow-xl">
            {LAYER_OPTIONS.filter(({ layer }) => isLayerAvailable(layer, detailLevel)).map(
              ({ labelKey, layer }) => (
                <LayerOption key={layer} label={text[labelKey]} layer={layer} />
              ),
            )}
            <MenuCheckbox
              isChecked={isStudyColored}
              label={text.colorStudy}
              onChange={handleToggleColor}
            />
          </div>
        </>
      )}
    </div>
  );
};
