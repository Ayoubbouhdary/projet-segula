import React, { useState, useEffect } from 'react';
import keycloak from './Keycloak';
import Dashboard from './components/Dashboard';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Initialisation de la sécurité au démarrage de l'appli React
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
      console.error('Erreur d\'initialisation Keycloak', error);
      setInitialized(true);
    });
  }, []);

  if (!initialized) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white' }}>
        <p style={{ color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '1rem' }}>Connexion sécurisée Stellantis...</p>
        <div style={{ width: '50px', height: '50px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  if (authenticated) {
    return (
      <Dashboard keycloak={keycloak} />
    );
  }

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: 'red' }}>Accès Refusé</h2>
        <p style={{ marginTop: '1rem', color: '#94a3b8' }}>Vous devez vous authentifier via le portail sécurité.</p>
        <button 
          onClick={() => keycloak.login()} 
          style={{ marginTop: '2rem', padding: '0.8rem 2rem', background: 'var(--primary)', border: 'none', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Se connecter
        </button>
      </div>
    </div>
  );
}

export default App;
