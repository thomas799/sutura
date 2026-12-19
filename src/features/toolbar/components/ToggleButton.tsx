import { ACTIVE_BUTTON_CLASS, BUTTON_CLASS } from '../config';

type ToggleButtonProps = { isActive: boolean; label: string; onClick: () => void };

export const ToggleButton = ({ isActive, label, onClick }: ToggleButtonProps) => (
  <button
    aria-pressed={isActive}
    className={`${BUTTON_CLASS} ${isActive ? ACTIVE_BUTTON_CLASS : ''}`}
    onClick={onClick}
    type="button"
  >
    {label}
  </button>
);
