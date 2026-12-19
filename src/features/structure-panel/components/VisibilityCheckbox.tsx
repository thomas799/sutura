import { type ChangeEvent } from 'react';

type VisibilityCheckboxProps = {
  isChecked: boolean;
  isIndeterminate?: boolean;
  label: string;
  onChange: (isChecked: boolean) => void;
};

export const VisibilityCheckbox = ({
  isChecked,
  isIndeterminate = false,
  label,
  onChange,
}: VisibilityCheckboxProps) => {
  const syncIndeterminate = (input: HTMLInputElement | null) => {
    if (input) input.indeterminate = isIndeterminate;
  };
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.checked);

  return (
    <input
      aria-label={label}
      checked={isChecked}
      className="size-4 shrink-0 cursor-pointer accent-blue-500"
      onChange={handleChange}
      ref={syncIndeterminate}
      title={label}
      type="checkbox"
    />
  );
};
