import { type Layer, useAtlasStore, useDissectionStore } from '@/shared';

import { MenuCheckbox } from './MenuCheckbox';

type LayerOptionProps = { label: string; layer: Layer };

export const LayerOption = ({ label, layer }: LayerOptionProps) => {
  const isActive = useAtlasStore((state) => state.layers[layer]);
  const toggleLayer = useAtlasStore((state) => state.toggleLayer);

  const setExplode = useDissectionStore((state) => state.setExplode);

  const handleChange = () => {
    // Everything but bones is hidden while the skull is apart, so without them the scene would be empty.
    if (layer === 'bones') setExplode(0);
    toggleLayer(layer);
  };

  return <MenuCheckbox isChecked={isActive} label={label} onChange={handleChange} />;
};
