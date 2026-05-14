import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Filter } from 'lucide-react';
import { REGULATIONS, REGULATION_DISPLAY_ORDER, REGULATION_CATEGORIES } from '../data/regulations';
import { useVehicleType } from '../context/VehicleTypeContext';

export default function RegulationsPage() {
  const { vehicleType } = useVehicleType();
  const [searchTerm, setSearchTerm] = React.useState('');

  const regs = REGULATION_DISPLAY_ORDER
    .map(key => REGULATIONS[key])
    .filter(r => r.applicableTo.includes(vehicleType))
    .filter(r => 
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      r.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="page-pad">
      <div className="section-header">
        <h1 className="page-h1">Référentiel Réglementaire</h1>
        <p className="page-lead">Base de données complète des règlements UNECE et UE applicables à la catégorie {vehicleType}.</p>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Search size={20} color="var(--text-muted)" />
        <input 
          type="text" 
          placeholder="Rechercher un règlement (ex: R51, Bruit...)" 
          className="search-input"
          style={{ border: 'none', outline: 'none', flex: 1, fontSize: '1rem' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card-grid">
        {regs.map(reg => {
          const Cat = REGULATION_CATEGORIES[reg.category];
          return (
            <motion.div key={reg.key} className="glass-card" whileHover={{ y: -4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: reg.color, fontWeight: 800 }}>{reg.code}</span>
                <span className="chip-type">{Cat.label}</span>
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>{reg.name}</h3>
              <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>{reg.summary}</p>
              <button className="reg-card-btn" style={{ width: '100%' }}>Accéder à la fiche</button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
