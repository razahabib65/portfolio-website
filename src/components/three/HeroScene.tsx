import { useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// ─── Particle cloud ───────────────────────────────────────────────────────────
function ParticleCloud() {
  const ref   = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.random() * Math.PI;
      const r     = 2.5 + Math.random() * 2;
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.04;
    ref.current.rotation.x = clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#C9A227"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Orbit ring ───────────────────────────────────────────────────────────────
function Ring({
  radius,
  rotation,
  speed,
}: {
  radius: number;
  rotation: [number, number, number];
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.006, 6, 200]} />
      <meshStandardMaterial
        color="#C9A227"
        roughness={0}
        metalness={1}
        transparent
        opacity={0.5}
        emissive="#C9A227"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// ─── Main torus knot sculpture ────────────────────────────────────────────────
function Sculpture() {
  const ref      = useRef<THREE.Mesh>(null);
  const wireRef  = useRef<THREE.Mesh>(null);

  useFrame(({ clock, mouse }) => {
    if (!ref.current || !wireRef.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.x  = t * 0.08  + mouse.y * 0.08;
    ref.current.rotation.y  = t * 0.12  + mouse.x * 0.08;
    wireRef.current.rotation.x = -t * 0.05;
    wireRef.current.rotation.y =  t * 0.09;
  });

  return (
    <Float speed={0.6} rotationIntensity={0} floatIntensity={0.5}>
      <group>
        {/* Solid metallic knot */}
        <mesh ref={ref} castShadow>
          <torusKnotGeometry args={[1, 0.35, 256, 32, 2, 3]} />
          <meshStandardMaterial
            color="#1a1a1a"
            roughness={0.02}
            metalness={1}
            envMapIntensity={4}
            emissive="#C9A227"
            emissiveIntensity={0.06}
          />
        </mesh>

        {/* Gold wireframe shell */}
        <mesh ref={wireRef} scale={1.06}>
          <torusKnotGeometry args={[1, 0.35, 128, 16, 2, 3]} />
          <meshStandardMaterial
            color="#C9A227"
            roughness={0}
            metalness={1}
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>
      </group>
    </Float>
  );
}

// ─── Animated gold point lights ───────────────────────────────────────────────
function DynamicLights() {
  const l1 = useRef<THREE.PointLight>(null);
  const l2 = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (l1.current) {
      l1.current.position.set(
        Math.sin(t * 0.5) * 4,
        Math.cos(t * 0.4) * 3,
        Math.sin(t * 0.3) * 2 + 2
      );
    }
    if (l2.current) {
      l2.current.position.set(
        Math.cos(t * 0.4) * 3,
        Math.sin(t * 0.5) * 2,
        -2
      );
    }
  });

  return (
    <>
      <pointLight ref={l1} color="#C9A227" intensity={15} distance={12} decay={2} />
      <pointLight ref={l2} color="#ffffff" intensity={5}  distance={10} decay={2} />
    </>
  );
}

// ─── Mouse parallax camera ────────────────────────────────────────────────────
function CameraRig() {
  const { camera, mouse } = useThree();
  const vec = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    vec.set(mouse.x * 0.5, mouse.y * 0.3, 6);
    camera.position.lerp(vec, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ─── Scene ────────────────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <CameraRig />
      <Environment preset="night" />
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 8, 3]}   intensity={1} color="#C9A227" />
      <directionalLight position={[-5, -4, -4]} intensity={0.4} color="#aaaaff" />

      <Suspense fallback={null}>
        <DynamicLights />
        <Sculpture />

        <Ring radius={2.0} rotation={[Math.PI / 4, 0, 0]}            speed={0.15} />
        <Ring radius={2.6} rotation={[Math.PI / 3, Math.PI / 5, 0]}  speed={-0.1} />
        <Ring radius={3.2} rotation={[Math.PI / 6, Math.PI / 4, Math.PI / 6]} speed={0.07} />

        <ParticleCloud />

        <Sparkles
          count={60}
          scale={[7, 7, 5]}
          size={0.8}
          speed={0.12}
          color="#C9A227"
          opacity={0.6}
        />
      </Suspense>
    </>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────
export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.6,
      }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
