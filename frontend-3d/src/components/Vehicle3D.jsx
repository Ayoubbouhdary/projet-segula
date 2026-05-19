import React, { Suspense, useMemo, useRef, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  ContactShadows,
  useGLTF,
  Html,
  Bounds,
  Center,
  Line,
  Billboard,
  Environment,
} from '@react-three/drei';
import * as THREE from 'three';
import { getComponentsForViewer } from '../data/components3D';

class ModelErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Erreur inconnue' };
  }
  componentDidCatch(error, info) {
    console.error('[Vehicle3D] Erreur chargement modèle 3D :', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <Html center>
          <div
            style={{
              color: '#FCA5A5',
              background: 'rgba(10,14,26,0.95)',
              padding: '16px 28px',
              borderRadius: 12,
              fontSize: '0.88rem',
              fontWeight: 600,
              border: '1px solid rgba(239,68,68,0.45)',
              maxWidth: 320,
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            <div style={{ fontSize: '1.4rem', marginBottom: 8 }}>⚠️</div>
            <div style={{ color: '#F87171', fontWeight: 800, marginBottom: 4 }}>Modèle 3D introuvable</div>
            <div style={{ color: '#94A3B8', fontSize: '0.78rem' }}>{this.state.errorMsg}</div>
          </div>
        </Html>
      );
    }
    return this.props.children;
  }
}

function VehicleModel({ path, onLoad }) {
  const { scene } = useGLTF(path);

  React.useLayoutEffect(() => {
    if (!scene) return;
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const maxLength = Math.max(size.x, size.y, size.z);
    // On calcule le ratio d'échelle du modèle par rapport à un standard de 4.5m
    if (maxLength > 0 && onLoad) {
      onLoad(maxLength / 4.5);
    }
  }, [scene, onLoad]);

  React.useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          child.material.envMapIntensity = 3;
          child.material.needsUpdate = true;
          
          const matName = (child.material.name || '').toLowerCase();
          const meshName = (child.name || '').toLowerCase();
          
          // Identifier les pneus et les vitres pour ne pas les peindre
          const isTireOrRubber = matName.includes('rubber') || matName.includes('tire') || meshName.includes('wheel');
          const isGlass = child.material.transparent || child.material.opacity < 1 || matName.includes('glass') || matName.includes('window');
          
          // Changer la peinture de carrosserie noire en rouge
          if (!isTireOrRubber && !isGlass && child.material.color) {
            if (child.material.color.getHex() < 0x333333) { 
              child.material.color.setHex(0xdc2626); // Peinture rouge (Tailwind red-600)
            }
          }
        }
      }
    });
  }, [scene]);

  return <primitive object={scene} />;
}

/** Repère type « cible / mesure » (double anneau face caméra) + fil + étiquette — style sobre, pas de sphères colorées */
const ANCHOR_RING_OUT = 0.054;
const ANCHOR_RING_IN = 0.04;

function HotspotMarker({ component, isActive, onSelect, scaleRatio = 1 }) {
  const pulseRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { position, labelOffset, labelCode } = component.hotspot;

  // Adaptation dynamique des coordonnées selon la taille réelle de la voiture
  const p0 = useMemo(() => new THREE.Vector3(
    position[0] * scaleRatio,
    position[1] * scaleRatio,
    position[2] * scaleRatio
  ), [position, scaleRatio]);

  const p1 = useMemo(() => new THREE.Vector3(
    (position[0] + labelOffset[0]) * scaleRatio,
    (position[1] + labelOffset[1]) * scaleRatio,
    (position[2] + labelOffset[2]) * scaleRatio
  ), [position, labelOffset, scaleRatio]);

  const linePoints = useMemo(() => [p0.toArray(), p1.toArray()], [p0, p1]);
  const highlight = isActive || hovered;
  const ringOuter = highlight ? '#7DD3FC' : '#64748B';
  const ringInner = highlight ? '#E0F2FE' : '#CBD5E1';
  const lineColor = highlight ? '#94A3B8' : '#475569';

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      // On applique le scaleRatio de base + l'animation de pulsation
      const s = scaleRatio * (1 + 0.12 * Math.sin(t * 2.8) + (highlight ? 0.05 : 0));
      pulseRef.current.scale.setScalar(s);
    }
  });

  const pick = (e) => {
    e.stopPropagation();
  };

  const showLabel = isActive || hovered;

  return (
    <group>
      <Billboard follow position={p0.toArray()} lockZ={false}>
        <group ref={pulseRef}>
          <mesh>
            <ringGeometry args={[ANCHOR_RING_IN, ANCHOR_RING_OUT, 40]} />
            <meshBasicMaterial color={ringOuter} side={THREE.DoubleSide} depthTest={false} transparent opacity={0.95} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.02, 0.032, 32]} />
            <meshBasicMaterial color={ringInner} side={THREE.DoubleSide} depthTest={false} transparent />
          </mesh>
        </group>
      </Billboard>
      <mesh
        position={p0.toArray()}
        onPointerOver={(e) => { pick(e); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { pick(e); setHovered(false); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { pick(e); onSelect(component.id); }}
        renderOrder={999}
      >
        <sphereGeometry args={[0.11 * scaleRatio, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthTest={false} depthWrite={false} />
      </mesh>

      {showLabel && (
        <>
          <Line
            points={linePoints}
            color={lineColor}
            lineWidth={highlight ? 1.6 : 1}
            transparent
            opacity={highlight ? 0.9 : 0.45}
            dashed
            dashSize={0.1 * scaleRatio}
            gapSize={0.07 * scaleRatio}
            depthTest={false}
            renderOrder={999}
          />
          <Html position={p1.toArray()} center distanceFactor={6 * scaleRatio} style={{ pointerEvents: 'auto' }}>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onSelect(component.id); }}
              style={{
                background: 'rgba(15, 23, 42, 0.94)',
                color: '#F8FAFC',
                border: `1px solid ${highlight ? 'rgba(56, 189, 248, 0.65)' : 'rgba(148, 163, 184, 0.45)'}`,
                borderRadius: 8,
                padding: '5px 11px 5px 9px',
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.06em',
                cursor: 'pointer',
                boxShadow: highlight
                  ? '0 0 0 1px rgba(56, 189, 248, 0.25), 0 8px 20px rgba(0,0,0,0.4)'
                  : '0 4px 14px rgba(0,0,0,0.35)',
                fontFamily: 'Inter, system-ui, sans-serif',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 3,
                  alignSelf: 'stretch',
                  minHeight: 14,
                  borderRadius: 2,
                  background: component.color,
                  opacity: 0.85,
                }}
              />
              {labelCode}
            </button>
          </Html>
        </>
      )}
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div
        style={{
          color: '#F9FAFB',
          background: 'rgba(10,14,26,0.92)',
          padding: '14px 28px',
          borderRadius: 12,
          fontSize: '0.9rem',
          fontWeight: 700,
          border: '1px solid rgba(37,99,235,0.4)',
        }}
      >
        Chargement du modèle 3D…
      </div>
    </Html>
  );
}

