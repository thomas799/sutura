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
