import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface FloatingModelProps {
  position?: [number, number, number];
  scale?: number;
  speed?: number;
  distort?: number;
  color?: string;
  wireframe?: boolean;
}

export function FloatingModel({
  position = [0, 0, 0],
  scale = 1,
  speed = 0.4,
  distort = 0.3,
  color = "#C9A227",
  wireframe = false,
}: FloatingModelProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const t       = useRef(Math.random() * 100);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    t.current += delta * speed;
    meshRef.current.position.y = position[1] + Math.sin(t.current) * 0.15;
    meshRef.current.rotation.x += delta * 0.12;
    meshRef.current.rotation.z += delta * 0.08;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 2]} />
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={speed * 2}
        roughness={0.1}
        metalness={0.9}
        wireframe={wireframe}
        transparent
        opacity={wireframe ? 0.25 : 0.85}
      />
    </mesh>
  );
}

// Floating ring/torus
export function FloatingRing({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  color = "#C9A227",
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const t       = useRef(Math.random() * 100);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    t.current += delta * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(t.current + 1) * 0.2;
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.15;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <torusGeometry args={[1, 0.04, 16, 80]} />
      <meshStandardMaterial
        color={color}
        roughness={0.1}
        metalness={1}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

// Floating cube
export function FloatingCube({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
  color = "#C9A227",
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const t       = useRef(Math.random() * 100);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    t.current += delta * 0.25;
    meshRef.current.position.y = position[1] + Math.cos(t.current) * 0.18;
    meshRef.current.rotation.x += delta * 0.1;
    meshRef.current.rotation.y += delta * 0.13;
    meshRef.current.rotation.z += delta * 0.07;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        roughness={0.05}
        metalness={0.95}
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}
