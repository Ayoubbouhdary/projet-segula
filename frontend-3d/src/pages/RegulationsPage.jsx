import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, FileText, ChevronRight, ArrowLeft } from 'lucide-react';
import { REGULATIONS, REGULATION_DISPLAY_ORDER, REGULATION_CATEGORIES } from '../data/regulations';

const FILTERS = [
  { key: 'TOUS',      label: 'Tous',           match: () => true },
  { key: 'M1_N1',    label: 'M1 + N1',        match: r => r.applicableTo.includes('M1') && r.applicableTo.includes('N1') },
  { key: 'M1_ONLY',  label: 'M1 uniquement',  match: r => r.applicableTo.includes('M1') && !r.applicableTo.includes('N1') },
  { key: 'BRUIT',    label: 'Bruit',           match: r => r.category === 'ACOUSTIC' },
  { key: 'EMIS',     label: 'Émissions',       match: r => r.category === 'EMISSIONS' },
  { key: 'SECU',     label: 'Sécurité',        match: r => ['SAFETY_EXT','SAFETY_CRASH','BRAKING'].includes(r.category) },
  { key: 'ELEC',     label: 'Électronique',    match: r => ['ELECTROMAGNETIC','ADAS'].includes(r.category) },
];



function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '1.4rem' }}>
      <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 800, color: '#64748b', marginBottom: '0.5rem' }}>{title}</div>
      {children}
    </div>
  );
}

