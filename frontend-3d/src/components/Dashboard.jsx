import React from 'react';
import { 
  Home, FileText, BarChart2, FileOutput, Layers, 
  CheckCircle, XCircle, ChevronDown, Search, RefreshCw,
  CarFront, Bot, Check, Clock
} from 'lucide-react';

export default function Dashboard({ keycloak }) {
  
  const regulations = [
    { id: '1', code: 'R51', name: 'Bruit', desc: 'Bruit', status: 'Validé', statColor: 'status-success', date: '16/05/2024', badge: 'bg-green-soft' },
    { id: '2', code: 'WLTP', name: 'Émissions', desc: 'Émissions', status: 'En Cours...', statColor: 'status-warning', date: '20/05/2024', badge: 'bg-yellow-soft' },
    { id: '3', code: 'ADAS', name: 'Assistance', desc: 'Assistance', status: 'Échec', statColor: 'status-danger', date: '14/05/2024', badge: 'bg-orange-soft' },
    { id: '4', code: 'Puissance', name: 'Puissance', desc: 'Puissance', status: 'Validé', statColor: 'status-success', date: '10/05/2024', badge: 'bg-gray-soft' },
    { id: '5', code: 'CEM', name: 'Compatibilité Electromagnétique', desc: 'Compatibilité Electromagnétique', status: 'Validé', statColor: 'status-success', date: '08/05/2024', badge: 'bg-gray-soft' }
  ];

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ marginBottom: '3rem', color: '#0f4a8a' }}>
          <Layers size={36} />
        </div>
        <div className="sidebar-item active">
          <Home size={24} />
          <span>Dashboard</span>
        </div>
        <div className="sidebar-item">
          <FileText size={24} />
          <span>Règlements</span>
        </div>
        <div className="sidebar-item">
          <BarChart2 size={24} />
          <span>Essais</span>
        </div>
        <div className="sidebar-item">
          <FileOutput size={24} />
          <span>Rapports</span>
        </div>
      </aside>

      {/* Main Container */}
      <main className="main-wrapper">
        
        {/* Top Navbar */}
        <header className="top-navbar" style={{ padding: '0.5rem 2rem', background: '#ffffff', borderBottom: '1px solid #e2e8f0', height: 'auto', minHeight: '70px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Logo Officiel de Stellantis */}
            <img 
              src="/stellantis-logo.svg" 
              alt="Logo Officiel Stellantis" 
              style={{ height: '35px', objectFit: 'contain' }} 
            />
          </div>
          <div className="user-profile">
            {/* Logo Officiel Stellantis à la place de MonLogo */}
            <img 
              src="/stellantis-logo.svg" 
              alt="Sigle Stellantis" 
              style={{ height: '20px', objectFit: 'contain', marginRight: '0.5rem' }} 
            />
            {keycloak?.tokenParsed?.preferred_username ? (
              <span style={{ fontSize: '0.9rem', color: '#64748b' }}>{keycloak.tokenParsed.name || 'Ingénieur'}</span>
            ) : null}
            <ChevronDown size={16} color="#64748b" style={{ marginLeft: '0.5rem' }} />
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="page-content">
          <h1 className="page-title">Dashboard Homologation</h1>
          <p className="page-subtitle">Plateforme d'Essais & Homologation</p>

          {/* Stats Row */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-left">
                <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}><Layers size={20} /></div>
                <span className="stat-title">Total Règlements</span>
              </div>
              <span className="stat-value">24</span>
            </div>
            
            <div className="stat-card">
              <div className="stat-left">
                <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}><CheckCircle size={20} /></div>
                <span className="stat-title">Tests en Cours</span>
              </div>
              <span className="stat-value">4</span>
            </div>
            
            <div className="stat-card">
              <div className="stat-left">
                <div className="stat-icon" style={{ background: '#dcfce7', color: '#16a34a' }}><CheckCircle size={20} /></div>
                <span className="stat-title">Tests Validés</span>
              </div>
              <span className="stat-value">16</span>
            </div>
            
            <div className="stat-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: '0.5rem' }}>
              <div className="stat-left" style={{ width: '100%' }}>
                <div className="stat-icon" style={{ background: '#fee2e2', color: '#dc2626', width: '30px', height: '30px' }}><XCircle size={16} /></div>
                <span className="stat-title">Tests Échoués</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden', marginTop: '4px' }}>
                <div style={{ width: '15%', height: '100%', background: '#3b82f6' }}></div>
              </div>
            </div>
          </div>

          {/* Middle Row */}
          <div className="middle-row">
            {/* Table Card */}
            <div className="dashboard-card">
              <div className="card-title-header">
                <span>Suivi des Règlements</span>
                <div style={{ display: 'flex', gap: '0.75rem', color: '#94a3b8' }}>
                  <Search size={18} cursor="pointer" />
                  <RefreshCw size={18} cursor="pointer" />
                </div>
              </div>
              
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Règlement</th>
                    <th>Description</th>
                    <th>Statut</th>
                    <th>Dernier Test</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {regulations.map(reg => (
                    <tr key={reg.id}>
                      <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className={`reg-badge ${reg.badge}`}>{reg.code}</span>
                        <span style={{ fontWeight: 600, color: '#1e293b' }}>{reg.name}</span>
                      </td>
                      <td style={{ color: '#64748b' }}>{reg.desc}</td>
                      <td>
                        <span className={`status-badge ${reg.statColor}`}>
                          {reg.status === 'Validé' && <Check size={14} />}
                          {reg.status === 'Échec' && <XCircle size={14} />}
                          {reg.status === 'En Cours...' && <Clock size={14} />}
                          {reg.status}
                        </span>
                      </td>
                      <td>{reg.date}</td>
                      <td style={{ color: '#cbd5e1', textAlign: 'right' }}><ChevronDown size={16} cursor="pointer" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Circular Progress Card */}
            <div className="dashboard-card">
              <div className="card-title-header">
                <span>Progression Globale</span>
              </div>
              <div className="circle-progress-container">
                <div className="circle-progress">
                  <div className="circle-inner">78%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="bottom-row">
            {/* IA Validation Card */}
            <div className="dashboard-card">
              <div className="card-title-header">
                <span>Validation finalisée avec IA</span>
                <div style={{ display: 'flex', gap: '0.75rem', color: '#94a3b8' }}>
                  <RefreshCw size={16} cursor="pointer" />
                  <Layers size={16} cursor="pointer" />
                </div>
              </div>
              <div className="car-validation-box">
                <div className="validation-list" style={{ flex: 1 }}>
                  <div className="validation-item">
                    <CheckCircle className="check-icon" size={18} /> Pré-Test <span style={{ color: '#10b981', marginLeft: '0.5rem' }}>Effectué</span>
                  </div>
                  <div className="validation-item">
                    <CheckCircle className="check-icon" size={18} /> Essai Laboratoire <span style={{ color: '#10b981', marginLeft: '0.5rem' }}>Terminé</span>
                  </div>
                  <div className="validation-item">
                    <CheckCircle className="check-icon" size={18} /> Validation Finale <span style={{ color: '#10b981', marginLeft: '0.5rem' }}>Validée</span>
                  </div>
                  
                  <div style={{ marginTop: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '8px', fontSize: '0.8rem', lineHeight: '1.6' }}>
                    <p>Conformité sonore : 85% <Check size={14} color="#10b981" style={{ verticalAlign: 'middle' }} /></p>
                    <p>Émissions CO2 Analyse en cours... <Clock size={14} color="#f59e0b" style={{ verticalAlign: 'middle' }} /></p>
                    <p>Système ADAS : 2 anomalies détectées <XCircle size={14} color="#ef4444" style={{ verticalAlign: 'middle' }} /></p>
                    <p>Puissance Moteur : Conforme <Check size={14} color="#10b981" style={{ verticalAlign: 'middle' }} /></p>
                    <p>CEM : Validé <Check size={14} color="#10b981" style={{ verticalAlign: 'middle' }} /></p>
                  </div>
                </div>
                
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Simulated Car Image with Lucide */}
                    <div style={{ textAlign: 'center', color: '#0f4a8a', opacity: 0.8 }}>
                       <CarFront size={120} strokeWidth={1} />
                       <div style={{ marginTop: '1rem', background: 'rgba(59,130,246,0.1)', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                         <Bot size={14} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
                         IA Assistée
                       </div>
                    </div>
                </div>
              </div>
            </div>

            {/* AI Compliance Taux */}
            <div className="dashboard-card">
              <div className="card-title-header">
                <span>Taux de Conformité</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1.5rem' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: '8px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, color: '#0f4a8a', borderTopColor: '#e2e8f0', transform: 'rotate(-45deg)' }}>
                  <span style={{ transform: 'rotate(45deg)' }}>82%</span>
                </div>

                <div style={{ textAlign: 'center', color: '#64748b' }}>
                  <Bot size={48} color="#0f4a8a" style={{ opacity: 0.7 }} />
                  <p style={{ marginTop: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Analyse AI Active</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
