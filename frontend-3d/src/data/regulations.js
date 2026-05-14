export const REGULATION_STATUS = {
  VALIDE: { label: 'Validé', emoji: '✅', tone: 'success' },
  EN_COURS: { label: 'En cours', emoji: '🟡', tone: 'warning' },
  NON_CONFORME: { label: 'Non conforme', emoji: '❌', tone: 'danger' },
  M1_ONLY: { label: 'M1 uniquement', emoji: '', tone: 'm1' },
};

export const REGULATIONS = {
  R51: {
    key: 'R51',
    code: 'R51',
    name: 'Bruit & acoustique',
    category: 'ACOUSTIC',
    filterTags: ['COMMUN', 'BRUIT'],
    applicableTo: ['M1', 'N1'],
    componentIds: ['exhaust'],
    color: '#F59E0B',
    demoStatus: 'VALIDE',
    summary: 'Émissions acoustiques extérieures en conditions normalisées (ISO 362-1).',
    pdfUrl: 'https://unece.org/transport/vehicle-regulations/wp29/addenda-1958-agreement-regulations-41-60',
    detailedDescription: `Le Règlement ONU n° 51 est la norme internationale primordiale pour la lutte contre la pollution sonore générée par le trafic routier...`,
    pdfContent: {
      procedure: "La procédure d'essai est réalisée sur une piste acoustique spécifiquement homologuée...",
      pointsCles: [
        "Limites de niveau sonore (L_urban) abaissées de manière drastique au fil des phases.",
        "Dispositions Additionnelles sur les Émissions Sonores (ASEP).",
        "Échappements actifs interdits si dépassant les limites.",
        "Bruit à l'arrêt pour référence plaque constructeur."
      ],
      historique: "Depuis les années 1980, les limites sonores ont chuté de près de 10 dB(A).",
      implications: "L'ingénierie NVH (Noise, Vibration, Harshness) est sous pression maximale.",
      annexes: [
        "Annexe 3 : Méthodes et instruments de mesure du bruit émis (ISO 362-1).",
        "Annexe 7 : Dispositions Additionnelles concernant les Émissions Sonores (ASEP).",
        "Annexe 8 : Spécifications du revêtement de la piste d'essai (ISO 10844)."
      ]
    },
    conditions: [
      { param: 'Vitesse d\'entrée', value: '50 km/h', applicableTo: ['M1', 'N1'] },
      { param: 'Seuil M1 (Phase 2)', value: '≤ 70 dB(A) (≤ 120 kW/t)', applicableTo: ['M1'] },
      { param: 'Seuil N1 (Phase 2)', value: '≤ 72 à 75 dB(A) selon PTAC', applicableTo: ['N1'] },
    ],
  },
  WLTP: {
    key: 'WLTP',
    code: 'WLTP',
    name: 'Émissions CO₂ & consommation',
    category: 'EMISSIONS',
    filterTags: ['COMMUN', 'EMISSIONS'],
    applicableTo: ['M1', 'N1'],
    componentIds: ['engine_hood'],
    color: '#10B981',
    demoStatus: 'EN_COURS',
    summary: 'Procédure harmonisée mondiale — CO₂, consommation et autonomie.',
    conditions: [
      { param: 'Cycles', value: 'Low / Mid / High / Extra-High', applicableTo: ['M1', 'N1'] },
      { param: 'Température', value: '23°C ± 5°C', applicableTo: ['M1', 'N1'] },
    ],
  },
  CEM: {
    key: 'CEM',
    code: 'CEM / R10',
    name: 'Compatibilité électromagnétique',
    category: 'ELECTROMAGNETIC',
    filterTags: ['COMMUN', 'ELECTRONIQUE'],
    applicableTo: ['M1', 'N1'],
    componentIds: ['roof_antenna'],
    color: '#8B5CF6',
    demoStatus: 'NON_CONFORME',
    summary: 'Émissions conduites et immunité aux champs rayonnés.',
    conditions: [
      { param: 'Plage de Fréquences', value: '30 MHz – 1000 MHz', applicableTo: ['M1', 'N1'] },
    ],
  },
  ADAS: {
    key: 'ADAS',
    code: 'ADAS / R152',
    name: 'Systèmes d\'assistance à la conduite',
    category: 'ADAS',
    filterTags: ['COMMUN', 'SECURITE', 'ELECTRONIQUE'],
    applicableTo: ['M1', 'N1'],
    componentIds: ['adas_sensors'],
    color: '#2563EB',
    demoStatus: 'VALIDE',
    summary: 'AEB, LKA, surveillance angles morts selon cadre UE.',
    conditions: [
      { param: 'Vitesse de test max C2C', value: '60 km/h', applicableTo: ['M1', 'N1'] },
    ],
  },
  R13H: {
    key: 'R13H',
    code: 'R13-H',
    name: 'Système de freinage',
    category: 'BRAKING',
    filterTags: ['COMMUN', 'SECURITE'],
    applicableTo: ['M1', 'N1'],
    componentIds: ['wheels_brakes'],
    color: '#06B6D4',
    demoStatus: 'VALIDE',
    summary: 'Performance de freinage service et urgence.',
    conditions: [
      { param: 'Décélération min', value: '5,8 m/s²', applicableTo: ['M1', 'N1'] },
    ],
  },
  R26: {
    key: 'R26',
    code: 'R26',
    name: 'Saillies extérieures',
    category: 'SAFETY_EXT',
    filterTags: ['M1_ONLY', 'SECURITE'],
    applicableTo: ['M1'],
    componentIds: ['headlights'],
    color: '#EAB308',
    demoStatus: 'VALIDE',
    summary: 'Protection des piétons — arêtes vives, zones d\'impact.',
    conditions: [
      { param: 'Rayon min. arêtes', value: '≥ 2,5 mm', applicableTo: ['M1'] },
    ],
  },
  R94: {
    key: 'R94',
    code: 'R94',
    name: 'Protection occupants — choc frontal',
    category: 'SAFETY_CRASH',
    filterTags: ['M1_ONLY', 'SECURITE'],
    applicableTo: ['M1'],
    componentIds: ['engine_hood'],
    color: '#EF4444',
    demoStatus: 'VALIDE',
    summary: 'Comportement de la structure et des retenues en impact frontal.',
    conditions: [
      { param: 'Vitesse d\'impact', value: '56 km/h', applicableTo: ['M1'] },
    ],
  },
  R95: {
    key: 'R95',
    code: 'R95',
    name: 'Protection occupants — choc latéral',
    category: 'SAFETY_CRASH',
    filterTags: ['M1_ONLY', 'SECURITE'],
    applicableTo: ['M1'],
    componentIds: ['door_structure'],
    color: '#F43F5E',
    demoStatus: 'VALIDE',
    summary: 'Intégrité habitacle et portières en choc latéral.',
    conditions: [
      { param: 'Vitesse d\'impact', value: '50 km/h', applicableTo: ['M1'] },
    ],
  },
};

