import { switchLayer } from '@/features/viewer';
import { type Layer, useAtlasStore } from '@/shared';

import { MenuCheckbox } from './MenuCheckbox';

type LayerOptionProps = { label: string; layer: Layer };

export const LayerOption = ({ label, layer }: LayerOptionProps) => {
  const isActive = useAtlasStore((state) => state.layers[layer]);

  const handleChange = () => switchLayer(layer);

  return <MenuCheckbox isChecked={isActive} label={label} onChange={handleChange} />;
};
