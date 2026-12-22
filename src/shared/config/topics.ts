import type { Layer, Topic } from '../types';

type TopicPreset = { isSeeThrough: boolean; layers: Layer[] };

// Layers that lie inside the skull and cannot be seen through solid bones.
export const INNER_LAYERS: Layer[] = ['nerves', 'vessels'];

// What the scene shows when the reader opens a topic. Nerves and vessels run inside the skull.
export const TOPIC_PRESETS: Record<Topic, TopicPreset> = {
  muscles: { isSeeThrough: false, layers: ['bones', 'muscles'] },
  nerves: { isSeeThrough: true, layers: ['bones', 'foramina', 'nerves'] },
  skull: { isSeeThrough: false, layers: ['bones', 'landmarks', 'sutures'] },
  vessels: { isSeeThrough: true, layers: ['bones', 'vessels'] },
};
