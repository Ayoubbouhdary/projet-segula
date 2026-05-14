import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, FileText, BarChart2, LogOut, Car, Truck } from 'lucide-react';
import { useVehicleType } from '../context/VehicleTypeContext';

function M1N1Switch() {
  const { vehicleType, setVehicleType } = useVehicleType();
  const isM1 = vehicleType === 'M1';

  return (
    <div className="nav-type-switch" role="group" aria-label="Type de véhicule">
      <motion.div
        className="nav-type-pill"
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        style={{
          position: 'absolute',
          top: 4,
          left: isM1 ? 4 : '50%',
          width: 'calc(50% - 4px)',
          bottom: 4,
          borderRadius: 12,
          background: isM1
            ? 'linear-gradient(135deg, #1D4ED8, #2563EB)'
            : 'linear-gradient(135deg, #047857, #10B981)',
          boxShadow: isM1
            ? '0 0 24px rgba(37,99,235,0.45)'
            : '0 0 24px rgba(16,185,129,0.4)',
        }}
      />
      <motion.button
        type="button"
        className={`nav-type-btn ${isM1 ? 'active' : ''}`}
        onClick={() => setVehicleType('M1')}
        whileTap={{ scale: 0.97 }}
      >
        <Car size={16} />
        <span>M1 — Voitures</span>
      </motion.button>
      <motion.button
        type="button"
        className={`nav-type-btn ${!isM1 ? 'active' : ''}`}
        onClick={() => setVehicleType('N1')}
        whileTap={{ scale: 0.97 }}
      >
        <Truck size={16} />
        <span>N1 — Utilitaires</span>
      </motion.button>
    </div>
  );
}

function userLabel(keycloak) {
  const p = keycloak?.tokenParsed || {};
  const name = p.name || p.preferred_username || 'Ingénieur';
  const roles = (keycloak?.realmAccess?.roles || []).filter(
    (r) => !['offline_access', 'uma_authorization', 'default-roles-stellantis'].includes(r)
  );
  const role = roles[0] || 'Utilisateur';
  return { name, role };
}

export default function MainLayout({ keycloak }) {
  const { pathname } = useLocation();
  const { name, role } = userLabel(keycloak);

  return (
    <div className="shell">
      <motion.header
        className="top-nav"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="top-nav-left">
          <NavLink to="/" className="top-nav-logo" end title="Accueil">
            <img
              src="/segula-logo.svg"
              alt="SEGULA Technologies"
              className="top-logo"
            />
          </NavLink>
          <M1N1Switch />
        </div>

        <nav className="top-nav-links" aria-label="Navigation principale">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'on' : ''}`} end>
            <Home size={17} />
            <span>Accueil</span>
          </NavLink>
          <NavLink to="/reglements" className={({ isActive }) => `nav-link ${isActive ? 'on' : ''}`}>
            <FileText size={17} />
            <span>Règlements</span>
          </NavLink>
          <NavLink to="/essais" className={({ isActive }) => `nav-link ${isActive ? 'on' : ''}`}>
            <BarChart2 size={17} />
            <span>Essais</span>
          </NavLink>
        </nav>

        <div className="top-nav-user">
          <div className="user-block">
            <div className="user-avatar">{name.slice(0, 1).toUpperCase()}</div>
            <div className="user-info">
              <div className="user-name">{name}</div>
              <div className="user-role">{role}</div>
            </div>
          </div>
          <button type="button" className="logout-btn" onClick={() => keycloak?.logout()} title="Déconnexion">
            <LogOut size={18} />
          </button>
        </div>
      </motion.header>

      <main className="shell-main">
        <motion.div
          key={pathname}
          className="shell-outlet"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