function RegulationModal({ reg, onClose }) {
  if (!reg) return null;
  const cat = REGULATION_CATEGORIES[reg.category];

  const isM1N1 = reg.applicableTo.includes('M1') && reg.applicableTo.includes('N1');

  return (
    <div
      style={{ position:'fixed',inset:0,zIndex:9999,background:'rgba(15,23,42,0.72)',backdropFilter:'blur(6px)',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity:0, scale:0.96, y:16 }}
        animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.96, y:16 }}
        transition={{ duration:0.2 }}
        style={{ background:'#fff',width:'100%',maxWidth:'700px',maxHeight:'88vh',borderRadius:'20px',display:'flex',flexDirection:'column',overflow:'hidden',boxShadow:'0 30px 70px rgba(0,0,0,0.28)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding:'1.4rem 1.75rem',borderBottom:'1px solid #e2e8f0',background:'#f8fafc',display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:'0.6rem',marginBottom:'0.55rem' }}>
              <span style={{ fontSize:'1.4rem' }}>{cat?.icon}</span>
              <span style={{ fontWeight:800,color:reg.color,fontSize:'1.25rem' }}>{reg.code}</span>
              <span style={{ fontWeight:700,color:'#0f172a',fontSize:'1rem' }}>— {reg.name}</span>
            </div>
            <div style={{ display:'flex',gap:'0.4rem',flexWrap:'wrap' }}>
              <span style={{ padding:'0.18rem 0.65rem',borderRadius:999,background:'#dbeafe',color:'#2563eb',fontSize:'0.72rem',fontWeight:700 }}>{cat?.label}</span>
              <span style={{ padding:'0.18rem 0.65rem',borderRadius:999,background: isM1N1 ? '#dbeafe' : '#fef3c7',color: isM1N1 ? '#2563eb' : '#b45309',fontSize:'0.72rem',fontWeight:700 }}>
                {isM1N1 ? 'M1 + N1' : 'M1 uniquement'}
              </span>

            </div>
          </div>
          <button onClick={onClose} style={{ background:'none',border:'none',cursor:'pointer',color:'#94a3b8',padding:'0.2rem' }}><X size={22}/></button>
        </div>

        {/* Body */}
        <div style={{ flex:1,overflowY:'auto',padding:'1.6rem 1.75rem' }}>
          <Section title="Résumé">
            <p style={{ color:'#334155',lineHeight:1.65,fontSize:'0.93rem' }}>{reg.summary}</p>
          </Section>

          {reg.detailedDescription && (
            <Section title="Description détaillée">
              <p style={{ color:'#334155',lineHeight:1.65,fontSize:'0.88rem',whiteSpace:'pre-line' }}>{reg.detailedDescription}</p>
            </Section>
          )}

          {reg.conditions?.length > 0 && (
            <Section title="Conditions d'essai">
              <table style={{ width:'100%',borderCollapse:'collapse',fontSize:'0.87rem' }}>
                <thead>
                  <tr style={{ background:'#f8fafc' }}>
                    {['Paramètre','Valeur','Applicable'].map(h=>(
                      <th key={h} style={{ padding:'0.55rem 0.75rem',textAlign:'left',color:'#475569',fontWeight:700,borderBottom:'1px solid #e2e8f0',fontSize:'0.78rem' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reg.conditions.map((c,i)=>(
                    <tr key={i} style={{ borderBottom:'1px solid #f1f5f9' }}>
                      <td style={{ padding:'0.55rem 0.75rem',color:'#64748b' }}>{c.param}</td>
                      <td style={{ padding:'0.55rem 0.75rem',fontWeight:600,color:'#0f172a' }}>{c.value}</td>
                      <td style={{ padding:'0.55rem 0.75rem' }}>
                        <span style={{ fontSize:'0.68rem',fontWeight:700,padding:'0.12rem 0.45rem',borderRadius:999,background:'#dbeafe',color:'#2563eb' }}>{c.applicableTo.join(' + ')}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          )}

          {reg.pdfContent?.procedure && (
            <Section title="Procédure d'essai">
              <p style={{ color:'#334155',lineHeight:1.65,fontSize:'0.88rem',whiteSpace:'pre-line' }}>{reg.pdfContent.procedure}</p>
            </Section>
          )}

          {reg.pdfContent?.pointsCles?.length > 0 && (
            <Section title="Points clés">
              <ul style={{ margin:0,paddingLeft:'1.2rem',color:'#334155',lineHeight:1.9 }}>
                {reg.pdfContent.pointsCles.map((pt,i)=><li key={i} style={{ fontSize:'0.88rem' }}>{pt}</li>)}
              </ul>
            </Section>
          )}

          {reg.pdfContent?.historique && (
            <Section title="Historique & Application">
              <p style={{ color:'#334155',lineHeight:1.65,fontSize:'0.88rem',whiteSpace:'pre-line' }}>{reg.pdfContent.historique}</p>
            </Section>
          )}

          {reg.pdfContent?.implications && (
            <Section title="Implications industrielles">
              <p style={{ color:'#334155',lineHeight:1.65,fontSize:'0.88rem',whiteSpace:'pre-line' }}>{reg.pdfContent.implications}</p>
            </Section>
          )}

          {reg.specificM1?.length > 0 && (
            <div style={{ padding:'1rem',background:'#eff6ff',borderRadius:'10px',border:'1px solid #bfdbfe',marginBottom:'1.2rem' }}>
              <div style={{ fontWeight:800,color:'#1d4ed8',marginBottom:'0.4rem',fontSize:'0.82rem' }}>Spécificités M1</div>
              <ul style={{ margin:0,paddingLeft:'1.2rem',color:'#1e40af',lineHeight:1.85 }}>
                {reg.specificM1.map((t,i)=><li key={i} style={{ fontSize:'0.87rem' }}>{t}</li>)}
              </ul>
            </div>
          )}

          {reg.pdfContent?.annexes?.length > 0 && (
            <Section title="Annexes techniques">
              <ul style={{ margin:0,paddingLeft:'1.2rem',color:'#334155',lineHeight:1.9 }}>
                {reg.pdfContent.annexes.map((a,i)=><li key={i} style={{ fontSize:'0.87rem' }}>{a}</li>)}
              </ul>
            </Section>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding:'1rem 1.75rem',borderTop:'1px solid #e2e8f0',display:'flex',justifyContent:'flex-end',gap:'0.75rem',background:'#fafafa' }}>
          <button onClick={onClose} style={{ padding:'0.55rem 1.1rem',border:'1px solid #e2e8f0',background:'#fff',borderRadius:'10px',cursor:'pointer',fontWeight:600,color:'#475569',fontSize:'0.88rem' }}>Fermer</button>
          {reg.pdfUrl && (
            <a href={reg.pdfUrl} target="_blank" rel="noreferrer" style={{ padding:'0.55rem 1.1rem',background:'var(--primary)',color:'#fff',border:'none',borderRadius:'10px',cursor:'pointer',fontWeight:700,textDecoration:'none',display:'flex',alignItems:'center',gap:'0.4rem',fontSize:'0.88rem' }}>
              <FileText size={15}/> Règlement UNECE officiel
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function RegulationsPage() {
  const navigate = useNavigate();
  const [search,       setSearch]       = useState('');
  const [activeFilter, setActiveFilter] = useState('TOUS');
  const [selectedReg,  setSelectedReg]  = useState(null);

  const allRegs = REGULATION_DISPLAY_ORDER.map(k => REGULATIONS[k]).filter(Boolean);

  const filtered = allRegs.filter(r => {
    const f = FILTERS.find(f => f.key === activeFilter);
    if (!f.match(r)) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return r.code.toLowerCase().includes(q) || r.name.toLowerCase().includes(q);
  });

  return (
    <div className="page-pad">
      <button type="button" className="back-link" onClick={() => navigate('/')} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Retour au tableau de bord
      </button>
      <h1 className="page-h1">Liste des règlements</h1>
      <p className="page-lead">Recherche et filtres — données de référence démo.</p>

      {/* Search */}
      <div style={{ position:'relative',marginBottom:'1.1rem' }}>
        <Search size={17} style={{ position:'absolute',left:13,top:'50%',transform:'translateY(-50%)',color:'#94a3b8' }}/>
        <input
          type="text" placeholder="Code ou mot-clé..."
          value={search} onChange={e=>setSearch(e.target.value)}
          style={{ width:'100%',padding:'0.65rem 1rem 0.65rem 2.4rem',border:'1px solid #e2e8f0',borderRadius:'10px',fontSize:'0.92rem',background:'#fff',outline:'none',fontFamily:'Inter,sans-serif' }}
        />
      </div>

      {/* Filter chips */}
      <div style={{ display:'flex',gap:'0.45rem',flexWrap:'wrap',marginBottom:'1.5rem' }}>
        {FILTERS.map(f => (
          <button key={f.key} onClick={()=>setActiveFilter(f.key)} style={{
            padding:'0.38rem 1rem',borderRadius:999,border:'1px solid',
            fontWeight:600,fontSize:'0.82rem',cursor:'pointer',transition:'all 0.15s',
            fontFamily:'Inter,sans-serif',
            background: activeFilter===f.key ? 'var(--primary)' : '#fff',
            color:       activeFilter===f.key ? '#fff' : '#475569',
            borderColor: activeFilter===f.key ? 'var(--primary)' : '#e2e8f0',
          }}>{f.label}</button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background:'#fff',borderRadius:'14px',border:'1px solid #e2e8f0',overflow:'hidden',boxShadow:'0 2px 10px rgba(15,23,42,0.05)' }}>
        <table style={{ width:'100%',borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'#f8fafc',borderBottom:'1px solid #e2e8f0' }}>
              {['CODE','NOM','CATÉGORIE','APPLICABLE',''].map(h=>(
                <th key={h} style={{ padding:'0.8rem 1rem',textAlign:'left',fontSize:'0.68rem',fontWeight:800,color:'#64748b',letterSpacing:'0.07em',textTransform:'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((reg,i) => {

              const cat    = REGULATION_CATEGORIES[reg.category];
              const isM1N1 = reg.applicableTo.includes('M1') && reg.applicableTo.includes('N1');
              return (
                <tr key={reg.key}
                  style={{ borderBottom: i<filtered.length-1 ? '1px solid #f1f5f9':'none',transition:'background 0.12s',cursor:'default' }}
                  onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                >
                  <td style={{ padding:'0.8rem 1rem' }}>
                    <span style={{ fontWeight:700,color:reg.color,fontSize:'0.88rem' }}>{reg.code}</span>
                  </td>
                  <td style={{ padding:'0.8rem 1rem',fontWeight:600,color:'#0f172a',fontSize:'0.88rem' }}>{reg.name}</td>
                  <td style={{ padding:'0.8rem 1rem',color:'#64748b',fontSize:'0.83rem' }}>{cat?.label || reg.category}</td>
                  <td style={{ padding:'0.8rem 1rem' }}>
                    {isM1N1
                      ? <span style={{ fontSize:'0.8rem',fontWeight:700 }}><span style={{color:'#2563eb'}}>M1</span> + <span style={{color:'#16a34a'}}>N1</span></span>
                      : <span style={{ fontSize:'0.8rem',fontWeight:700,color:'#b45309' }}>M1</span>}
                  </td>

                  <td style={{ padding:'0.8rem 1rem',textAlign:'right' }}>
                    <button
                      onClick={()=>setSelectedReg(reg)}
                      style={{ display:'inline-flex',alignItems:'center',gap:'0.3rem',padding:'0.38rem 0.85rem',borderRadius:8,border:'1px solid #e2e8f0',background:'#fff',color:'var(--primary)',fontWeight:700,fontSize:'0.78rem',cursor:'pointer',fontFamily:'Inter,sans-serif',transition:'all 0.15s' }}
                      onMouseEnter={e=>{e.currentTarget.style.background='var(--primary)';e.currentTarget.style.color='#fff';e.currentTarget.style.borderColor='var(--primary)';}}
                      onMouseLeave={e=>{e.currentTarget.style.background='#fff';e.currentTarget.style.color='var(--primary)';e.currentTarget.style.borderColor='#e2e8f0';}}
                    >
                      Accéder à la fiche <ChevronRight size={13}/>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding:'3rem',textAlign:'center',color:'#94a3b8',fontSize:'0.95rem' }}>Aucun règlement trouvé.</div>
        )}
      </div>

      <AnimatePresence>
        {selectedReg && <RegulationModal reg={selectedReg} onClose={()=>setSelectedReg(null)}/>}
      </AnimatePresence>
    </div>
  );
}
