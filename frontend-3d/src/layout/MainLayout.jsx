import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, FileText, BarChart2, LogOut, Car, Truck, Zap, Flame, Layers, ChevronDown } from 'lucide-react';
import { useVehicleType } from '../context/VehicleTypeContext';

const PROPULSIONS = [
  { key: 'BEV', label: 'Électrique', icon: Zap, color: '#10b981' },
  { key: 'ICE', label: 'Thermique', icon: Flame, color: '#f59e0b' },
  { key: 'PHEV', label: 'Hybride', icon: Layers, color: '#6366f1' },
];

function M1N1Switch() {
  const { vehicleType, setVehicleType } = useVehicleType();
  const isM1 = vehicleType === 'M1';
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleTypeClick = (type) => {
    if (vehicleType !== type) {
      setVehicleType(type);
      setOpenDropdown(true);
    } else {
      setOpenDropdown(!openDropdown);
    }
  };

  const selectPropulsion = (prop) => {
    setOpenDropdown(false);
    navigate(`/vehicules?type=${vehicleType}&propulsion=${prop}`);
  };

  return (
    <div className="nav-type-switch" role="group" aria-label="Type de véhicule" ref={dropdownRef} style={{ position: 'relative' }}>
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
        onClick={() => handleTypeClick('M1')}
        whileTap={{ scale: 0.97 }}
      >
        <Car size={16} />
        <span>M1 — Voitures</span>
        {isM1 && (
          <ChevronDown 
            size={14} 
            style={{ 
              marginLeft: 4, 
              transition: 'transform 0.2s', 
              transform: openDropdown ? 'rotate(180deg)' : 'rotate(0deg)' 
            }} 
          />
        )}
      </motion.button>
      <motion.button
        type="button"
        className={`nav-type-btn ${!isM1 ? 'active' : ''}`}
        onClick={() => handleTypeClick('N1')}
        whileTap={{ scale: 0.97 }}
      >
        <Truck size={16} />
        <span>N1 — Utilitaires</span>
        {!isM1 && (
          <ChevronDown 
            size={14} 
            style={{ 
              marginLeft: 4, 
              transition: 'transform 0.2s', 
              transform: openDropdown ? 'rotate(180deg)' : 'rotate(0deg)' 
            }} 
          />
        )}
      </motion.button>

      {/* Menu dropdown */}
      <AnimatePresence>
        {openDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="nav-dropdown-menu"
          >
            <div className="nav-dropdown-header">
              Motorisation {vehicleType}
            </div>
            {PROPULSIONS.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.key}
                  className="nav-dropdown-item"
                  onClick={() => selectPropulsion(p.key)}
                >
                  <Icon size={16} style={{ color: p.color }} />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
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
