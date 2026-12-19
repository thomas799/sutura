export const SOURCE_COMMIT = '2c83c698788cff57f6317bddcf712e7acfbea7d8';
export const SOURCE_URL = `https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/${SOURCE_COMMIT}/assets/BodyParts3D_data/stl`;

export const CACHE_DIR = '.cache/bodyparts3d';
export const OUTPUT_FILE = 'public/models/skull.glb';

// Mesh ids must match `meshId` values in src/features/atlas-content/config/bones.json.
export const BONE_MESHES: Record<string, number> = {
  concha_nasalis_inferior_dextra: 54737,
  concha_nasalis_inferior_sinistra: 54738,
  mandibula: 52748,
  maxilla_dextra: 53649,
  maxilla_sinistra: 53650,
  os_ethmoidale: 52740,
  os_frontale: 52734,
  os_lacrimale_dextrum: 53645,
  os_lacrimale_sinistrum: 53646,
  os_nasale_dextrum: 53647,
  os_nasale_sinistrum: 53648,
  os_occipitale: 52735,
  os_palatinum_dextrum: 53655,
  os_palatinum_sinistrum: 53656,
  os_parietale_dextrum: 52788,
  os_parietale_sinistrum: 52789,
  os_sphenoidale: 52736,
  os_temporale_dextrum: 52738,
  os_temporale_sinistrum: 52739,
  os_zygomaticum_dextrum: 52892,
  os_zygomaticum_sinistrum: 52893,
  vomer: 9710,
};

// Suture ids must match `id` values in src/features/atlas-content/config/sutures.json.
export const SUTURE_BONE_PAIRS: Record<string, [string, string][]> = {
  sutura_coronalis: [
    ['os_frontale', 'os_parietale_dextrum'],
    ['os_frontale', 'os_parietale_sinistrum'],
  ],
  sutura_frontomaxillaris: [
    ['os_frontale', 'maxilla_dextra'],
    ['os_frontale', 'maxilla_sinistra'],
  ],
  sutura_frontonasalis: [
    ['os_frontale', 'os_nasale_dextrum'],
    ['os_frontale', 'os_nasale_sinistrum'],
  ],
  sutura_frontozygomatica: [
    ['os_frontale', 'os_zygomaticum_dextrum'],
    ['os_frontale', 'os_zygomaticum_sinistrum'],
  ],
  sutura_intermaxillaris: [['maxilla_dextra', 'maxilla_sinistra']],
  sutura_internasalis: [['os_nasale_dextrum', 'os_nasale_sinistrum']],
  sutura_lambdoidea: [
    ['os_occipitale', 'os_parietale_dextrum'],
    ['os_occipitale', 'os_parietale_sinistrum'],
  ],
  sutura_occipitomastoidea: [
    ['os_occipitale', 'os_temporale_dextrum'],
    ['os_occipitale', 'os_temporale_sinistrum'],
  ],
  sutura_palatina_mediana: [['os_palatinum_dextrum', 'os_palatinum_sinistrum']],
  sutura_palatina_transversa: [
    ['maxilla_dextra', 'os_palatinum_dextrum'],
    ['maxilla_sinistra', 'os_palatinum_sinistrum'],
  ],
  sutura_sagittalis: [['os_parietale_dextrum', 'os_parietale_sinistrum']],
  sutura_sphenofrontalis: [['os_sphenoidale', 'os_frontale']],
  sutura_sphenoparietalis: [
    ['os_sphenoidale', 'os_parietale_dextrum'],
    ['os_sphenoidale', 'os_parietale_sinistrum'],
  ],
  sutura_sphenosquamosa: [
    ['os_sphenoidale', 'os_temporale_dextrum'],
    ['os_sphenoidale', 'os_temporale_sinistrum'],
  ],
  sutura_sphenozygomatica: [
    ['os_sphenoidale', 'os_zygomaticum_dextrum'],
    ['os_sphenoidale', 'os_zygomaticum_sinistrum'],
  ],
  sutura_squamosa: [
    ['os_temporale_dextrum', 'os_parietale_dextrum'],
    ['os_temporale_sinistrum', 'os_parietale_sinistrum'],
  ],
  sutura_temporozygomatica: [
    ['os_temporale_dextrum', 'os_zygomaticum_dextrum'],
    ['os_temporale_sinistrum', 'os_zygomaticum_sinistrum'],
  ],
  sutura_zygomaticomaxillaris: [
    ['os_zygomaticum_dextrum', 'maxilla_dextra'],
    ['os_zygomaticum_sinistrum', 'maxilla_sinistra'],
  ],
};

// Millimetres in the source data.
export const SUTURE_CONTACT_DISTANCE = 1.2;
export const SUTURE_SURFACE_OFFSET = 0.15;
export const SIMPLIFY_RATIO = 0.5;
export const SIMPLIFY_ERROR = 0.0005;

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
