import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Volume2, Cloud, Radio, Shield, Disc, ChevronRight, Car,
} from 'lucide-react';
import { useVehicleType } from '../context/VehicleTypeContext';
import HeroHomologationVisual from '../components/HeroHomologationVisual';
import {
  getVehiclesByType,
  BRANDS,
  PROPULSION_COLORS,
} from '../data/vehicleData';
import { REGULATIONS } from '../data/regulations';

const REG_ICONS = {
  R51: Volume2,
  WLTP: Cloud,
  R26: Shield,
  CEM: Radio,
  ADAS: Shield,
  R13H: Disc,
  R94: Shield,
  R95: Shield,
};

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

function RegulationCard({ reg, onDetail }) {
  const Icon = REG_ICONS[reg.key] || Shield;
  const both = reg.applicableTo.includes('M1') && reg.applicableTo.includes('N1');
  return (
    <motion.div
      className="glass-card reg-card"
      variants={item}
      whileHover={{ y: -5, boxShadow: `0 16px 40px ${reg.color}22` }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="reg-card-top">
        <div className="reg-card-icon" style={{ color: reg.color }}>
          <Icon size={22} />
        </div>
        <span className={`scope-pill ${both ? 'both' : 'm1'}`}>{both ? 'M1 + N1' : 'M1 uniquement'}</span>
      </div>
      <div className="reg-card-code" style={{ color: reg.color }}>{reg.code}</div>
      <h3 className="reg-card-name">{reg.name}</h3>
      <p className="reg-card-desc">{reg.summary}</p>
      <button type="button" className="reg-card-btn" onClick={() => onDetail(reg.key)}>
        Voir détail
        <ChevronRight size={14} />
      </button>
    </motion.div>
  );
}


export default function HomeDashboard() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { vehicleType } = useVehicleType();
  const commonKeys = ['R51', 'WLTP', 'CEM', 'ADAS', 'R13H'];
  const m1OnlyKeys = ['R26', 'R94', 'R95'];
  const commonRegs = commonKeys.map((k) => REGULATIONS[k]).filter(Boolean);
  const m1Regs = vehicleType === 'M1' ? m1OnlyKeys.map((k) => REGULATIONS[k]).filter(Boolean) : [];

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
      <motion.section
        className="hero-panel"
        layout
        transition={{ layout: { duration: 0.4 } }}
      >
        <div className="hero-grid">
          <motion.div
            key={`hero-text-${vehicleType}`}
            variants={heroText}
            initial="hidden"
            animate="show"
          >
            <motion.p className="hero-kicker" variants={heroLine}>Stellantis · Homologation</motion.p>
            <motion.h1 className="hero-title" variants={heroLine}>Plateforme homologation véhicules</motion.h1>
            <motion.p className="hero-sub" variants={heroLine}>{subtitle}</motion.p>
          </motion.div>
          <AnimatePresence mode="wait">
            <HeroHomologationVisual key={`hero-visual-${vehicleType}`} vehicleType={vehicleType} />
          </AnimatePresence>
        </div>
      </motion.section>

      <motion.section
        className="section-block"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="section-title">Règlements applicables</h2>
        <p className="section-lead">Textes UNECE / UE — référentiel officiel Stellantis.</p>
        <h3 className="subsection-title">Communs M1 + N1</h3>
        <motion.div
          className="card-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {commonRegs.map((reg) => (
            <RegulationCard key={reg.key} reg={reg} onDetail={() => navigate('/reglements')} />
          ))}
        </motion.div>
        {vehicleType === 'M1' && m1Regs.length > 0 && (
          <>
            <h3 className="subsection-title">Spécifiques M1</h3>
            <motion.div
              className="card-grid"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              {m1Regs.map((reg) => (
                <RegulationCard key={reg.key} reg={reg} onDetail={() => navigate('/reglements')} />
              ))}
            </motion.div>
          </>
        )}
      </motion.section>
    </div>
  );
}
