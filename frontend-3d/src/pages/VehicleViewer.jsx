import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useGLTF } from '@react-three/drei';
import Vehicle3D from '../components/Vehicle3D';
import RegulationPanel from '../components/RegulationPanel';
import { fetchVehicleByCode } from '../api/apiClient';
import { useVehicleType } from '../context/VehicleTypeContext';
import { getVehicleById } from '../data/vehicleData';

export default function VehicleViewer() {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const { setVehicleType } = useVehicleType();
  const [activeComponentId, setActiveComponentId] = useState(null);
  const [systemsNote, setSystemsNote] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  // ── SOLUTION 2 : Preload GLB en PARALLÈLE de l'appel API ──────────────────
  // On connaît le vehicleId dès l'URL → on récupère le modelFile localement
  // sans attendre la réponse du backend, et on démarre le téléchargement GLB
  // immédiatement (useGLTF met le fichier en cache pour le composant Vehicle3D).
  useEffect(() => {
    const localVehicle = getVehicleById(vehicleId);
    const modelFile = localVehicle?.modelFile;
    if (modelFile) {
      useGLTF.preload(`/models/${modelFile}`);
    }
  }, [vehicleId]);
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchVehicleByCode(vehicleId).then((data) => {
      if (!active) return;
      if (data) {
        setVehicle(data);
        if (data?.type) setVehicleType(data.type);
        // Preload aussi avec le modelFile de l'API (au cas où différent du local)
        if (data.modelFile) useGLTF.preload(`/models/${data.modelFile}`);
      } else {
        // Fallback sur les données locales (API hors ligne)
        const local = getVehicleById(vehicleId);
        if (local) {
          setVehicle({
            ...local,
            displacement: local.specs?.displacement,
            power: local.specs?.power,
            emissionNorm: local.specs?.emissionNorm,
            transmission: local.specs?.transmission,
          });
          setVehicleType(local.type);
        }
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, [vehicleId, setVehicleType]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await fetch('/api/systems');
        if (!r.ok) return;
        const data = await r.json();
        if (!cancelled && Array.isArray(data) && data.length) {
          const names = data.slice(0, 3).map((s) => s.name).join(', ');
          setSystemsNote(`Catalogue API : ${names}${data.length > 3 ? '…' : ''}`);
        }
      } catch {
        /* API hors ligne */
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="page-pad">
        <div style={{ padding: '3rem', textAlign: 'center', background: '#f8fafc', borderRadius: '12px' }}>
          <div style={{ animation: 'pulse 1.5s infinite', color: 'var(--accent-blue)', fontSize: '1.2rem', fontWeight: 600 }}>
            Chargement du véhicule…
          </div>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="page-pad">
        <p className="muted">Véhicule introuvable en base de données.</p>
        <Link to="/vehicules">Retour aux véhicules</Link>
      </div>
    );
  }

  const motorSummary = (
    <>
      <div><strong>Type :</strong> {vehicle.propulsion}</div>
      <div><strong>Cylindrée / puissance :</strong> {vehicle.displacement || '—'} · {vehicle.power || '—'}</div>
      <div><strong>Norme dépollution :</strong> {vehicle.emissionNorm || '—'}</div>
      <div><strong>Transmission :</strong> {vehicle.transmission || '—'}</div>
      {systemsNote && <div style={{ marginTop: 8, opacity: 0.85 }}>{systemsNote}</div>}
    </>
  );

  return (
    <div className="page-pad viewer-page">
      <div className="viewer-toolbar">
        <button type="button" className="back-link" onClick={() => navigate('/')}>
          <ArrowLeft size={18} /> Retour au tableau de bord
        </button>
        <div className="viewer-title-block">
          <span className="chip-type">{vehicle.type}</span>
          <h1 className="viewer-h1">{vehicle.name}</h1>
        </div>
      </div>

      <div className="viewer-split">
        <div className="viewer-3d">
          <Vehicle3D
            modelFile={vehicle.modelFile || 'peugeot_208.glb'}
            modelName={vehicle.name}
            vehicleType={vehicle.type}
            activeComponentId={activeComponentId}
            onComponentSelect={setActiveComponentId}
            motorSummary={motorSummary}
          />
        </div>
        <div className="viewer-panel-wrap">
          <RegulationPanel
            vehicle={vehicle}
            vehicleType={vehicle.type}
            activeComponentId={activeComponentId}
            onExportPdf={() => globalThis.print()}
          />
        </div>
      </div>
    </div>
  );
}

