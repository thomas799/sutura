import { bothSides } from '../bothSides.ts';

// Mesh ids must match `id` values in src/features/atlas-content/config/nerves.json.
// Strings are Z-Anatomy object names; both sides are merged into one mesh.
export const NERVE_PARTS: Record<string, string[]> = {
  nervus_abducens: bothSides('Abducens_nerve_(VI)'),
  nervus_accessorius: bothSides('Accessory_nerve_(XI)'),
  nervus_facialis: bothSides('Facial_nerve_(VII)', 'Chorda_tympani'),
  nervus_glossopharyngeus: bothSides('Glossopharyngeal_nerve_(IX)'),
  nervus_hypoglossus: bothSides('Hypoglossal_nerve_(XII)'),
  nervus_mandibularis: bothSides(
    'Anterior_division_of_mandibular_nerve',
    'Buccal_nerve',
    'Inferior_alveolar_nerve',
    'Lingual_nerve',
    'Mental_nerve',
    'Nerve_to_mylohyoid_muscle',
    'Posterior_division_of_mandibular_nerve',
  ),
  nervus_maxillaris: bothSides('Maxillary_nerve'),
  nervus_oculomotorius: bothSides('Oculomotor_nerve_(III)'),
  nervus_olfactorius: bothSides('Olfactory_nerve_(I)'),
  nervus_ophthalmicus: bothSides('Ophthalmic_nerve'),
  nervus_opticus: bothSides('Optic_nerve_(II)', 'Optic_chiasm'),
  nervus_trigeminus: bothSides('Trigeminal_nerve_(V)'),
  nervus_trochlearis: bothSides('Trochlear_nerve_(IV)'),
  nervus_vagus: bothSides('Vagus_nerve_(X)'),
  nervus_vestibulocochlearis: [
    ...bothSides('Vestibulocochlear_nerve_(VIII)', 'Vestibular_nerve'),
    'Cochlear_nerve',
    'Cochlear_nervel',
  ],
};
