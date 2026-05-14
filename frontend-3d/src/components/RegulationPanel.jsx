import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileDown, ChevronDown, FileText } from 'lucide-react';
import {
  REGULATION_CATEGORIES,
  getRegulationsForVehicleType,
  hasDifference,
} from '../data/regulations';
import { getComponent } from '../data/components3D';

function StatusBadge({ demoStatus }) {
  // Supprim├® selon la demande utilisateur
  return null;
}

export function PdfViewerModal({ reg, onClose }) {
  if (!reg) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999, background: 'rgba(15, 23, 42, 0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{
        background: '#fff', width: '100%', maxWidth: '900px', height: '90vh',
        borderRadius: '12px', display: 'flex', flexDirection: 'column', overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
      }}>
        {/* Header */}
        <div style={{
          padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', 
          justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText size={28} color="#dc2626" />
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{reg.code} - {reg.name}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>Fiche de Synth├¿se et Guide de Consultation</div>
            </div>
          </div>
          <button onClick={onClose} style={{ padding: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}>
            <X size={28} />
          </button>
        </div>
        
        {/* Fake PDF Content */}
        <div style={{ flex: 1, padding: '2rem 10%', overflowY: 'auto', background: '#cbd5e1' }}>
          <div style={{ 
            background: '#fff', minHeight: '100%', padding: '4rem', 
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', borderRadius: '4px' 
          }}>
            <h1 style={{ textAlign: 'center', color: '#1e293b', marginBottom: '2rem', borderBottom: '3px solid #dc2626', paddingBottom: '1rem', letterSpacing: '0.05em' }}>
              FICHE DE SYNTH├êSE - R├êGLEMENT OFFICIEL
            </h1>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', fontSize: '0.9rem', color: '#475569' }}>
              <div><strong>R├¿glement :</strong> {reg.code}</div>
            </div>

            <h3 style={{ marginTop: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>1. Description D├®taill├®e du R├¿glement</h3>
            <div style={{ marginTop: '1rem', lineHeight: 1.7, color: '#334155', textAlign: 'justify', whiteSpace: 'pre-line' }}>
              {reg.detailedDescription || reg.summary}
            </div>
            
            {reg.pdfContent && (
              <>
                <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>2. Proc├®dure d'Essai (M├®thodologie)</h3>
                <div style={{ marginTop: '1rem', lineHeight: 1.7, color: '#334155', textAlign: 'justify', whiteSpace: 'pre-line' }}>
                  {reg.pdfContent.procedure}
                </div>
              </>
            )}
            
            <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>
              {reg.pdfContent ? '3.' : '2.'} Exigences d'homologation techniques
            </h3>
            <ul style={{ marginTop: '1.5rem', lineHeight: 2, color: '#334155', listStyleType: 'square', paddingLeft: '1.5rem' }}>
              {reg.conditions.map((c, i) => (
                <li key={i}><strong>{c.param} :</strong> {c.value} <span style={{color: '#94a3b8', fontSize: '0.85em'}}>({c.applicableTo.join(', ')})</span></li>
              ))}
            </ul>

            {reg.pdfContent && (
              <>
                <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>4. Points Cl├®s & Crit├¿res d'├ëvaluation</h3>
                <ul style={{ marginTop: '1.5rem', lineHeight: 2, color: '#334155', listStyleType: 'square', paddingLeft: '1.5rem' }}>
                  {reg.pdfContent.pointsCles.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>

                <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>5. Historique & Application</h3>
                <div style={{ marginTop: '1rem', lineHeight: 1.7, color: '#334155', textAlign: 'justify', whiteSpace: 'pre-line' }}>
                  {reg.pdfContent.historique}
                </div>

                {reg.pdfContent.implications && (
                  <>
                    <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>6. Implications Industrielles & Ing├®nierie</h3>
                    <div style={{ marginTop: '1rem', lineHeight: 1.7, color: '#334155', textAlign: 'justify', whiteSpace: 'pre-line' }}>
                      {reg.pdfContent.implications}
                    </div>
                  </>
                )}

                {reg.pdfContent.annexes && (
                  <>
                    <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', color: '#0f172a' }}>7. Annexes Techniques & D├®rogations</h3>
                    <ul style={{ marginTop: '1.5rem', lineHeight: 2, color: '#334155', listStyleType: 'square', paddingLeft: '1.5rem' }}>
                      {reg.pdfContent.annexes.map((anx, i) => (
                        <li key={i}>{anx}</li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}

function ApplicabilityBadge({ reg }) {
  const m1 = reg.applicableTo.includes('M1');
  const n1 = reg.applicableTo.includes('N1');
  let label = 'M1 + N1';
  let cls = 'rp-badge rp-badge-both';
  if (m1 && !n1) { label = 'M1 uniquement'; cls = 'rp-badge rp-badge-m1'; }
  else if (!m1 && n1) { label = 'N1 uniquement'; cls = 'rp-badge rp-badge-n1only'; }
  return <span className={cls}>{label}</span>;
}

function ConditionRow({ condition, vehicleType }) {
  if (!condition.applicableTo.includes(vehicleType)) return null;
  return (
    <tr className="rp-tr">
      <td className="rp-td rp-td-muted">{condition.param}</td>
      <td className="rp-td rp-td-val">{condition.value}</td>
    </tr>
  );
}

function RegulationAccordionItem({
  reg,
  vehicleType,
  open,
  onToggle,
  compareMode,
  onOpenPdf,
}) {
  const cat = REGULATION_CATEGORIES[reg.category] || { icon: '­ƒôï' };
  const differs = hasDifference(reg.key);

  return (
    <div className={`rp-acc ${open ? 'rp-acc-open' : ''}`}>
      <button type="button" className="rp-acc-head" onClick={() => onToggle(reg.key)}>
        <div className="rp-acc-title">
          <span className="rp-acc-icon">{cat.icon}</span>
          <div>
            <div className="rp-acc-line">
              <span className="rp-code">{reg.code}</span>
              <span className="rp-sep">ÔÇö</span>
              <span className="rp-name">{reg.name}</span>
              <ApplicabilityBadge reg={reg} />
            </div>
            {differs && compareMode && (
              <div className="rp-diff-hint">Seuils diff├®renci├®s M1 / N1 dans le tableau</div>
            )}
          </div>
        </div>
        <ChevronDown className={`rp-chev ${open ? 'rp-chev-open' : ''}`} size={18} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="rp-acc-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <p className="rp-summary">{reg.summary}</p>
            <div className="rp-sub">Conditions d&apos;essai</div>
            <table className="rp-table">
              <tbody>
                {reg.conditions.map((c, i) => (
                  <ConditionRow key={i} condition={c} vehicleType={vehicleType} />
                ))}
              </tbody>
            </table>
            {vehicleType === 'M1' && reg.specificM1?.length > 0 && (
              <div className="rp-specific">
                <div className="rp-specific-title">Sp├®cificit├®s M1</div>
                <ul>
                  {reg.specificM1.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {vehicleType === 'N1' && reg.specificN1?.length > 0 && (
              <div className="rp-specific rp-specific-n1">
                <div className="rp-specific-title">Sp├®cificit├®s N1</div>
                <ul>
                  {reg.specificN1.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Bouton pour ouvrir la fiche de synth├¿se PDF */}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
              <button 
                type="button" 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenPdf(reg);
                }}
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', 
                  padding: '0.75rem 1rem', background: 'rgba(37, 99, 235, 0.04)', 
                  color: 'var(--accent-blue)', border: '1px dashed rgba(37, 99, 235, 0.3)', 
                  borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.5)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(37, 99, 235, 0.04)';
                  e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
                }}
              >
                <FileText size={16} strokeWidth={2.5} /> Consulter la fiche de synth├¿se PDF ({reg.code})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function RegulationPanel({
  vehicle,
  vehicleType,
  activeComponentId,
  onClose,
  onExportPdf,
}) {
  const [compareMode, setCompareMode] = useState(false);
  const [openKeys, setOpenKeys] = useState(() => new Set());
  const [selectedPdfReg, setSelectedPdfReg] = useState(null);
  const list = useMemo(() => getRegulationsForVehicleType(vehicleType), [vehicleType]);
  const refs = useRef({});

  const toggleKey = useCallback((key) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!activeComponentId) return;
    const comp = getComponent(activeComponentId);
    const keys = comp?.regulationIds || [];
    if (keys.length === 0) return;
    setOpenKeys((prev) => {
      const next = new Set(prev);
      keys.forEach((k) => next.add(k));
      return next;
    });
    const first = keys[0];
    requestAnimationFrame(() => {
      const el = refs.current[first];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }, [activeComponentId]);

  const hasAnyDiff = list.some((r) => hasDifference(r.key));

  return (
    <motion.aside
      className="regulation-panel"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.25 }}
    >
      <div className="rp-header">
        <div>
          <div className="rp-kicker">V├®hicule s├®lectionn├®</div>
          <h2 className="rp-h2">{vehicle?.name}</h2>
          <div className="rp-meta">
            <span className={`rp-type-tag ${vehicleType === 'M1' ? 'm1' : 'n1'}`}>{vehicleType}</span>
            <span className="rp-engine">{vehicle?.engineLabel}</span>
          </div>
        </div>
        {onClose && (
          <button type="button" className="rp-icon-btn" onClick={onClose} aria-label="Fermer">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="rp-toolbar">
        {hasAnyDiff && (
          <label className="rp-compare">
            <input
              type="checkbox"
              checked={compareMode}
              onChange={(e) => setCompareMode(e.target.checked)}
            />
            Afficher les ├®carts M1 / N1
          </label>
        )}
      </div>

      <div className="rp-scroll">
        {list.map((reg) => (
          <div key={reg.key} ref={(el) => { refs.current[reg.key] = el; }}>
            <RegulationAccordionItem
              reg={reg}
              vehicleType={vehicleType}
              compareMode={compareMode}
              open={openKeys.has(reg.key)}
              onToggle={toggleKey}
              onOpenPdf={setSelectedPdfReg}
            />
          </div>
        ))}
      </div>

      <div className="rp-footer">
        <button type="button" className="rp-pdf-btn" onClick={onExportPdf}>
          <FileDown size={18} />
          Exporter PDF (Liste)
        </button>
      </div>

      {selectedPdfReg && (
        <PdfViewerModal reg={selectedPdfReg} onClose={() => setSelectedPdfReg(null)} />
      )}
    </motion.aside>
  );
}
