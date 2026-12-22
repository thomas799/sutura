// Mesh ids must match `meshId` values in src/features/atlas-content/config/bones.json.
// Numbers are BodyParts3D FMA ids.
export const BODY_PARTS_BONES: Record<string, number> = {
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
  os_zygomaticum_dextrum: 52892,
  os_zygomaticum_sinistrum: 52893,
  vomer: 9710,
};

// These bones come from Z-Anatomy, where the canals of the skull base are actually open.
export const Z_ANATOMY_BONES: Record<string, string> = {
  os_sphenoidale: 'Sphenoid_bone',
  os_temporale_dextrum: 'Temporal_boner',
  os_temporale_sinistrum: 'Temporal_bonel',
};
