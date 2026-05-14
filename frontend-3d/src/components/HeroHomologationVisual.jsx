import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const CHIPS_M1 = ['R51', 'WLTP', 'ADAS', 'CEM', 'R13-H'];
const CHIPS_N1 = ['R51', 'WLTP', 'ADAS', 'CEM', 'R13-H'];

/** Profil stroke-only — effet « dossier technique / blueprint » */
const PATH_M1 =
  'M28 118 L38 88 L52 82 L118 76 L228 72 L268 78 L312 84 L338 92 L348 108 L348 124 L328 132 L298 128 L268 134 L98 138 L58 132 Z M72 108 L268 100 L262 118 L78 122 Z';

const PATH_N1 =
  'M22 122 L32 92 L58 84 L280 78 L320 86 L352 96 L358 118 L352 132 L312 138 L72 142 L38 136 Z M88 108 L300 102 L296 120 L92 124 Z';

function FloatingChip({ label, style, delay }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="hero-bp-chip"
      style={style}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={
        reduce
          ? { opacity: 1, scale: 1 }
          : { opacity: [0.88, 1, 0.88], y: [0, -5, 0], scale: [1, 1.02, 1] }
      }
      transition={
        reduce
          ? { duration: 0.25 }
          : { duration: 3.6 + delay * 0.35, repeat: Infinity, ease: 'easeInOut', delay }
      }
    >
      {label}
    </motion.span>
  );
}

export default function HeroHomologationVisual({ vehicleType }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `bp-grad-${uid}`;
  const gridId = `bp-grid-${uid}`;
  const isM1 = vehicleType === 'M1';
  const path = isM1 ? PATH_M1 : PATH_N1;
  const chips = isM1 ? CHIPS_M1 : CHIPS_N1;
  const accent = isM1 ? '#2563EB' : '#059669';

  return (
    <motion.div
      className="hero-bp"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-bp__mesh" style={{ '--bp-accent': accent }} aria-hidden />
      <svg className="hero-bp__svg" viewBox="0 0 380 160" role="img" aria-label={isM1 ? 'Schéma berline homologation' : 'Schéma utilitaire homologation'}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.15" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0891B2" stopOpacity="0.35" />
          </linearGradient>
          <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.35" opacity="0.12" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${gridId})`} color="#0f172a" />
        <motion.path
          d={path}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.5 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0.65, 1, 0.65] }}
          transition={{
            pathLength: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.35 },
            opacity: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
        <motion.path
          d={path}
          fill="none"
          stroke={accent}
          strokeWidth="0.85"
          style={{ transform: 'translate(2px, 3px)' }}
          initial={{ opacity: 0.12 }}
          animate={{ opacity: [0.12, 0.32, 0.12] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
      <FloatingChip label={chips[0]} style={{ top: '8%', left: '4%' }} delay={0} />
      <FloatingChip label={chips[1]} style={{ top: '18%', right: '6%' }} delay={0.4} />
      <FloatingChip label={chips[2]} style={{ bottom: '22%', left: '8%' }} delay={0.8} />
      <FloatingChip label={chips[3]} style={{ bottom: '12%', right: '10%' }} delay={1.2} />
      <FloatingChip label={chips[4]} style={{ top: '42%', right: '2%' }} delay={1.6} />
      <div className="hero-bp__legend">
        <span className="hero-bp__legend-dot" style={{ background: accent }} />
        {isM1 ? 'Parcours homologation — VP (M1)' : 'Parcours homologation — utilitaire (N1)'}
      </div>
    </motion.div>
  );
}
