import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Billboard } from "@react-three/drei";
import * as THREE from "three";

const TECH = [
  { label: "React",      color: "#61DAFB", angle: 0 },
  { label: "TypeScript", color: "#3178C6", angle: 60 },
  { label: "Angular",    color: "#DD0031", angle: 120 },
  { label: "Ionic",      color: "#3880FF", angle: 180 },
  { label: "Tailwind",   color: "#38BDF8", angle: 240 },
  { label: "Framer",     color: "#C9A227", angle: 300 },
];

const RADIUS = 2.6;

function TechBadge({
  label,
  color,
  angle,
  groupRotation,
}: {
  label: string;
  color: string;
  angle: number;
  groupRotation: React.MutableRefObject<number>;
}) {
  const floatRef = useRef<THREE.Group>(null);
  const t        = useRef(Math.random() * 100);

  useFrame((_, delta) => {
    if (!floatRef.current) return;
    t.current += delta;
    // gentle bob
    const rad = ((angle * Math.PI) / 180) + groupRotation.current;
    floatRef.current.position.x = Math.cos(rad) * RADIUS;
    floatRef.current.position.z = Math.sin(rad) * RADIUS;
    floatRef.current.position.y = Math.sin(t.current * 0.5 + angle) * 0.25;
  });

  return (
    <group ref={floatRef}>
      {/* Billboard ensures text always faces camera — never flips */}
      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        {/* Card background */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[1.5, 0.52]} />
          <meshStandardMaterial
            color="#111111"
            transparent
            opacity={0.88}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>

        {/* Coloured border glow */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[1.56, 0.58]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.18}
            roughness={0}
            metalness={1}
          />
        </mesh>

        {/* Label — always readable */}
        <Text
          position={[0.08, 0, 0]}
          fontSize={0.19}
          color={color}
          anchorX="center"
          anchorY="middle"
          font={undefined}
          renderOrder={1}
          depthOffset={-1}
        >
          {label}
        </Text>

        {/* Accent dot */}
        <mesh position={[-0.62, 0, 0]}>
          <circleGeometry args={[0.045, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.5}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

export function TechIcons() {
  const groupRef     = useRef<THREE.Group>(null);
  const rotationRef  = useRef(0);

  useFrame((_, delta) => {
    rotationRef.current += delta * 0.12;
    // keep the group itself un-rotated — badges handle their own position
  });

  return (
    <group ref={groupRef}>
      {TECH.map((t) => (
        <TechBadge
          key={t.label}
          label={t.label}
          color={t.color}
          angle={t.angle}
          groupRotation={rotationRef}
        />
      ))}
    </group>
  );
}
