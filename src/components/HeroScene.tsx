import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus, Sphere } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15;
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <Icosahedron ref={ref} args={[1.4, 1]}>
      <MeshDistortMaterial
        color="#22d3ee"
        emissive="#7c3aed"
        emissiveIntensity={0.6}
        roughness={0.15}
        metalness={0.9}
        distort={0.4}
        speed={2}
        wireframe={false}
      />
    </Icosahedron>
  );
}

function Rings() {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (g.current) {
      g.current.rotation.x = s.clock.elapsedTime * 0.3;
      g.current.rotation.z = s.clock.elapsedTime * 0.1;
    }
  });
  return (
    <group ref={g}>
      <Torus args={[2.2, 0.02, 16, 100]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
      </Torus>
      <Torus args={[2.6, 0.015, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </Torus>
      <Torus args={[3, 0.01, 16, 100]} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.4} />
      </Torus>
    </group>
  );
}

function Orbits() {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (g.current) g.current.rotation.y = s.clock.elapsedTime * 0.4;
  });
  return (
    <group ref={g}>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <Float key={i} speed={2} floatIntensity={1.5} rotationIntensity={1}>
            <Sphere args={[0.08, 16, 16]} position={[Math.cos(angle) * 2.4, Math.sin(angle * 2) * 0.4, Math.sin(angle) * 2.4]}>
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={2}
              />
            </Sphere>
          </Float>
        );
      })}
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#22d3ee" />
        <pointLight position={[-5, -3, 2]} intensity={1.2} color="#a855f7" />
        <Float speed={1.5} floatIntensity={1} rotationIntensity={0.5}>
          <Core />
        </Float>
        <Rings />
        <Orbits />
      </Suspense>
    </Canvas>
  );
}
