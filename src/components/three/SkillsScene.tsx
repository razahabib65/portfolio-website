import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { TechIcons } from "./TechIcons";
import { Particles } from "./Particles";

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]}   intensity={1.5} color="#C9A227" />
      <pointLight position={[-5, -5, -3]} intensity={0.5} color="#ffffff" />
      <Environment preset="night" />

      <Suspense fallback={null}>
        <TechIcons />
        <Particles count={60} />
      </Suspense>
    </>
  );
}

export function SkillsScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