export const REGULATION_CATEGORIES = {
  ACOUSTIC: { label: 'Acoustique', color: '#F59E0B', icon: '🔊' },
  EMISSIONS: { label: 'Émissions', color: '#10B981', icon: '💨' },
  SAFETY_EXT: { label: 'Sécurité passive — extérieur', color: '#EAB308', icon: '🚶' },
  ELECTROMAGNETIC: { label: 'CEM', color: '#8B5CF6', icon: '📡' },
  ADAS: { label: 'ADAS', color: '#2563EB', icon: '🛡️' },
  BRAKING: { label: 'Freinage', color: '#06B6D4', icon: '🛑' },
  SAFETY_CRASH: { label: 'Sécurité crash', color: '#EF4444', icon: '🏗️' },
};

export const REGULATION_DISPLAY_ORDER = ['R51', 'WLTP', 'R26', 'CEM', 'ADAS', 'R13H', 'R94', 'R95'];

export function getRegulationsForVehicleType(vehicleType) {
  return REGULATION_DISPLAY_ORDER
    .map((k) => REGULATIONS[k])
    .filter((r) => r && r.applicableTo.includes(vehicleType));
}

export function hasDifference(regKey) {
  const reg = REGULATIONS[regKey];
  if (!reg) return false;
  return reg.conditions.some(
    (c) => c.applicableTo.length === 1 && (c.applicableTo[0] === 'M1' || c.applicableTo[0] === 'N1')
  );
}
