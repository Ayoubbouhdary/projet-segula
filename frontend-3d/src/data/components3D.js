// Zones 3D — positions relatives berline / fourgon (après Center + Bounds)
// labelOffset : décalage 3D pour l'ancrage du trait + étiquette

export const VEHICLE_COMPONENTS = [
  {
    id: 'headlights',
    label: 'Phares avant',
    icon: '💡',
    description: 'Projecteurs, feux de route et signalisation avant.',
    color: '#EAB308',
    regulationIds: ['R26'],
    hotspot: {
      position: [0.95, 0.48, 0.15],
      labelOffset: [0.75, 1.05, 0.55],
      labelCode: 'R26',
    },
  },
  {
    id: 'exhaust',
    label: 'Échappement',
    icon: '🔊',
    description: 'Ligne d\'échappement et sorties — bruit extérieur.',
    color: '#F59E0B',
    regulationIds: ['R51'],
    hotspot: {
      position: [-0.92, 0.22, 0],
      labelOffset: [-0.85, 0.95, 0.6],
      labelCode: 'R51',
    },
  },
  {
    id: 'engine_hood',
    label: 'Capot / moteur',
    icon: '🔧',
    description: 'Groupe motopropulseur, WLTP et puissance nette.',
    color: '#EF4444',
    regulationIds: ['WLTP', 'R94'],
    hotspot: {
      position: [0.72, 0.52, 0],
      labelOffset: [0.7, 1.15, -0.4],
      labelCode: 'WLTP',
    },
  },
  {
    id: 'roof_antenna',
    label: 'Toit / antennes',
    icon: '📡',
    description: 'Antennes RF et compatibilité électromagnétique.',
    color: '#8B5CF6',
    regulationIds: ['CEM'],
    hotspot: {
      position: [0.05, 0.92, 0.1],
      labelOffset: [-0.45, 1.35, 0.65],
      labelCode: 'CEM',
    },
  },
  {
    id: 'adas_sensors',
    label: 'Caméra / radar',
    icon: '🛡️',
    description: 'Capteurs ADAS avant et périphérie.',
    color: '#2563EB',
    regulationIds: ['ADAS'],
    hotspot: {
      position: [0.88, 0.62, 0],
      labelOffset: [0.78, 1.25, -0.55],
      labelCode: 'ADAS',
    },
  },
  {
    id: 'wheels_brakes',
    label: 'Roues / freins',
    icon: '🛑',
    description: 'Freinage service, urgence et répartiteur.',
    color: '#06B6D4',
    regulationIds: ['R13H'],
    hotspot: {
      position: [0.62, 0.24, 0.72],
      labelOffset: [1.05, 0.75, 1.05],
      labelCode: 'R13-H',
    },
  },
  {
    id: 'door_structure',
    label: 'Structure portière',
    icon: '🏗️',
    description: 'Ceinturage et intégrité latérale — M1 uniquement.',
    color: '#F43F5E',
    regulationIds: ['R95'],
    m1Only: true,
    hotspot: {
      position: [0.42, 0.58, 0.58],
      labelOffset: [0.35, 1.2, 1.15],
      labelCode: 'R95',
    },
  },
];

export function getComponentsForViewer(vehicleType) {
  return VEHICLE_COMPONENTS.filter((c) => !c.m1Only || vehicleType === 'M1');
}

export function getComponent(id) {
  return VEHICLE_COMPONENTS.find((c) => c.id === id);
}
