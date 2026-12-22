type ActionButtonProps = { isPrimary?: boolean; label: string; onClick: () => void };

export const ActionButton = ({ isPrimary = false, label, onClick }: ActionButtonProps) => (
  <button
    className={`w-full rounded-md px-3 py-2.5 text-sm font-medium text-white ${isPrimary ? 'bg-blue-600 hover:bg-blue-500' : 'bg-slate-800 hover:bg-slate-700'}`}
    onClick={onClick}
    type="button"
  >
    {label}
  </button>
);
