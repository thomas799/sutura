import { type CameraView, setCameraView } from '@/features/viewer';

import { BUTTON_CLASS } from '../config';

type ViewButtonProps = { label: string; view: CameraView };

export const ViewButton = ({ label, view }: ViewButtonProps) => {
  const handleClick = () => setCameraView(view);

  return (
    <button className={BUTTON_CLASS} onClick={handleClick} type="button">
      {label}
    </button>
  );
};
