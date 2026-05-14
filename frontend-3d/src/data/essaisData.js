/** Essais de démonstration — timeline & filtres */
export const ESSAI_STATUS = {
  PLANIFIE: { label: 'Planifié', color: '#6B7280' },
  EN_COURS: { label: 'En cours', color: '#F59E0B' },
  VALIDE: { label: 'Validé', color: '#10B981' },
  NON_CONFORME: { label: 'Non conforme', color: '#EF4444' },
};

export const ESSAIS = [
  { id: 1, vehicleId: 'p208', vehicle: 'Peugeot 208', regulation: 'R51', label: 'Pass-by acoustique', status: 'VALIDE', date: '2026-03-12', type: 'M1' },
  { id: 2, vehicleId: 'p208', vehicle: 'Peugeot 208', regulation: 'WLTP', label: 'Cycle WLTP complet', status: 'EN_COURS', date: '2026-04-02', type: 'M1' },
  { id: 3, vehicleId: 'p308', vehicle: 'Peugeot 308', regulation: 'ADAS', label: 'AEB / LKA campagne R152', status: 'VALIDE', date: '2026-01-28', type: 'M1' },
  { id: 4, vehicleId: 'oastra', vehicle: 'Opel Astra', regulation: 'CEM', label: 'Immunité ALSE 100 V/m', status: 'NON_CONFORME', date: '2026-02-15', type: 'M1' },
  { id: 5, vehicleId: 'pexpert', vehicle: 'Peugeot Expert', regulation: 'R13H', label: 'Freinage urgence chargé', status: 'PLANIFIE', date: '2026-04-28', type: 'N1' },
  { id: 6, vehicleId: 'cjumpy', vehicle: 'Citroën Jumpy', regulation: 'R51', label: 'ISO 362-1 extérieur', status: 'EN_COURS', date: '2026-04-10', type: 'N1' },
  { id: 7, vehicleId: 'p508', vehicle: 'Peugeot 508', regulation: 'R94', label: 'Choc frontal déformable', status: 'VALIDE', date: '2025-11-05', type: 'M1' },
  { id: 8, vehicleId: 'ds7', vehicle: 'DS 7', regulation: 'R95', label: 'Choc latéral barrière', status: 'VALIDE', date: '2025-12-18', type: 'M1' },
];
