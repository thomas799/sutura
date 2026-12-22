import type { Layer, Topic } from '../types';

type TopicPreset = { isSeeThrough: boolean; layers: Layer[] };

// What the scene shows when the reader opens a topic. Nerves and vessels run inside the skull.
export const TOPIC_PRESETS: Record<Topic, TopicPreset> = {
  muscles: { isSeeThrough: false, layers: ['muscles'] },
  nerves: { isSeeThrough: true, layers: ['foramina', 'nerves'] },
  skull: { isSeeThrough: false, layers: ['landmarks', 'sutures'] },
  vessels: { isSeeThrough: true, layers: ['vessels'] },
};
