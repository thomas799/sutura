import { bothSides } from '../bothSides.ts';

// Mesh ids must match `id` values in src/features/atlas-content/config/vessels.json.
// Strings are Z-Anatomy object names; both sides are merged into one mesh.
export const VESSEL_PARTS: Record<string, string[]> = {
  arteria_alveolaris_inferior: bothSides(
    'Inferior_alveolar_artery',
    'Mental_branch_of_inferior_alveolar_artery',
  ),
  arteria_basilaris: [
    'Basilar_artery',
    ...bothSides('Anterior_inferior_cerebellar_artery', 'Superior_cerebellar_artery'),
  ],
  arteria_carotis_externa: bothSides('External_carotid_artery'),
  arteria_carotis_interna: bothSides('Internal_carotid_artery'),
  arteria_cerebri_anterior: bothSides(
    'Anterior_cerebral_artery',
    'Callosomarginal_artery',
    'Pericallosal_artery',
  ),
  arteria_cerebri_media: [
    ...bothSides('Middle_cerebral_artery_(M1-segment)'),
    'Insular_branches_of_middle_cerebral_artery_(M2)r',
    'Insular_branches_of_middle_cerebral_artery_(M2-segment)l',
    'Middle_cerebral_artery_(M3-segment)r',
    'Middle_cerebral_artery_(M3_segment)l',
  ],
  arteria_cerebri_posterior: bothSides('Posterior_cerebral_artery'),
  arteria_facialis: bothSides(
    'Angular_artery',
    'Facial_artery',
    'Inferior_labial_artery',
    'Submental_artery',
    'Superior_labial_artery',
  ),
  arteria_maxillaris: bothSides(
    'Anterior_deep_temporal_artery',
    'Buccal_artery',
    'Descending_palatine_artery',
    'Greater_palatine_artery',
    'Infra-orbital_artery',
    'Maxillary_artery',
    'Posterior_deep_temporal_artery',
    'Posterior_superior_alveolar_artery',
  ),
  arteria_meningea_media: bothSides('Middle_meningeal_artery'),
  arteria_occipitalis: bothSides('Occipital_artery'),
  arteria_ophthalmica: bothSides(
    'Anterior_ethmoidal_artery',
    'Lacrimal_artery',
    'Ophthalmic_artery',
    'Posterior_ethmoidal_artery',
    'Supra-orbital_artery',
    'Supratrochlear_artery',
  ),
  arteria_temporalis_superficialis: bothSides(
    'Frontal_branch_of_superficial_temporal_artery',
    'Superficial_temporal_artery',
    'Transverse_facial_artery',
  ),
  arteria_vertebralis: bothSides('Vertebral_artery', 'Posterior_inferior_cerebellar_artery'),
  arteriae_communicantes: [
    'Anterior_communicating_artery',
    ...bothSides('Posterior_communicating_artery'),
  ],
  sinus_cavernosus: [
    'Anterior_intercavernous_sinus',
    'Posterior_intercavernous_sinus',
    ...bothSides('Cavernous_sinus'),
  ],
  sinus_petrosus_inferior: bothSides('Inferior_petrosal_sinus'),
  sinus_petrosus_superior: bothSides('Superior_petrosal_sinus'),
  sinus_rectus: ['Straight_sinus'],
  sinus_sagittalis_inferior: ['Inferior_sagittal_sinus'],
  sinus_sagittalis_superior: ['Superior_sagittal_sinus'],
  sinus_sigmoideus: bothSides('Sigmoid_sinus'),
  sinus_transversus: bothSides('Transverse_sinus'),
  vena_facialis: bothSides(
    'Angular_vein',
    'Common_facial_vein',
    'Facial_vein',
    'Inferior_labial_veins',
    'Superior_labial_vein',
  ),
  vena_jugularis_interna: bothSides('Internal_jugular_vein'),
  vena_retromandibularis: bothSides(
    'Anterior_division_of_retromandibular_vein',
    'Maxillary_veins',
    'Retromandibular_vein',
    'Superficial_temporal_veins',
  ),
  venae_ophthalmicae: bothSides('Inferior_ophthalmic_vein', 'Superior_ophthalmic_vein'),
};
