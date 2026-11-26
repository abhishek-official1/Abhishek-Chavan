"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { CatmullRomCurve3, MathUtils, Vector3, type Group } from "three";

const metal = "#294577";
const brass = "#2348d8";
const jade = "#8ad4bf";
const ceramic = "#f1f4e8";
const mitochondrialCurve = new CatmullRomCurve3(
  Array.from({ length: 41 }, (_, index) => {
    const t = index / 40 * Math.PI * 2;
    return new Vector3(Math.cos(t) * 0.29, Math.sin(t * 2) * 0.055, Math.sin(t) * 0.13);
  }),
  true,
);

const organelles = [
  { position: [-0.76, 0.04, 0.28], rotation: 0.42, color: "#78a9dc" },
  { position: [0.58, 0.03, -0.49], rotation: -0.55, color: "#627cce" },
  { position: [0.6, 0.08, 0.45], rotation: 1.1, color: "#9abfdd" },
  { position: [-0.55, 0, -0.45], rotation: 0.68, color: "#7d9ed7" },
] as const;

function Stage() {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[4.55, 0.24, 3.28]} />
        <meshStandardMaterial color={metal} roughness={0.48} metalness={0.48} />
      </mesh>
      <mesh>
        <boxGeometry args={[4.56, 0.065, 3.29]} />
        <meshStandardMaterial color="#527895" roughness={0.53} metalness={0.38} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[1.44, 1.48, 0.14, 64]} />
        <meshStandardMaterial color="#286d60" roughness={0.29} metalness={0.33} />
      </mesh>
      <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.39, 0.039, 12, 75]} />
        <meshStandardMaterial color={brass} roughness={0.25} metalness={0.7} />
      </mesh>
      {[-1.91, 1.91].map((x) => (
        <group key={x}>
          {[-1.32, 1.32].map((z) => (
            <group key={z} position={[x, 0.045, z]}>
              <mesh>
                <cylinderGeometry args={[0.115, 0.12, 0.049, 16]} />
                <meshStandardMaterial color={brass} roughness={0.3} metalness={0.7} />
              </mesh>
              <mesh position={[0, 0.026, 0]} rotation={[0, 0.5, 0]}>
                <boxGeometry args={[0.125, 0.008, 0.021]} />
                <meshStandardMaterial color="#203957" />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {Array.from({ length: 11 }, (_, index) => (
        <mesh key={index} position={[0.22 * index - 1.1, 0.041, 1.51]}>
          <boxGeometry args={[0.021, 0.012, index % 5 === 0 ? 0.16 : 0.088]} />
          <meshStandardMaterial color={ceramic} />
        </mesh>
      ))}
    </group>
  );
}

function Cell({ engaged, animate }: { engaged: boolean; animate: boolean }) {
  const cover = useRef<Group>(null);
  const previousEngaged = useRef<boolean | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const lift = engaged ? 0.84 : 0;
  const slide = engaged ? -0.92 : 0;
  const tilt = engaged ? -0.54 : 0;

  useLayoutEffect(() => {
    const changed = previousEngaged.current !== engaged;
    previousEngaged.current = engaged;
    if (animate || !changed || !cover.current) return;
    cover.current.position.set(0, lift, slide);
    cover.current.rotation.x = tilt;
    invalidate();
  }, [animate, engaged, invalidate, lift, slide, tilt]);

  useFrame((_, delta) => {
    if (!animate || !cover.current) return;
    const time = Math.min(delta, 0.08);
    cover.current.position.y = MathUtils.damp(cover.current.position.y, lift, 6, time);
    cover.current.position.z = MathUtils.damp(cover.current.position.z, slide, 6, time);
    cover.current.rotation.x = MathUtils.damp(cover.current.rotation.x, tilt, 6, time);
  });

  return (
    <group position={[0, -0.16, 0]} scale={[1.03, 0.78, 0.97]}>
      <mesh scale={[1.2, 0.37, 1.03]}>
        <sphereGeometry args={[1, 36, 14]} />
        <meshStandardMaterial color="#398f75" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.2, 0]} scale={[0.43, 0.33, 0.39]}>
        <sphereGeometry args={[1, 32, 18]} />
        <meshStandardMaterial color="#a6bcf2" roughness={0.28} metalness={0.12} />
      </mesh>
      <mesh position={[0.096, 0.43, 0.08]} scale={[0.095, 0.085, 0.095]}>
        <sphereGeometry args={[1, 17, 12]} />
        <meshStandardMaterial color="#ebeffe" roughness={0.41} />
      </mesh>
      {organelles.map(({ position, rotation, color }, index) => (
        <mesh key={index} position={position} rotation={[0, rotation, 0]}>
          <tubeGeometry args={[mitochondrialCurve, 48, 0.061, 8, true]} />
          <meshStandardMaterial color={color} roughness={0.46} />
        </mesh>
      ))}
      <group ref={cover}>
        <mesh position={[0, 0.14, 0]} scale={[1.21, 0.65, 1.035]}>
          <sphereGeometry args={[1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color={jade} transparent opacity={0.43} depthWrite={false} roughness={0.23} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.2, 1.035, 1]}>
          <torusGeometry args={[1, 0.022, 8, 72]} />
          <meshStandardMaterial color={jade} roughness={0.36} />
        </mesh>
      </group>
    </group>
  );
}

function Specimen({ animate, pointer, engaged }: {
  animate: boolean;
  pointer: RefObject<[number, number]>;
  engaged: boolean;
}) {
  const bench = useRef<Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!animate || !bench.current) return;
    const step = Math.min(delta, 0.08);
    time.current += step;
    const [x, y] = pointer.current;
    bench.current.rotation.y = MathUtils.damp(bench.current.rotation.y, Math.sin(time.current * 0.59) * 0.23 + x * 0.42, 5, step);
    bench.current.rotation.x = MathUtils.damp(bench.current.rotation.x, y * 0.26, 5, step);
  });

  return (
    <group ref={bench} scale={0.95}>
      <Stage />
      <Cell animate={animate} engaged={engaged} />
    </group>
  );
}

export function HeroScene({ animate, pointer, engaged, onReady }: {
  animate: boolean;
  pointer: RefObject<[number, number]>;
  engaged: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [3.9, 2.95, 6.5], fov: 36 }}
      dpr={[1, 1.45]}
      frameloop={animate ? "always" : "demand"}
      onCreated={onReady}
    >
      <hemisphereLight args={["#f2f8f5", "#9aacb8", 1.8]} />
      <directionalLight color="#f7fbff" position={[4, 5, 3]} intensity={2.35} />
      <directionalLight color="#b0d8ca" position={[-3, 2, -4]} intensity={1.55} />
      <Specimen animate={animate} pointer={pointer} engaged={engaged} />
    </Canvas>
  );
}
