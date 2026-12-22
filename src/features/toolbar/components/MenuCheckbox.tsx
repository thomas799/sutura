type MenuCheckboxProps = { isChecked: boolean; label: string; onChange: () => void };

export const MenuCheckbox = ({ isChecked, label, onChange }: MenuCheckboxProps) => (
  <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-200 hover:bg-white/5">
    <input
      checked={isChecked}
      className="size-4 accent-blue-500"
      onChange={onChange}
      type="checkbox"
    />
    {label}
  </label>
);
