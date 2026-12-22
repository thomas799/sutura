import { z } from 'zod';

import { DETAIL_LEVELS } from '@/shared';

// The simplest level at which the structure appears. Bones have none: without any of them the skull
// would have a hole.
const levelSchema = z.enum(DETAIL_LEVELS);
const regionSchema = z.enum(['neurocranium', 'viscerocranium']);
const namesSchema = z.object({ en: z.string(), la: z.string(), ru: z.string(), uk: z.string() });
const descriptionSchema = z.object({ ru: z.string(), uk: z.string() });
// Hand-picked literature, e.g. a textbook chapter recommended by a teacher.
const referencesSchema = z
  .array(z.object({ note: z.string().optional(), title: z.string(), url: z.url().optional() }))
  .default([]);

// Side from which the structure is best seen.
const viewSchema = z.enum(['back', 'bottom', 'front', 'inside', 'left']);

export const boneSchema = z.object({
  description: descriptionSchema,
  id: z.string(),
  names: namesSchema,
  neighbours: z.array(z.string()),
  parts: z.array(
    z.object({
      la: z.string().optional(),
      meshId: z.string(),
      side: z.enum(['left', 'right']).optional(),
    }),
  ),
  references: referencesSchema,
  region: regionSchema,
});

export const sutureSchema = z.object({
  bones: z.array(z.string()),
  color: z.string(),
  description: descriptionSchema,
  id: z.string(),
  level: levelSchema,
  names: namesSchema,
  references: referencesSchema,
  region: regionSchema,
});

export const landmarkSchema = z.object({
  bones: z.array(z.string()),
  description: descriptionSchema,
  id: z.string(),
  level: levelSchema,
  names: namesSchema,
  points: z.array(
    z.object({
      la: z.string().optional(),
      pointId: z.string(),
      side: z.enum(['left', 'right']).optional(),
    }),
  ),
  references: referencesSchema,
  sutures: z.array(z.string()),
});

export const foramenSchema = z.object({
  bones: z.array(z.string()),
  description: descriptionSchema,
  id: z.string(),
  level: levelSchema,
  names: namesSchema,
  references: referencesSchema,
  region: z.enum(['base', 'face']),
  view: viewSchema,
});

export const nerveSchema = z.object({
  color: z.string(),
  description: descriptionSchema,
  fibers: z.enum(['mixed', 'motor', 'sensory']),
  foramina: z.array(z.string()),
  id: z.string(),
  level: levelSchema,
  names: namesSchema,
  number: z.string(),
  // Set on the branches of a nerve that have cards of their own.
  parent: z.string().optional(),
  references: referencesSchema,
  view: viewSchema,
});

export const muscleSchema = z.object({
  action: descriptionSchema,
  bones: z.array(z.string()),
  description: descriptionSchema,
  group: z.enum(['facial', 'masticatory']),
  id: z.string(),
  insertion: descriptionSchema,
  level: levelSchema,
  names: namesSchema,
  nerve: z.string(),
  origin: descriptionSchema,
  references: referencesSchema,
  view: viewSchema,
});

export const vesselSchema = z.object({
  description: descriptionSchema,
  foramina: z.array(z.string()),
  group: z.enum(['artery', 'sinus', 'vein']),
  id: z.string(),
  level: levelSchema,
  names: namesSchema,
  references: referencesSchema,
  view: viewSchema,
});

export type AtlasEntity =
  | BoneEntity
  | ForamenEntity
  | LandmarkEntity
  | MuscleEntity
  | NerveEntity
  | SutureEntity
  | VesselEntity;
export type Bone = z.infer<typeof boneSchema>;
export type BoneEntity = { bone: Bone; id: string; kind: 'bone'; latin: string; side?: Side };
export type BonePart = Bone['parts'][number];
export type Foramen = z.infer<typeof foramenSchema>;
export type ForamenEntity = { foramen: Foramen; id: string; kind: 'foramen'; latin: string };
export type Landmark = z.infer<typeof landmarkSchema>;
export type LandmarkEntity = {
  id: string;
  kind: 'landmark';
  landmark: Landmark;
  latin: string;
  side?: Side;
};
export type Muscle = z.infer<typeof muscleSchema>;
export type MuscleEntity = { id: string; kind: 'muscle'; latin: string; muscle: Muscle };
export type Nerve = z.infer<typeof nerveSchema>;
export type NerveEntity = { id: string; kind: 'nerve'; latin: string; nerve: Nerve };
export type Reference = Bone['references'][number];
export type Side = NonNullable<BonePart['side']>;
export type Suture = z.infer<typeof sutureSchema>;
export type SutureEntity = { id: string; kind: 'suture'; latin: string; suture: Suture };
export type Vessel = z.infer<typeof vesselSchema>;
export type VesselEntity = { id: string; kind: 'vessel'; latin: string; vessel: Vessel };
