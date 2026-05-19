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
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  // Preload GLB en parallèle de l'appel API
  useEffect(() => {
    const localVehicle = getVehicleById(vehicleId);
    const modelFile = localVehicle?.modelFile;
    if (modelFile) {
      useGLTF.preload(`/models/${modelFile}`);
    }
  }, [vehicleId]);

  useEffect(() => {
    let active = true;
    setLoading(true);

    // D'abord, charger les données locales immédiatement pour éviter la page vide
    const localVehicle = getVehicleById(vehicleId);
    if (localVehicle) {
      const normalized = {
        ...localVehicle,
        code: localVehicle.id,
        name: `Véhicule ${localVehicle.propulsion || 'ICE'}`,
        displacement: localVehicle.specs?.displacement,
        power: localVehicle.specs?.power,
        emissionNorm: localVehicle.specs?.emissionNorm,
        transmission: localVehicle.specs?.transmission,
      };
      if (active) {
        setVehicle(normalized);
        setVehicleType(localVehicle.type);
        setLoading(false);
      }
      if (localVehicle.modelFile) {
        useGLTF.preload(`/models/${localVehicle.modelFile}`);
      }
    }

    // Ensuite essayer l'API (enrichissement des données)
    fetchVehicleByCode(vehicleId).then((data) => {
      if (!active) return;
      if (data && data.id) {
        // Priorité locale pour modelFile (nos fichiers optimisés existent localement)
        const mergedModelFile = localVehicle?.modelFile || data.modelFile || 'peugeot_208.glb';
        const prop = data.propulsion || localVehicle?.propulsion || 'ICE';
        setVehicle({
          ...data,
          name: `Véhicule ${prop}`,
          modelFile: mergedModelFile,
          displacement: data.displacement || localVehicle?.specs?.displacement,
          power: data.power || localVehicle?.specs?.power,
          emissionNorm: data.emissionNorm || localVehicle?.specs?.emissionNorm,
          transmission: data.transmission || localVehicle?.specs?.transmission,
        });
        if (data?.type) setVehicleType(data.type);
        if (mergedModelFile) useGLTF.preload(`/models/${mergedModelFile}`);
      } else if (!localVehicle) {
        // Ni l'API ni le local ne connaissent ce véhicule
        setVehicle(null);
      }
      setLoading(false);
    }).catch(() => {
      // L'API est hors ligne, on garde les données locales déjà chargées
      if (active) setLoading(false);
    });

    return () => { active = false; };
  }, [vehicleId, setVehicleType]);

  if (loading) {
    return (
      <div className="viewer-loading">
        <div className="viewer-loading-spinner" />
        <p>Chargement du véhicule…</p>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="viewer-loading">
        <p style={{ color: '#ef4444', fontWeight: 600 }}>Véhicule introuvable.</p>
        <Link to={`/propulsion/${vehicleType || 'M1'}`} style={{ color: 'var(--primary)', marginTop: '1rem', display: 'block' }}>
          ← Retour aux motorisations
        </Link>
      </div>
    );
  }

  const motorSummary = (
    <>
      <div><strong>Type :</strong> {vehicle.propulsion}</div>
      <div><strong>Cylindrée / puissance :</strong> {vehicle.displacement || '—'} · {vehicle.power || '—'}</div>
      <div><strong>Norme dépollution :</strong> {vehicle.emissionNorm || '—'}</div>
      <div><strong>Transmission :</strong> {vehicle.transmission || '—'}</div>
    </>
  );

  return (
    <div className="viewer-page">
      {/* ── Toolbar ── */}
      <div className="viewer-toolbar">
        <button type="button" className="back-link" onClick={() => navigate(`/propulsion/${vehicle.type || 'M1'}`)}>
          <ArrowLeft size={16} /> Retour aux motorisations
        </button>
        <div className="viewer-title-block">
          <span className="chip-type">{vehicle.type}</span>
          <h1 className="viewer-h1">{vehicle.name}</h1>
        </div>
      </div>

      {/* ── Split : 3D | Panneau ── */}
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
