import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Car, ArrowLeft, Search, FileText } from 'lucide-react';
import { useVehicleType } from '../context/VehicleTypeContext';
import { fetchVehicles } from '../api/apiClient';
import {
  BRANDS,
  PROPULSION_COLORS,
} from '../data/vehicleData';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};

function BrandLogo({ brandId, size = 24, color = '#0F172A' }) {
  const BRAND_SVGS = {
    peugeot: (s) => <svg viewBox="0 0 100 100" width={s} height={s} fill="currentColor"><path d="M50 8 L82 28 L68 82 L50 95 L32 82 L18 28 Z" stroke="currentColor" strokeWidth="4" fill="none" /><path d="M50 18 L72 34 L62 78 L50 88 L38 78 L28 34 Z" fill="currentColor" /></svg>,
    citroen: (s) => <svg viewBox="0 0 100 100" width={s} height={s} fill="currentColor"><path d="M18 50 L50 28 L82 50 L65 58 L50 46 L35 58 Z" /><path d="M18 72 L50 50 L82 72 L65 80 L50 68 L35 80 Z" /></svg>,
    opel: (s) => <svg viewBox="0 0 100 100" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="7"><circle cx="50" cy="50" r="42" /><path d="M25 62 L75 38 L60 50 L82 50" strokeWidth="9" /></svg>,
    ds: (s) => <svg viewBox="0 0 100 100" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="6"><path d="M28 20 L50 80 L72 20" /><circle cx="50" cy="52" r="40" /></svg>,
  };
  const fn = BRAND_SVGS[brandId];
  return fn ? <div style={{ color }}>{fn(size)}</div> : null;
}

// ── Fallback local : si le backend ne retourne pas d'URL valide ──
const LOCAL_THUMBS = {
  p208:      '/veh_thumbs/p208.webp',
  p208ev:    '/veh_thumbs/p208ev.webp',
  p308:      '/veh_thumbs/p308.webp',
  p508:      '/veh_thumbs/p508.webp',
  p508sw:    '/veh_thumbs/p508sw.webp',
  oastra:    '/veh_thumbs/oastra.webp',
  cc3:       '/veh_thumbs/cc3.webp',
  cc5x:      '/veh_thumbs/cc5x.webp',
  ds3:       '/veh_thumbs/ds3.webp',
  ds7:       '/veh_thumbs/ds3.webp',
  ppartner:  '/veh_thumbs/ppartner.webp',
  pexpert:   '/veh_thumbs/pexpert.webp',
  pboxer:    '/veh_thumbs/pboxer.webp',
  cberlingo: '/veh_thumbs/cberlingo.webp',
  cjumpy:    '/veh_thumbs/cjumpy.webp',
  cjumper:   '/veh_thumbs/cjumper.webp',
  ocombo:    '/veh_thumbs/ocombo.webp',
  ovivaro:   '/veh_thumbs/ovivaro.webp',
  omovano:   '/veh_thumbs/omovano.webp',
};

function getThumb(v) {
  // Priorité : URL locale connue → champ thumb du backend → placeholder
  const code = (v.code || v.id || '').toLowerCase();
  if (LOCAL_THUMBS[code]) return LOCAL_THUMBS[code];
  if (v.thumb && v.thumb.startsWith('/')) return v.thumb;
  return '/vehicle_m1.png'; // placeholder générique
}

