import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PointerRef {
  x: number;
  y: number;
}

function StarParticles({ pointer }: { pointer: React.MutableRefObject<PointerRef> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for consistent framing
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 28461.1234;
      const seed3 = Math.sin(i * 39.425) * 19384.7654;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      arr[i * 3] = (rx - 0.5) * 22;
      arr[i * 3 + 1] = (ry - 0.5) * 14;
      arr[i * 3 + 2] = (rz - 0.5) * 12 - 2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    pts.rotation.y += delta * 0.018;
    pts.rotation.x += delta * 0.008;
    const targetX = pointer.current.x * 0.35;
    const targetY = pointer.current.y * 0.25;
    pts.position.x = THREE.MathUtils.lerp(pts.position.x, targetX, 0.04);
    pts.position.y = THREE.MathUtils.lerp(
      pts.position.y,
      targetY + Math.sin(state.clock.elapsedTime * 0.3) * 0.12,
      0.04,
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        color="#bae6fd"
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalCore({ pointer }: { pointer: React.MutableRefObject<PointerRef> }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.45 + state.clock.elapsedTime * 0.08;
      const targetRotX = -pointer.current.y * 0.3 + Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.05,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.05,
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[2.2, 0.15, -1.7]}>
      <mesh>
        <icosahedronGeometry args={[1.75, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={0.42}
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.45, 0.014, 12, 96]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

interface CosmicHeroCanvasProps {
  active: boolean;
}

export default function CosmicHeroCanvas({ active }: CosmicHeroCanvasProps) {
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const shouldAnimate = active && tabVisible;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        frameloop={shouldAnimate ? 'always' : 'never'}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 4]} intensity={1.4} color="#38bdf8" />
        <pointLight position={[-5, -3, 2]} intensity={0.8} color="#6366f1" />
        <StarParticles pointer={pointer} />
        <OrbitalCore pointer={pointer} />
      </Canvas>
    </div>
  );
}
