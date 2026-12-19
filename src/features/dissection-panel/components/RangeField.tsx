import type { ChangeEvent } from 'react';

type RangeFieldProps = {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  value: number;
};

export const RangeField = ({ label, max, min, onChange, value }: RangeFieldProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange(Number(event.target.value));

  return (
    <label className="flex flex-col gap-1 text-xs text-slate-300">
      {label}
      <input
        className="accent-blue-500"
        max={max}
        min={min}
        onChange={handleChange}
        step={0.01}
        type="range"
        value={value}
      />
    </label>
  );
};
