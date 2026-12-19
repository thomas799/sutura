type HelpStepProps = { icon: string; text: string };

export const HelpStep = ({ icon, text }: HelpStepProps) => (
  <li className="flex gap-3 text-sm leading-relaxed text-slate-200">
    <span aria-hidden className="text-lg leading-6">
      {icon}
    </span>
    {text}
  </li>
);
