import React, { useMemo } from 'react';

export default function RegulationPanel({
  vehicle,
  vehicleType,
  activeComponentId,
  onExportPdf,
}) {
  const title = useMemo(() => {
    const name = vehicle?.name || 'Véhicule';
    const type = vehicleType || vehicle?.type || '—';
    return `${name} • ${type}`;
  }, [vehicle?.name, vehicleType, vehicle?.type]);

  // Basic fields (API/local model inconsistencies are handled with fallbacks)
  const summaryRows = [
    { label: 'Displacement', value: vehicle?.displacement ?? vehicle?.specs?.displacement ?? '—' },
    { label: 'Power', value: vehicle?.power ?? vehicle?.specs?.power ?? '—' },
    { label: 'Emission norm', value: vehicle?.emissionNorm ?? vehicle?.specs?.emissionNorm ?? '—' },
    { label: 'Transmission', value: vehicle?.transmission ?? vehicle?.specs?.transmission ?? '—' },
  ];

  const systemsHint = useMemo(() => {
    if (!activeComponentId) return 'Sélectionnez un système (dans la vue 3D) pour afficher ses détails.';
    return `Détails pour le système sélectionné : ${activeComponentId}`;
  }, [activeComponentId]);

  return (
    <aside className="regulation-panel" aria-label="Regulations panel">
      <div className="regulation-header">
        <div className="regulation-title">
          <div style={{ fontSize: 12, opacity: 0.8 }}>Homologation</div>
          <div style={{ fontWeight: 800, marginTop: 2 }}>{title}</div>
        </div>

        <div className="regulation-actions">
          <button
            type="button"
            className="btn"
            onClick={onExportPdf}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(0,0,0,0.12)',
              color: 'inherit',
              cursor: 'pointer',
              fontWeight: 650,
            }}
          >
            Export PDF
          </button>
        </div>
      </div>

      <div className="regulation-body" style={{ marginTop: 14 }}>
        <div
          className="regulation-section"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: 12,
            padding: 14,
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 10 }}>Fiche véhicule</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
            {summaryRows.map((r) => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span style={{ opacity: 0.75 }}>{r.label}</span>
                <span style={{ fontWeight: 700 }}>{String(r.value)}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div
          className="regulation-section"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: 12,
            padding: 14,
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 10 }}>Règlementations</div>
          <div style={{ opacity: 0.82, lineHeight: 1.4 }}>{systemsHint}</div>

          <div style={{ marginTop: 12, fontSize: 13, opacity: 0.75 }}>
            {/* Placeholder: hook real regulation data here when available */}
            Données en cours de connexion au backend (règlements / critères / procédures).
          </div>
        </div>
      </div>
    </aside>
  );
}

