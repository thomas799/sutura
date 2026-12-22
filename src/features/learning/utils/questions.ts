import type { DetailLevel } from '@/shared';

import {
  type AtlasEntity,
  filterByLevel,
  FORAMEN_ENTITIES,
  getContentId,
  getEntityNames,
  NERVE_ENTITIES,
  SUTURE_ENTITIES,
  type SutureEntity,
} from '@/features/atlas-content';

import type { Question, QuestionMode, QuestionOption, RoundSettings } from '../types';

import { OPTION_COUNT, ROUND_LENGTH } from '../config/rounds';
import { getPool, getRelatedForamina, getSutureBonesLabel } from './pool';
import { shuffle } from './random';

const toNameOption = (entity: AtlasEntity): QuestionOption => ({
  id: getContentId(entity),
  label: getEntityNames(entity).la,
});

const getBranchIds = (contentId: string) =>
  NERVE_ENTITIES.filter((entity) => entity.nerve.parent === contentId).map((entity) => entity.id);

const getParentId = (entity: AtlasEntity) =>
  entity.kind === 'nerve' ? entity.nerve.parent : undefined;

const mixOptions = (right: QuestionOption, wrong: QuestionOption[]) => {
  const byLabel = new Map(wrong.map((option) => [option.label, option]));
  byLabel.delete(right.label);
  return shuffle([right, ...shuffle([...byLabel.values()]).slice(0, OPTION_COUNT - 1)]);
};

// Wrong names come from the same kind of structure. A nerve and its own branch are never offered
// together: both would be right.
const buildNameOptions = (entity: AtlasEntity, pool: AtlasEntity[]) => {
  const contentId = getContentId(entity);
  const excluded = [getParentId(entity), ...getBranchIds(contentId)];
  const wrong = pool.filter(
    (other) => other.kind === entity.kind && !excluded.includes(getContentId(other)),
  );
  return mixOptions(toNameOption(entity), wrong.map(toNameOption));
};

const buildForamenOptions = (entity: AtlasEntity, detailLevel: DetailLevel) => {
  const related = getRelatedForamina(entity, detailLevel);
  const [right] = related;
  const wrong = filterByLevel(FORAMEN_ENTITIES, detailLevel).filter(
    (foramen) => !related.includes(foramen),
  );
  return { options: mixOptions(toNameOption(right), wrong.map(toNameOption)), rightId: right.id };
};

const toBonesOption = ({ id, suture }: SutureEntity): QuestionOption => ({
  id,
  label: getSutureBonesLabel(suture.bones),
});

const buildRelation = (entity: AtlasEntity, pool: AtlasEntity[], detailLevel: DetailLevel) => {
  if (entity.kind === 'muscle') {
    return { options: buildNameOptions(entity, pool), rightId: entity.id };
  }
  if (entity.kind === 'suture') {
    const options = mixOptions(
      toBonesOption(entity),
      filterByLevel(SUTURE_ENTITIES, detailLevel).map(toBonesOption),
    );
    return { options, rightId: entity.id };
  }
  return buildForamenOptions(entity, detailLevel);
};

const buildQuestion = (
  entity: AtlasEntity,
  mode: QuestionMode,
  pool: AtlasEntity[],
  detailLevel: DetailLevel,
): Question => {
  const contentId = getContentId(entity);
  const base = { contentId, entityId: entity.id };

  switch (mode) {
    case 'cards':
      return { ...base, acceptedIds: [contentId], options: [] };
    case 'find':
      return { ...base, acceptedIds: [contentId, ...getBranchIds(contentId)], options: [] };
    case 'name':
      return { ...base, acceptedIds: [contentId], options: buildNameOptions(entity, pool) };
    case 'relation': {
      const { options, rightId } = buildRelation(entity, pool, detailLevel);
      return { ...base, acceptedIds: [rightId], options };
    }
  }
};

// Takes the least known structures first; `onlyIds` limits the round to past mistakes.
export const buildRound = (
  { mode, topic }: RoundSettings,
  detailLevel: DetailLevel,
  levels: Record<string, number>,
  onlyIds?: string[],
) => {
  const pool = getPool(topic, mode, detailLevel);
  const byContent = new Map(shuffle(pool).map((entity) => [getContentId(entity), entity]));
  const levelOf = (entity: AtlasEntity) => levels[getContentId(entity)] ?? 0;

  return shuffle([...byContent.values()])
    .filter((entity) => !onlyIds || onlyIds.includes(getContentId(entity)))
    .sort((a, b) => levelOf(a) - levelOf(b))
    .slice(0, ROUND_LENGTH)
    .map((entity) => buildQuestion(entity, mode, pool, detailLevel));
};
