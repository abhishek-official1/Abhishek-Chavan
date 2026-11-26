"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import { CatmullRomCurve3, Vector3, type Group } from "three";

import { getDatahubExample } from "@/content/datahub-example";
import p53 from "@/content/p53-2ocj-trace.json";
import type { StudyFigureId } from "@/content/study-figures";

type Point = [number, number, number];

function Tube({ points, color, radius = 0.031 }: { points: readonly Point[]; color: string; radius?: number }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(([x, y, z]) => new Vector3(x, y, z))), [points]);

  return (
    <mesh>
      <tubeGeometry args={[curve, points.length * 3, radius, 6, false]} />
      <meshStandardMaterial color={color} roughness={0.45} />
    </mesh>
  );
}

function Sheet({
  width,
  depth,
  rows,
  columns,
  paper,
  line,
}: {
  width: number;
  depth: number;
  rows: number;
  columns: number;
  paper: string;
  line: string;
}) {
  const grid = useMemo(() => {
    const positions: number[] = [];
    for (let column = 0; column <= columns; column++) {
      const x = column * width / columns - width / 2;
      positions.push(x, 0.012, -depth / 2, x, 0.012, depth / 2);
    }
    for (let row = 0; row <= rows; row++) {
      const z = row * depth / rows - depth / 2;
      positions.push(-width / 2, 0.012, z, width / 2, 0.012, z);
    }
    return new Float32Array(positions);
  }, [width, depth, columns, rows]);

  return (
    <>
      <mesh position={[0, -0.025, 0]}>
        <boxGeometry args={[width, 0.05, depth]} />
        <meshStandardMaterial color={paper} />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[grid, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={line} transparent opacity={0.72} />
      </lineSegments>
    </>
  );
}

function Datahub({ view }: { view: number }) {
  const { bins } = getDatahubExample(view);

  return (
    <group position={[0, -1.05, 0]}>
      <Sheet width={5.25} depth={2.80} rows={4} columns={6} paper="#e1ebe5" line="#96adb4" />
      {bins.map(({ label, count, color }, index) => {
        const x = (index - 1) * 1.63;
        return (
          <group key={label} position={[x, 0, 0]}>
            <mesh position={[0, 0.026, 0]}>
              <boxGeometry args={[1.18, 0.045, 1.48]} />
              <meshStandardMaterial color={color} />
            </mesh>
            {Array.from({ length: count }, (_, level) => (
              <mesh key={level} position={[0, 0.22 + level * 0.43, 0]}>
                <boxGeometry args={[1.10, 0.39, 1.26]} />
                <meshStandardMaterial color={color} roughness={0.48} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

function ecgValue(x: number) {
  const cycle = ((x + 2.74) % 1.76) / 1.76;
  const beat = (center: number, spread: number) => Math.exp(-(((cycle - center) / spread) ** 2));
  return 0.12 * beat(0.16, 0.07) - 0.12 * beat(0.38, 0.025)
    + 0.65 * beat(0.42, 0.027) - 0.21 * beat(0.47, 0.032) + 0.23 * beat(0.67, 0.11);
}

const waveform: Point[] = Array.from({ length: 178 }, (_value, index) => {
  const x = -2.63 + index * 5.26 / 177;
  return [x, 0.044, -ecgValue(x) + 0.22];
});

function Ecg({ view }: { view: number }) {
  return (
    <>
      <group position={[0, -0.78, 0.12]}>
        <Sheet width={5.56} depth={2.12} rows={7} columns={19} paper="#d5e9e2" line="#8aa9a1" />
        {view === 2 ? (
          <>
            <Tube points={waveform.slice(0, 70)} color="#176b58" />
            <Tube points={waveform.slice(107)} color="#176b58" />
          </>
        ) : <Tube points={waveform} color="#176b58" />}
      </group>
      <group position={[0.14, 0.72, -0.15]} rotation={view === 1 ? [0.24, -0.22, -0.17] : [0, 0, 0]}>
        <Sheet width={5.56} depth={2.12} rows={7} columns={19} paper="#f5efe5" line="#b8978a" />
        <Tube points={waveform} color="#933829" radius={0.028} />
        {view === 2 && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.04, 0.11, 0]}>
            <planeGeometry args={[1.18, 2.12]} />
            <meshBasicMaterial color="#344856" transparent opacity={0.74} depthWrite={false} />
          </mesh>
        )}
      </group>
    </>
  );
}

const bounds = [1, 2, 3].map((axis) => {
  const values = p53.atoms.map((atom) => atom[axis]);
  return [Math.min(...values), Math.max(...values)];
});
const [centerX, centerY, centerZ] = bounds.map(([min, max]) => (min + max) / 2);
const proteinScale = 4.85 / Math.max(...bounds.map(([min, max]) => max - min));
const proteinPoints: Point[] = p53.atoms.map(([, x, y, z]) => [
  (x - centerX) * proteinScale,
  (y - centerY) * proteinScale,
  (z - centerZ) * proteinScale,
]);
const chainColors = ["#2348d8", "#476eb9", "#6696ae", "#a0a775", "#7da17a", "#458c75", "#176b58"];
const proteinSegments = chainColors.map((color, index) => ({
  color,
  points: proteinPoints.slice(
    Math.floor(index * (proteinPoints.length - 1) / chainColors.length),
    Math.floor((index + 1) * (proteinPoints.length - 1) / chainColors.length) + 1,
  ),
}));

function Protein({ view }: { view: number }) {
  return (
    <group rotation={[0.17, -0.25, 0.2]}>
      {view === 1 ? (
        <>
          {proteinSegments.map(({ color, points }) => <Tube key={color} color={color} points={points} radius={0.067} />)}
          {[proteinPoints[0], proteinPoints[proteinPoints.length - 1]].map((point, index) => (
            <mesh position={point} key={index}>
              <sphereGeometry args={[0.123, 15, 15]} />
              <meshStandardMaterial color={index === 0 ? chainColors[0] : chainColors[chainColors.length - 1]} />
            </mesh>
          ))}
        </>
      ) : <Tube points={proteinPoints} color="#176b58" radius={0.071} />}
    </group>
  );
}

const sceneContent = {
  "microbiome-datahub-analysis": Datahub,
  "ecg-image-digitization": Ecg,
  "proteinstellar-p53": Protein,
};

function StudyDrift({ animate, children }: { animate: boolean; children: ReactNode }) {
  const pivot = useRef<Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!animate || !pivot.current) return;
    time.current += Math.min(delta, 0.05);
    pivot.current.rotation.y = Math.sin(time.current * 0.55) * 0.29;
  });

  return <group ref={pivot}>{children}</group>;
}

export function StudyScene({
  study,
  view,
  rotation,
  animate,
  onReady,
}: {
  study: StudyFigureId;
  view: number;
  rotation: [number, number];
  animate: boolean;
  onReady: () => void;
}) {
  const Scene = sceneContent[study];

  return (
    <Canvas
      camera={{ position: [5.8, 4.5, 7.2], fov: 36 }}
      dpr={[1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      onCreated={onReady}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.35} />
      <directionalLight position={[4, 8, 4]} intensity={2.2} color="#f0f7fe" />
      <directionalLight position={[-5, -2, -4]} intensity={1.3} color="#b5e0d1" />
      <group rotation={[rotation[0], rotation[1], 0]}>
        <StudyDrift animate={animate}><Scene view={view} /></StudyDrift>
      </group>
    </Canvas>
  );
}
