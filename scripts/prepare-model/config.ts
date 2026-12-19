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
  sutura_lambdoidea: [
    ['os_occipitale', 'os_parietale_dextrum'],
    ['os_occipitale', 'os_parietale_sinistrum'],
  ],
  sutura_sagittalis: [['os_parietale_dextrum', 'os_parietale_sinistrum']],
  sutura_squamosa: [
    ['os_temporale_dextrum', 'os_parietale_dextrum'],
    ['os_temporale_sinistrum', 'os_parietale_sinistrum'],
  ],
};

// Millimetres in the source data.
export const SUTURE_CONTACT_DISTANCE = 1.2;
export const SUTURE_SURFACE_OFFSET = 0.15;
export const SIMPLIFY_RATIO = 0.5;
export const SIMPLIFY_ERROR = 0.0005;
