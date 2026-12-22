import { getEntity } from '@/features/atlas-content';
import { useAtlasStore } from '@/shared';

import type { Question } from '../types';

import { RELATION_PROMPTS } from '../config/rounds';
import { useLearningStore } from '../hooks/useLearningStore';
import { useLearningText } from '../hooks/useLearningText';

type QuestionPromptProps = { question: Question };

const TITLE_CLASS = 'mt-1 text-xl font-semibold text-white';

export const QuestionPrompt = ({ question }: QuestionPromptProps) => {
  const text = useLearningText();
  const language = useAtlasStore((state) => state.secondLanguage);
  const { mode, topic } = useLearningStore((state) => state.settings);
  const entity = getEntity(question.entityId);

  if (!entity) return null;

  switch (mode) {
    case 'cards':
      return <h3 className={TITLE_CLASS}>{entity.latin}</h3>;
    case 'find':
      return (
        <div>
          <p className="text-sm text-slate-300">{text.findPrompt}</p>
          <h3 className={TITLE_CLASS}>{entity.latin}</h3>
        </div>
      );
    case 'name':
      return <p className="text-base text-white">{text.namePrompt}</p>;
    case 'relation':
      return (
        <div>
          <p className="text-sm text-slate-300">{RELATION_PROMPTS[topic][language]}</p>
          <h3 className={TITLE_CLASS}>
            {entity.kind === 'muscle' ? entity.muscle.action[language] : entity.latin}
          </h3>
        </div>
      );
  }
};
