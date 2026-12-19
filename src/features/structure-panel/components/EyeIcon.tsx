type EyeIconProps = { isCrossed: boolean };

export const EyeIcon = ({ isCrossed }: EyeIconProps) => (
  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {isCrossed && <path d="M3 3l18 18" />}
  </svg>
);
