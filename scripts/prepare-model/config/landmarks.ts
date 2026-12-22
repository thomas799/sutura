// Landmark point ids must match `pointId` values in src/features/atlas-content/config/landmarks.json.
// A landmark sits where all listed bones come within LANDMARK_CONTACT_DISTANCE of the first one.
export const LANDMARK_BONES: Record<string, string[]> = {
  landmark_asterion_dextrum: ['os_occipitale', 'os_parietale_dextrum', 'os_temporale_dextrum'],
  landmark_asterion_sinistrum: [
    'os_occipitale',
    'os_parietale_sinistrum',
    'os_temporale_sinistrum',
  ],
  landmark_bregma: ['os_frontale', 'os_parietale_dextrum', 'os_parietale_sinistrum'],
  landmark_lambda: ['os_occipitale', 'os_parietale_dextrum', 'os_parietale_sinistrum'],
  landmark_nasion: ['os_frontale', 'os_nasale_dextrum', 'os_nasale_sinistrum'],
  landmark_pterion_dextrum: ['os_sphenoidale', 'os_parietale_dextrum'],
  landmark_pterion_sinistrum: ['os_sphenoidale', 'os_parietale_sinistrum'],
};

export const LANDMARK_CONTACT_DISTANCE = 3;
