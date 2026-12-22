import { switchLayer } from '@/features/viewer';
import { type Layer, useAtlasStore } from '@/shared';

type FilterCheckboxProps = { label: string; layer: Layer };

export const FilterCheckbox = ({ label, layer }: FilterCheckboxProps) => {
  const isChecked = useAtlasStore((state) => state.layers[layer]);

  const handleChange = () => switchLayer(layer);

  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-slate-200 hover:bg-white/10">
      <input
        checked={isChecked}
        className="size-4 accent-blue-500"
        onChange={handleChange}
        type="checkbox"
      />
      {label}
    </label>
  );
};