export default function Vehicle3D({
  modelFile = 'peugeot_208.glb',
  modelName,
  vehicleType = 'M1',
  activeComponentId,
  onComponentSelect,
  motorSummary,
}) {
  const modelPath = `/models/${modelFile}`;
  const components = useMemo(() => getComponentsForViewer(vehicleType), [vehicleType]);
  const [modelScale, setModelScale] = useState(1);
  const handleModelLoad = useCallback((ratio) => setModelScale(ratio), []);

  function handleSelect(id) {
    if (onComponentSelect) onComponentSelect(activeComponentId === id ? null : id);
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 560,
        height: '100%',
        background: '#0A0E1A',
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      <Canvas shadows camera={{ position: [3.6, 1.55, 3.6], fov: 42 }} gl={{ antialias: true }}>
        <Suspense fallback={<Loader />}>
          <color attach="background" args={['#1E293B']} />
          <Environment preset="studio" />
          <ambientLight intensity={3} />
          <directionalLight
            position={[10, 15, 10]}
            intensity={4}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <directionalLight position={[-10, 10, -10]} intensity={2.5} color="#ffffff" />
          <directionalLight position={[0, 10, -10]} intensity={2} color="#ffffff" />
          <directionalLight position={[0, -5, 0]} intensity={1.5} color="#ffffff" />
          <hemisphereLight args={['#ffffff', '#444466', 1.5]} />
          <Bounds fit clip observe margin={1.25}>
            <Center>
              <ModelErrorBoundary>
                <VehicleModel path={modelPath} onLoad={handleModelLoad} />
              </ModelErrorBoundary>
              {components.map((comp) => (
                <HotspotMarker
                  key={comp.id}
                  component={comp}
                  onSelect={handleSelect}
                  isActive={activeComponentId === comp.id}
                  scaleRatio={modelScale}
                />
              ))}
            </Center>
          </Bounds>
          <ContactShadows
            position={[0, -0.001, 0]}
            opacity={0.65}
            scale={14 * modelScale}
            blur={2.4}
            far={4.5 * modelScale}
            color="#000000"
          />
          <OrbitControls
            makeDefault
            minPolarAngle={0.15}
            maxPolarAngle={Math.PI / 2.02}
            enablePan
            zoomSpeed={0.75}
            rotateSpeed={0.65}
          />
        </Suspense>
      </Canvas>

      {modelName && (
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            background: 'rgba(17,24,39,0.88)',
            color: '#F9FAFB',
            padding: '6px 14px',
            borderRadius: 10,
            fontSize: '0.8rem',
            fontWeight: 700,
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {modelName}
        </div>
      )}

      {motorSummary && (
        <div
          style={{
            position: 'absolute',
            left: 14,
            bottom: 14,
            maxWidth: 280,
            background: 'rgba(17,24,39,0.9)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12,
            padding: '12px 14px',
            color: '#E5E7EB',
            fontSize: '0.72rem',
            lineHeight: 1.45,
          }}
        >
          <div style={{ fontWeight: 800, color: '#06B6D4', marginBottom: 6, letterSpacing: '0.06em' }}>
            SYSTÈME MOTEUR
          </div>
          {motorSummary}
        </div>
      )}

      {!activeComponentId && (
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.5)',
            color: 'rgba(249,250,251,0.75)',
            padding: '7px 16px',
            borderRadius: 20,
            fontSize: '0.7rem',
            border: '1px solid rgba(255,255,255,0.08)',
            pointerEvents: 'none',
          }}
        >
          Clic sur le repère cible, la ligne ou le code règlement — molette : zoom
        </div>
      )}
    </div>
  );
}
