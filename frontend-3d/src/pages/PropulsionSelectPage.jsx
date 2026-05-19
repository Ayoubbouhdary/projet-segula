import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Flame, Layers, ArrowLeft } from 'lucide-react';

const PROPULSIONS = [
  {
    key: 'BEV',
    label: 'Électrique',
    sublabel: 'Battery Electric Vehicle',
    icon: Zap,
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    glow: 'rgba(16,185,129,0.35)',
    description: 'Véhicules 100 % électriques à batterie — zéro émission directe.',
    tag: 'BEV / ZEV',
  },
  {
    key: 'ICE',
    label: 'Thermique',
    sublabel: 'Internal Combustion Engine',
    icon: Flame,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    glow: 'rgba(245,158,11,0.35)',
    description: 'Moteurs essence ou diesel — référentiels WLTP, R51, Euro 6d.',
    tag: 'ICE / Diesel / Essence',
  },
  {
    key: 'PHEV',
    label: 'Hybride',
    sublabel: 'Plug-in Hybrid Electric Vehicle',
    icon: Layers,
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    glow: 'rgba(99,102,241,0.35)',
    description: 'Combine moteur thermique et électrique — cycles mixtes WLTP.',
    tag: 'PHEV / MHEV / HEV',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function PropulsionSelectPage() {
  const { vehicleType } = useParams(); // 'M1' ou 'N1'
  const navigate = useNavigate();

  const typeLabel = vehicleType === 'M1'
    ? 'Véhicules particuliers (M1)'
    : 'Utilitaires légers (N1)';

  const handleSelect = (propKey) => {
    if (propKey === 'ICE') {
      navigate(`/vehicule/generic_${vehicleType.toLowerCase()}_ice`);
    } else {
      navigate(`/vehicules?type=${vehicleType}&propulsion=${propKey}`);
    }
  };

  return (
    <div className="propulsion-page">
      {/* Back button */}
      <motion.button
        className="back-btn-propulsion"
        onClick={() => navigate('/')}
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        whileHover={{ x: -3 }}
      >
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </motion.button>

      {/* Header */}
      <motion.div
        className="propulsion-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="propulsion-kicker">
          {vehicleType === 'M1' ? '🚗' : '🚐'} {typeLabel}
        </span>
        <h1 className="propulsion-title">Choisissez le type de motorisation</h1>
        <p className="propulsion-subtitle">
          Sélectionnez la motorisation pour accéder aux véhicules et règlements associés.
        </p>
      </motion.div>

      {/* Cards */}
      <motion.div
        className="propulsion-cards"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {PROPULSIONS.map((p) => {
          const Icon = p.icon;
          return (
            <motion.button
              key={p.key}
              className="propulsion-card"
              variants={cardVariants}
              onClick={() => handleSelect(p.key)}
              whileHover={{
                y: -8,
                boxShadow: `0 24px 60px ${p.glow}`,
              }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Icon circle */}
              <div
                className="propulsion-icon-circle"
                style={{ background: p.gradient, boxShadow: `0 8px 32px ${p.glow}` }}
              >
                <Icon size={36} color="#fff" strokeWidth={1.8} />
              </div>

              {/* Content */}
              <div className="propulsion-card-content">
                <div className="propulsion-card-tag">{p.tag}</div>
                <h2 className="propulsion-card-label">{p.label}</h2>
                <p className="propulsion-card-sublabel">{p.sublabel}</p>
                <p className="propulsion-card-desc">{p.description}</p>
              </div>

              {/* Hover arrow */}
              <div
                className="propulsion-card-arrow"
                style={{ background: p.gradient }}
              >
                →
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
