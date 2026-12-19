import { ACTIVE_BUTTON_CLASS, BUTTON_CLASS } from '../config';

type ToggleButtonProps = { hint?: string; isActive: boolean; label: string; onClick: () => void };

export const ToggleButton = ({ hint, isActive, label, onClick }: ToggleButtonProps) => (
  <button
    aria-pressed={isActive}
    className={`${BUTTON_CLASS} ${isActive ? ACTIVE_BUTTON_CLASS : ''}`}
    onClick={onClick}
    title={hint}
    type="button"
  >
    {label}
  </button>
);
