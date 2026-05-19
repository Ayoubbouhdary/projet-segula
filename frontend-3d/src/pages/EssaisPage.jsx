import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart2, CheckCircle, Clock, ArrowLeft } from 'lucide-react';

export default function EssaisPage() {
  const navigate = useNavigate();
  return (
    <div className="page-pad">
      <button type="button" className="back-link" onClick={() => navigate('/')} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Retour au tableau de bord
      </button>
      <div className="section-header">
        <h1 className="page-h1">Campagnes d'Essais</h1>
        <p className="page-lead">Suivi des essais d'homologation et rapports de performance NVH, CO2 et Sécurité.</p>
      </div>

      <div className="card-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', background: '#ecfdf5', borderRadius: '12px', color: '#10b981' }}>
              <CheckCircle size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 800 }}>Essais validés</div>
              <div className="muted">Derniers 30 jours</div>
            </div>
            <div style={{ marginLeft: 'auto', fontSize: '1.5rem', fontWeight: 800 }}>12</div>
          </div>
          <div style={{ height: '4px', background: '#f1f5f9', borderRadius: '2px' }}>
            <div style={{ width: '85%', height: '100%', background: '#10b981', borderRadius: '2px' }}></div>
          </div>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', background: '#fffbeb', borderRadius: '12px', color: '#f59e0b' }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 800 }}>En cours</div>
              <div className="muted">Campagnes actives</div>
            </div>
            <div style={{ marginLeft: 'auto', fontSize: '1.5rem', fontWeight: 800 }}>4</div>
          </div>
          <div style={{ height: '4px', background: '#f1f5f9', borderRadius: '2px' }}>
            <div style={{ width: '40%', height: '100%', background: '#f59e0b', borderRadius: '2px' }}></div>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Planning des essais à venir</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { date: '15 Mai', car: 'Peugeot 308 PHEV', test: 'R51 Bruit' },
            { date: '17 Mai', car: 'Opel Astra ICE',    test: 'WLTP Émissions' },
            { date: '20 Mai', car: 'Citroën C5 X',      test: 'R10 CEM' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ width: '80px', fontWeight: 700 }}>{item.date}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{item.car}</div>
                <div className="muted" style={{ fontSize: '0.85rem' }}>{item.test}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
