import { useUiText } from '@/shared';

import { LEVEL_OPTIONS } from '../config';
import { DetailLevelOption } from './DetailLevelOption';

export const DetailLevelSwitch = () => {
  const text = useUiText();

  return (
    <div>
      <div className="mb-1 text-xs text-slate-400">{text.level}</div>
      <div aria-label={text.level} className="flex rounded-md bg-slate-800 p-0.5" role="group">
        {LEVEL_OPTIONS.map(({ hintKey, labelKey, level }) => (
          <DetailLevelOption
            hint={text[hintKey]}
            key={level}
            label={text[labelKey]}
            level={level}
          />
        ))}
      </div>
    </div>
  );
};
