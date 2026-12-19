import { z } from 'zod';

const namesSchema = z.object({ en: z.string(), la: z.string(), ru: z.string(), uk: z.string() });
const descriptionSchema = z.object({ ru: z.string(), uk: z.string() });
// Hand-picked literature, e.g. a textbook chapter recommended by a teacher.
const referencesSchema = z
  .array(z.object({ note: z.string().optional(), title: z.string(), url: z.url().optional() }))
  .default([]);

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
  region: z.enum(['neurocranium', 'viscerocranium']),
});

export const sutureSchema = z.object({
  bones: z.array(z.string()),
  color: z.string(),
  description: descriptionSchema,
  id: z.string(),
  names: namesSchema,
  references: referencesSchema,
});

export type AtlasEntity = BoneEntity | SutureEntity;
export type Bone = z.infer<typeof boneSchema>;
export type BoneEntity = { bone: Bone; id: string; kind: 'bone'; latin: string; side?: Side };
export type BonePart = Bone['parts'][number];

export type Reference = Bone['references'][number];
export type Side = NonNullable<BonePart['side']>;
export type Suture = z.infer<typeof sutureSchema>;
export type SutureEntity = { id: string; kind: 'suture'; latin: string; suture: Suture };
