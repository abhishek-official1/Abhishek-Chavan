"use client";

import { Line, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function Helix() {
  const group = useRef<Group>(null);
  const reduceMotion = useReducedMotion();
  const pairs = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => {
        const y = (index - 11.5) * 0.31;
        const angle = index * 0.62;
        return {
          left: [-1.05 * Math.cos(angle), y, -1.05 * Math.sin(angle)] as [number, number, number],
          right: [1.05 * Math.cos(angle), y, 1.05 * Math.sin(angle)] as [number, number, number],
          index,
        };
      }),
    [],
  );

  useFrame((_, delta) => {
    if (group.current && !reduceMotion) {
      group.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={group} rotation={[0.08, -0.35, -0.12]}>
      {pairs.map(({ left, right, index }) => (
        <group key={index}>
          <mesh position={left}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial color="#69e2c4" emissive="#164f4c" emissiveIntensity={1.2} roughness={0.25} />
          </mesh>
          <mesh position={right}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial color="#b8a5ff" emissive="#40315f" emissiveIntensity={1.1} roughness={0.25} />
          </mesh>
          <Line points={[left, right]} color={index % 2 ? "#73c5ff" : "#86cfbe"} lineWidth={1.1} transparent opacity={0.58} />
          {index > 0 && (
            <>
              <Line points={[pairs[index - 1].left, left]} color="#69e2c4" lineWidth={1.8} />
              <Line points={[pairs[index - 1].right, right]} color="#b8a5ff" lineWidth={1.8} />
            </>
          )}
        </group>
      ))}
    </group>
  );
}

export default function DnaScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.7], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.8} />
      <pointLight color="#69e2c4" intensity={18} position={[3, 3, 4]} />
      <pointLight color="#b8a5ff" intensity={14} position={[-3, -2, 3]} />
      <Helix />
      <Sparkles count={32} scale={[5, 6, 3]} size={1.4} speed={0.12} opacity={0.38} color="#bfeee3" />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.7} />
    </Canvas>
  );
}
