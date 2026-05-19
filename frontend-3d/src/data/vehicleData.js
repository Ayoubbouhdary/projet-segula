import { VEHICLE_PHOTO_URLS } from './vehiclePhotoUrls';

export const BRANDS = {
  M1: [
    { id: 'peugeot', name: 'Peugeot', color: '#1e3a5f' },
    { id: 'opel', name: 'Opel', color: '#f7c948' },
    { id: 'citroen', name: 'Citroën', color: '#e31937' },
    { id: 'ds', name: 'DS', color: '#b5936a' },
  ],
  N1: [
    { id: 'peugeot', name: 'Peugeot', color: '#1e3a5f' },
    { id: 'citroen', name: 'Citroën', color: '#e31937' },
    { id: 'opel', name: 'Opel', color: '#f7c948' },
  ],
};

export const VEHICLES = {
  // ── Modèles Génériques (Démonstration) ──
  generic_m1_ice: {
    id: 'generic_m1_ice', type: 'M1', brand: 'generic', name: 'Véhicule Thermique', year: 2026,
    productLineCode: 'GEN1', bodyShape: 'Sedan',
    engineCode: 'GEN-ICE', engineLabel: 'Moteur Thermique — ICE',
    propulsion: 'ICE', modelFile: 'generic_sedan_car.glb', thumb: '/vehicle_m1.png',
    specs: { displacement: 'Standard', power: 'Standard', emissionNorm: 'Euro 6d', transmission: 'Auto' },
  },
  generic_n1_ice: {
    id: 'generic_n1_ice', type: 'N1', brand: 'generic', name: 'Utilitaire Thermique', year: 2026,
    productLineCode: 'GEN2', bodyShape: 'Fourgon',
    engineCode: 'GEN-ICE', engineLabel: 'Moteur Thermique — ICE',
    propulsion: 'ICE', modelFile: 'generic_sedan_car.glb', thumb: '/vehicle_n1.png',
    specs: { displacement: 'Standard', power: 'Standard', emissionNorm: 'Euro 6d', transmission: 'Auto' },
  },
  // ── M1 Peugeot ──
  p208: {
    id: 'p208', type: 'M1', brand: 'peugeot', name: 'Peugeot 208', year: 2026,
    productLineCode: 'P24', bodyShape: 'Berline 5 portes',
    engineCode: 'EB2ADTS', engineLabel: '1.2 PureTech 100 — ICE',
    propulsion: 'ICE', modelFile: 'peugeot_208.glb', thumb: VEHICLE_PHOTO_URLS.p208,
    specs: { displacement: '1,2 L', power: '74 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  p208ev: {
    id: 'p208ev', type: 'M1', brand: 'peugeot', name: 'Peugeot e-208', year: 2026,
    productLineCode: 'P24', bodyShape: 'Berline 5 portes',
    engineCode: 'EM57', engineLabel: 'Moteur électrique — BEV',
    propulsion: 'BEV', modelFile: 'peugeot_208.glb', thumb: VEHICLE_PHOTO_URLS.p208ev,
    specs: { displacement: '—', power: '115 kW', emissionNorm: 'ZEV', transmission: 'Réducteur 1 rapport' },
  },
  p308: {
    id: 'p308', type: 'M1', brand: 'peugeot', name: 'Peugeot 308', year: 2026,
    productLineCode: 'P2Q', bodyShape: 'Berline 5 portes',
    engineCode: 'EB2DTS', engineLabel: '1.2 PureTech 130 — MHEV',
    propulsion: 'MHEV', modelFile: 'p308_opt.glb', thumb: VEHICLE_PHOTO_URLS.p308,
    specs: { displacement: '1,2 L', power: '96 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  p508: {
    id: 'p508', type: 'M1', brand: 'peugeot', name: 'Peugeot 508', year: 2026,
    productLineCode: 'P2I', bodyShape: 'Berline 4 portes',
    engineCode: 'EP6FADT', engineLabel: '1.6 PureTech 225 — PHEV',
    propulsion: 'PHEV', modelFile: 'p508_final.glb', thumb: VEHICLE_PHOTO_URLS.p508,
    specs: { displacement: '1,6 L', power: '165 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  p508sw: {
    id: 'p508sw', type: 'M1', brand: 'peugeot', name: 'Peugeot 508 SW', year: 2026,
    productLineCode: 'P2I', bodyShape: 'Break 5 portes',
    engineCode: 'EP6FADTX', engineLabel: '1.6 Hybrid 225 — PHEV',
    propulsion: 'PHEV', modelFile: 'p508_final.glb', thumb: VEHICLE_PHOTO_URLS.p508sw,
    specs: { displacement: '1,6 L', power: '165 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  // ── M1 Opel ──
  oastra: {
    id: 'oastra', type: 'M1', brand: 'opel', name: 'Opel Astra', year: 2026,
    productLineCode: 'K1', bodyShape: 'Berline 5 portes',
    engineCode: 'B12XHL', engineLabel: '1.2 Turbo 130 — ICE',
    propulsion: 'ICE', modelFile: 'opel_astra_opt.glb', thumb: VEHICLE_PHOTO_URLS.oastra,
    specs: { displacement: '1,2 L', power: '96 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6 / AT8' },
  },
  // ── M1 Citroën ──
  cc3: {
    id: 'cc3', type: 'M1', brand: 'citroen', name: 'Citroën C3', year: 2026,
    productLineCode: 'SC3', bodyShape: 'Citadine 5 portes',
    engineCode: 'EB2FA', engineLabel: '1.2 PureTech 83 — ICE',
    propulsion: 'ICE', modelFile: 'citroen_c3.glb', thumb: VEHICLE_PHOTO_URLS.cc3,
    specs: { displacement: '1,2 L', power: '61 kW', emissionNorm: 'Euro 6d', transmission: 'BVM5' },
  },
  cc5x: {
    id: 'cc5x', type: 'M1', brand: 'citroen', name: 'Citroën C5 X', year: 2026,
    productLineCode: 'E43', bodyShape: 'Fastback',
    engineCode: 'EP6', engineLabel: '1.6 Hybrid 225 — PHEV',
    propulsion: 'PHEV', modelFile: 'cc5x_opt.glb', thumb: VEHICLE_PHOTO_URLS.cc5x,
    specs: { displacement: '1,6 L', power: '133 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  // ── M1 DS ──
  ds3: {
    id: 'ds3', type: 'M1', brand: 'ds', name: 'DS 3', year: 2026,
    productLineCode: 'D3', bodyShape: 'Crossover compact',
    engineCode: 'EP6FDT', engineLabel: '1.6 THP 155 — ICE',
    propulsion: 'ICE', modelFile: 'citroen_c3.glb', thumb: VEHICLE_PHOTO_URLS.ds3,
    specs: { displacement: '1,6 L', power: '114 kW', emissionNorm: 'Euro 6d', transmission: 'EAT6' },
  },
  ds7: {
    id: 'ds7', type: 'M1', brand: 'ds', name: 'DS 7', year: 2026,
    productLineCode: 'D7', bodyShape: 'SUV',
    engineCode: 'EP6FADTX', engineLabel: '1.6 E-Tense 300 — PHEV',
    propulsion: 'PHEV', modelFile: 'p508_final.glb', thumb: VEHICLE_PHOTO_URLS.ds7,
    specs: { displacement: '1,6 L', power: '221 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  // ── N1 Peugeot ──
  ppartner: {
    id: 'ppartner', type: 'N1', brand: 'peugeot', name: 'Peugeot Partner', year: 2026,
    productLineCode: 'K9', bodyShape: 'Fourgon compact',
    engineCode: 'DV5RC', engineLabel: '1.5 BlueHDi 130 — ICE',
    propulsion: 'ICE', modelFile: 'ppartner_opt.glb', thumb: VEHICLE_PHOTO_URLS.ppartner,
    specs: { displacement: '1,5 L', power: '96 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  pexpert: {
    id: 'pexpert', type: 'N1', brand: 'peugeot', name: 'Peugeot Expert', year: 2026,
    productLineCode: 'K0', bodyShape: 'Fourgon moyen',
    engineCode: 'DW10FC', engineLabel: '2.0 BlueHDi 180 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.pexpert,
    specs: { displacement: '2,0 L', power: '132 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  pboxer: {
    id: 'pboxer', type: 'N1', brand: 'peugeot', name: 'Peugeot Boxer', year: 2026,
    productLineCode: 'X2', bodyShape: 'Grand fourgon',
    engineCode: 'F1CFL4G', engineLabel: '2.2 HDi 165 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.pboxer,
    specs: { displacement: '2,2 L', power: '121 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  // ── N1 Citroën ──
  cberlingo: {
    id: 'cberlingo', type: 'N1', brand: 'citroen', name: 'Citroën Berlingo', year: 2026,
    productLineCode: 'K9', bodyShape: 'Ludospace utilitaire',
    engineCode: 'EB2ADTS', engineLabel: '1.2 PureTech 110 — ICE',
    propulsion: 'ICE', modelFile: 'ppartner_opt.glb', thumb: VEHICLE_PHOTO_URLS.cberlingo,
    specs: { displacement: '1,2 L', power: '81 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  cjumpy: {
    id: 'cjumpy', type: 'N1', brand: 'citroen', name: 'Citroën Jumpy', year: 2026,
    productLineCode: 'K0', bodyShape: 'Fourgon moyen',
    engineCode: 'DW10FC', engineLabel: '2.0 BlueHDi 145 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.cjumpy,
    specs: { displacement: '2,0 L', power: '107 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  cjumper: {
    id: 'cjumper', type: 'N1', brand: 'citroen', name: 'Citroën Jumper', year: 2026,
    productLineCode: 'X2', bodyShape: 'Grand fourgon',
    engineCode: 'F1CFL4G', engineLabel: '2.2 HDi 140 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.cjumper,
    specs: { displacement: '2,2 L', power: '103 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  // ── N1 Opel ──
  ocombo: {
    id: 'ocombo', type: 'N1', brand: 'opel', name: 'Opel Combo', year: 2026,
    productLineCode: 'K9', bodyShape: 'Fourgon compact',
    engineCode: 'DV5RC', engineLabel: '1.5 Diesel 130 — ICE',
    propulsion: 'ICE', modelFile: 'ppartner_opt.glb', thumb: VEHICLE_PHOTO_URLS.ocombo,
    specs: { displacement: '1,5 L', power: '96 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
  ovivaro: {
    id: 'ovivaro', type: 'N1', brand: 'opel', name: 'Opel Vivaro', year: 2026,
    productLineCode: 'K0', bodyShape: 'Fourgon moyen',
    engineCode: 'DW10FC', engineLabel: '2.0 Diesel 145 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.ovivaro,
    specs: { displacement: '2,0 L', power: '107 kW', emissionNorm: 'Euro 6d', transmission: 'EAT8' },
  },
  omovano: {
    id: 'omovano', type: 'N1', brand: 'opel', name: 'Opel Movano', year: 2026,
    productLineCode: 'X2', bodyShape: 'Grand fourgon',
    engineCode: 'F1CFL4G', engineLabel: '2.2 CDTi 165 — ICE',
    propulsion: 'ICE', modelFile: 'pexpert_opt.glb', thumb: VEHICLE_PHOTO_URLS.omovano,
    specs: { displacement: '2,2 L', power: '121 kW', emissionNorm: 'Euro 6d', transmission: 'BVM6' },
  },
};

export function getVehiclesByTypeAndBrand(vehicleType, brandId) {
  return Object.values(VEHICLES).filter((v) => v.type === vehicleType && v.brand === brandId);
}

export function getVehiclesByType(vehicleType) {
  return Object.values(VEHICLES).filter((v) => v.type === vehicleType);
}

export function getVehicleById(id) {
  return VEHICLES[id] || null;
}

export const PROPULSION_COLORS = {
  BEV: { bg: 'rgba(16,185,129,0.2)', text: '#34D399', label: 'BEV' },
  PHEV: { bg: 'rgba(37,99,235,0.2)', text: '#60A5FA', label: 'PHEV' },
  ICE: { bg: 'rgba(107,114,128,0.2)', text: '#9CA3AF', label: 'ICE' },
  MHEV: { bg: 'rgba(6,182,212,0.2)', text: '#22D3EE', label: 'MHEV' },
};
