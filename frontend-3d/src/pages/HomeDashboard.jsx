import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Car, Truck, ChevronRight, Zap, Flame, Layers, FileText, BarChart2 } from 'lucide-react';
import { useVehicleType } from '../context/VehicleTypeContext';


const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const VEHICLE_TYPES = [
  {
    key: 'M1',
    label: 'M1 — Voitures particulières',
    sublabel: 'Véhicules de transport de personnes',
    icon: Car,
    gradient: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 60%, #3B82F6 100%)',
    glow: 'rgba(37,99,235,0.4)',
    border: 'rgba(59,130,246,0.35)',
    description: 'Berlines, SUV, crossovers, breaks — catégorie M1 UNECE/CE.',
    propulsions: [
      { icon: Zap, label: 'Électrique', color: '#10b981' },
      { icon: Flame, label: 'Thermique', color: '#f59e0b' },
      { icon: Layers, label: 'Hybride', color: '#6366f1' },
    ],
  },
  {
    key: 'N1',
    label: 'N1 — Utilitaires légers',
    sublabel: 'Véhicules de transport de marchandises',
    icon: Truck,
    gradient: 'linear-gradient(135deg, #047857 0%, #10B981 60%, #34D399 100%)',
    glow: 'rgba(16,185,129,0.4)',
    border: 'rgba(52,211,153,0.35)',
    description: 'Fourgons, camionnettes, véhicules de livraison — catégorie N1 UNECE/CE.',
    propulsions: [
      { icon: Zap, label: 'Électrique', color: '#10b981' },
      { icon: Flame, label: 'Thermique', color: '#f59e0b' },
      { icon: Layers, label: 'Hybride', color: '#6366f1' },
    ],
  },
];

export default function HomeDashboard() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { vehicleType } = useVehicleType();

  const subtitle = vehicleType === 'M1'
    ? 'Véhicules particuliers — transport de personnes'
    : 'Utilitaires légers — transport de marchandises';

  const heroText = {
    hidden: { opacity: 0, x: reduce ? 0 : -16 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.07 },
    },
  };
  const heroLine = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <div className="page-home page-home--motion">

      {/* ── Hero avec la zone visuelle cliquable ── */}
      <motion.section
        className="hero-panel"
        layout
        transition={{ layout: { duration: 0.4 } }}
      >
        <div className="hero-grid" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <motion.div
            key={`hero-text-${vehicleType}`}
            variants={heroText}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
          >
            <motion.p className="hero-kicker" variants={heroLine}>Stellantis · Homologation</motion.p>
            <motion.h1 className="hero-title" variants={heroLine}>Plateforme homologation véhicules</motion.h1>
            <motion.p className="hero-sub" variants={heroLine}>{subtitle}</motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* ── Cartes M1 / N1 ── */}
      <motion.section
        className="type-select-section"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45 }}
      >
        <motion.div
          className="type-cards-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {VEHICLE_TYPES.map((vt) => {
            const VIcon = vt.icon;
            return (
              <motion.button
                key={vt.key}
                className="type-select-card"
                variants={cardVariant}
                onClick={() => navigate(`/propulsion/${vt.key}`)}
                whileHover={{ y: -10, boxShadow: `0 32px 80px ${vt.glow}` }}
                whileTap={{ scale: 0.97 }}
                style={{ '--card-border': vt.border }}
              >
                {/* Bannière colorée */}
                <div
                  className="type-card-banner"
                  style={{ background: vt.gradient, boxShadow: `0 8px 40px ${vt.glow}` }}
                >
                  <VIcon size={52} color="#fff" strokeWidth={1.5} />
                  <span className="type-card-key">{vt.key}</span>
                </div>

                {/* Corps */}
                <div className="type-card-body">
                  <h2 className="type-card-label">{vt.label}</h2>
                  <p className="type-card-sublabel">{vt.sublabel}</p>
                  <p className="type-card-desc">{vt.description}</p>

                  {/* Chips motorisation */}
                  <div className="type-card-propulsions">
                    {vt.propulsions.map((p) => {
                      const PIcon = p.icon;
                      return (
                        <span key={p.label} className="propulsion-chip">
                          <PIcon size={13} style={{ color: p.color }} />
                          {p.label}
                        </span>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div className="type-card-cta" style={{ background: vt.gradient }}>
                    Choisir une motorisation
                    <ChevronRight size={16} />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </motion.section>

      {/* ── Accès rapide : Règlements + Essais ── */}
      <motion.section
        className="quick-access-section"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        <div className="quick-access-grid">
          <motion.button
            className="quick-access-card qa-reglements"
            onClick={() => navigate('/reglements')}
            whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(79,70,229,0.25)' }}
            whileTap={{ scale: 0.975 }}
          >
            <div className="qa-icon-circle" style={{ background: 'linear-gradient(135deg,#4338ca,#6366f1)' }}>
              <FileText size={30} color="#fff" strokeWidth={1.6} />
            </div>
            <div className="qa-content">
              <span className="qa-tag">Référentiel officiel UNECE / UE</span>
              <h3 className="qa-title">Règlements applicables</h3>
              <p className="qa-desc">R51, WLTP, ADAS, R13H, R94, R95 — consultez les textes et procédures officiels Stellantis.</p>
            </div>
            <div className="qa-arrow" style={{ background: 'linear-gradient(135deg,#4338ca,#6366f1)' }}>
              <ChevronRight size={20} color="#fff" />
            </div>
          </motion.button>

          <motion.button
            className="quick-access-card qa-essais"
            onClick={() => navigate('/essais')}
            whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(234,88,12,0.22)' }}
            whileTap={{ scale: 0.975 }}
          >
            <div className="qa-icon-circle" style={{ background: 'linear-gradient(135deg,#c2410c,#f97316)' }}>
              <BarChart2 size={30} color="#fff" strokeWidth={1.6} />
            </div>
            <div className="qa-content">
              <span className="qa-tag">Campagnes de validation</span>
              <h3 className="qa-title">Essais & Tests</h3>
              <p className="qa-desc">Accédez aux procédures d'essai, conditions de test et résultats de validation par règlement.</p>
            </div>
            <div className="qa-arrow" style={{ background: 'linear-gradient(135deg,#c2410c,#f97316)' }}>
              <ChevronRight size={20} color="#fff" />
            </div>
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}
