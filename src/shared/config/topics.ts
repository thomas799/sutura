import type { ScenePreset, Topic } from '../types';

// What the scene shows when the reader opens a topic. Nerves and vessels run inside the skull.
export const TOPIC_PRESETS: Record<Topic, ScenePreset> = {
  muscles: { isSeeThrough: false, layers: ['bones', 'muscles'] },
  nerves: { isSeeThrough: true, layers: ['bones', 'foramina', 'nerves'] },
  skull: { isSeeThrough: false, layers: ['bones', 'landmarks', 'sutures'] },
  vessels: { isSeeThrough: true, layers: ['bones', 'vessels'] },
};
