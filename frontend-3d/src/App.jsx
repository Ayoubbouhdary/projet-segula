import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import keycloak from './Keycloak';
import MainLayout from './layout/MainLayout';
import HomeDashboard from './pages/HomeDashboard';
import VehiclesPage from './pages/VehiclesPage';
import VehicleViewer from './pages/VehicleViewer';
import RegulationsPage from './pages/RegulationsPage';
import EssaisPage from './pages/EssaisPage';
import { VehicleTypeProvider } from './context/VehicleTypeContext';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    keycloak.init({ 
      onLoad: 'login-required',
      checkLoginIframe: false,
      pkceMethod: 'S256'
    })
    .then(auth => {
      setAuthenticated(auth);
      setInitialized(true);
    })
    .catch(error => {
      console.error('Erreur Keycloak', error);
      setInitialized(true);
    });
  }, []);

  if (!initialized) {
    return (
      <div className="boot-screen">
        <div className="boot-text">Connexion sécurisée Stellantis...</div>
        <div className="boot-spin"></div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="boot-screen">
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ color: '#ef4444' }}>Accès Refusé</h2>
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Authentification requise.</p>
          <button onClick={() => keycloak.login()} className="reg-card-btn" style={{ marginTop: '2rem' }}>
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <VehicleTypeProvider>
        <Routes>
          <Route element={<MainLayout keycloak={keycloak} />}>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/vehicules" element={<VehiclesPage />} />
            <Route path="/vehicule/:vehicleId" element={<VehicleViewer />} />
            <Route path="/reglements" element={<RegulationsPage />} />
            <Route path="/essais" element={<EssaisPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </VehicleTypeProvider>
    </BrowserRouter>
  );
}

export default App;