function VehicleTile({ v, on3d }) {
  const prop = PROPULSION_COLORS[v.propulsion] || PROPULSION_COLORS.ICE;
  const imgSrc = getThumb(v);
  return (
    <motion.div variants={item} style={{ height: '100%' }}>
      <motion.div
        className="glass-card veh-tile"
        whileHover={{ y: -6, transition: { duration: 0.22 } }}
        whileTap={{ scale: 0.99 }}
        onClick={() => on3d(v.code || v.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter') on3d(v.code); }}
        style={{ height: '100%' }}
      >
        <div className="veh-tile-img-wrap">
          <img
            src={imgSrc}
            alt={v.name}
            className="veh-tile-img"
            onError={(e) => { e.target.src = '/vehicle_m1.png'; }}
          />
          <div className="veh-tile-brand"><BrandLogo brandId={v.brand} size={22} /></div>
        </div>
        <div className="veh-tile-body">
          <div className="veh-tile-name">Véhicule {prop.label.toLowerCase()}</div>
          <div className="veh-tile-sub">{v.engineLabel}</div>
          <div className="veh-tile-actions">
            <span className="prop-pill" style={{ background: prop.bg, color: prop.text }}>{prop.label}</span>
            <button type="button" className="veh-cta">
              <Car size={14} /> Voir en 3D
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}


export default function VehiclesPage() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { vehicleType } = useVehicleType();
  const [searchParams] = useSearchParams();
  const selectedPropulsion = searchParams.get('propulsion');

  const [searchVehicle, setSearchVehicle] = React.useState('');
  const [searchRegulation, setSearchRegulation] = React.useState('');
  const [vehicles, setVehicles] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    fetchVehicles(vehicleType).then((data) => {
      if (active) {
        setVehicles(data || []);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [vehicleType]);

  // Filter logic
  const filteredVehicles = vehicles.filter((v) => {
    // 0. Filtrage strict demandé par le manager (Mock 3D)
    if (selectedPropulsion === 'ICE') {
      const code = (v.code || v.id || '').toLowerCase();
      if (code !== 'oastra' && !v.name?.toLowerCase().includes('astra')) return false;
    } else if (selectedPropulsion === 'BEV' || selectedPropulsion === 'PHEV') {
      return false; // Pas encore de modèles 3D pour hybride/électrique
    } else if (selectedPropulsion) {
      // Si on a une propulsion spécifique, filtrer par celle-ci au moins
      if (v.propulsion !== selectedPropulsion) return false;
    }

    // 1. Filtrage par véhicule (Marque, modèle, motorisation)
    const qV = (searchVehicle || '').toLowerCase().trim();
    const matchVeh = !qV ||
      (v.name && v.name.toLowerCase().includes(qV)) ||
      (v.brand && v.brand.toLowerCase().includes(qV)) ||
      (v.engineLabel && v.engineLabel.toLowerCase().includes(qV)) ||
      (v.propulsion && v.propulsion.toLowerCase().includes(qV));

    // 2. Filtrage par règlement
    const qR = searchRegulation.toLowerCase().trim();
    let matchReg = true;
    if (qR) {
      // Logique métier simulée : si on cherche un règlement spécifique M1 (ex: R94 choc) alors qu'on est sur un N1, ça ne matche pas
      const isM1Reg = ['r94', 'r95', 'r26', 'choc', 'saillie'].some(k => qR.includes(k));
      if (isM1Reg && v.type !== 'M1') matchReg = false;

      // Si on cherche ZE ou Zero Emission, on ne montre que les BEV
      const isZE = ['ze', 'zero', 'electrique', 'zev'].some(k => qR.includes(k));
      if (isZE && v.propulsion !== 'BEV') matchReg = false;

      // Si on cherche pollution/CO2, on exclut les BEV (qui n'ont pas d'émissions directes) dans ce mock
      // (Optionnel, on garde simple pour la démo)
    }

    return matchVeh && matchReg;
  });

  return (
    <div className="page-pad">
      <button
        type="button"
        className="back-link"
        onClick={() => navigate(`/propulsion/${vehicleType}`)}
        style={{ marginBottom: '1.25rem' }}
      >
        <ArrowLeft size={16} /> Retour aux motorisations
      </button>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="page-h1">Modèle d'étude 3D</h1>
        <p className="page-lead">
          Sélectionnez le véhicule de démonstration pour inspecter les points d'homologation.
        </p>

        {/* Barre de filtres Recherche */}
        <div style={{
          display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap',
          background: 'rgba(255,255,255,0.7)', padding: '1.25rem', borderRadius: '16px',
          border: '1px solid rgba(37,99,235,0.15)', boxShadow: '0 8px 24px rgba(15,23,42,0.04)',
          backdropFilter: 'blur(10px)'
        }}>
          {/* Recherche Véhicule */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: '1', minWidth: '280px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Car size={16} color="var(--accent-blue)" /> Rechercher un véhicule
            </label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '14px', transform: 'translateY(-50%)', color: '#64748b' }}>
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Ex: Peugeot, 308, e-208, PHEV..."
                value={searchVehicle}
                onChange={(e) => setSearchVehicle(e.target.value)}
                style={{
                  width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '10px',
                  border: '1px solid #cbd5e1', backgroundColor: '#fff', outline: 'none',
                  fontSize: '0.95rem', transition: 'all 0.2s', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
            </div>
          </div>

          {/* Recherche Règlement */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: '1', minWidth: '280px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileText size={16} color="var(--accent-blue)" /> Filtrer par impact règlement
            </label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '14px', transform: 'translateY(-50%)', color: '#64748b' }}>
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Ex: WLTP, R94, Zéro émission..."
                value={searchRegulation}
                onChange={(e) => setSearchRegulation(e.target.value)}
                style={{
                  width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '10px',
                  border: '1px solid #cbd5e1', backgroundColor: '#fff', outline: 'none',
                  fontSize: '0.95rem', transition: 'all 0.2s', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ animation: 'pulse 1.5s infinite', color: 'var(--accent-blue)', fontSize: '1.2rem', fontWeight: 600 }}>
              Chargement des véhicules depuis la base de données...
            </div>
          </div>
        ) : filteredVehicles.length > 0 ? (
          <motion.div
            className="veh-grid"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {filteredVehicles.map((v) => (
              <VehicleTile key={v.id || v.code} v={v} on3d={(id) => navigate(`/vehicule/${id}`)} />
            ))}
          </motion.div>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <Car size={48} color="#94a3b8" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <h3 style={{ color: '#475569', marginBottom: '0.5rem' }}>Aucun véhicule trouvé</h3>
            <p style={{ color: '#64748b' }}>Essayez de modifier vos critères de filtrage.</p>
            <button
              onClick={() => { setSearchVehicle(''); setSearchRegulation(''); }}
              style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
