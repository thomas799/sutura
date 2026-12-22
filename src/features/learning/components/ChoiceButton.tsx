type ChoiceButtonProps = {
  hint: string;
  isActive: boolean;
  onClick: () => void;
  title: string;
};

export const ChoiceButton = ({ hint, isActive, onClick, title }: ChoiceButtonProps) => (
  <button
    aria-pressed={isActive}
    className={`rounded-md border px-3 py-2 text-left ${isActive ? 'border-blue-500 bg-blue-600/25' : 'border-transparent bg-slate-800 hover:bg-slate-700'}`}
    onClick={onClick}
    type="button"
  >
    <div className="text-sm font-medium text-white">{title}</div>
    <div className="text-xs text-slate-400">{hint}</div>
  </button>
);
