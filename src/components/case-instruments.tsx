"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { CatmullRomCurve3, MathUtils, Vector3, type Group } from "three";

export type CaseMotif =
  | "datahub" | "genomics" | "signal" | "structure" | "vision"
  | "rhythm" | "respira" | "systems" | "forecast" | "language";

type Point = [number, number, number];
type Action = { engaged: boolean; animate: boolean };

const ink = "#20406e";
const graphite = "#46686d";
const brass = "#2e53cf";
const jade = "#4caa8c";
const ivory = "#e7ede5";
const tide = "#508aa2";
const coral = "#a95839";
const origin: Point = [0, 0, 0];

function Plate({ size, at = origin, color = ink, rotation = origin }: {
  size: Point; at?: Point; color?: string; rotation?: Point;
}) {
  return (
    <mesh position={at} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.22} roughness={0.45} />
    </mesh>
  );
}

function Cylinder({ radius, depth, at = origin, color = brass, rotation = origin }: {
  radius: number; depth: number; at?: Point; color?: string; rotation?: Point;
}) {
  return (
    <mesh position={at} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, depth, 24]} />
      <meshStandardMaterial color={color} metalness={0.26} roughness={0.4} />
    </mesh>
  );
}

function Tube({ points, color, radius = 0.035 }: {
  points: Point[]; color: string; radius?: number;
}) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map((point) => new Vector3(...point))), [points]);

  return (
    <mesh>
      <tubeGeometry args={[curve, points.length * 4, radius, 6, false]} />
      <meshStandardMaterial color={color} roughness={0.38} />
    </mesh>
  );
}

function Pose({ position = origin, rotation = origin, animate, children }: {
  position?: Point; rotation?: Point; animate: boolean; children: ReactNode;
}) {
  const ref = useRef<Group>(null);
  const previousTarget = useRef<number[] | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const [x, y, z] = position;
  const [pitch, yaw, roll] = rotation;

  useLayoutEffect(() => {
    if (!ref.current) return;
    const previous = previousTarget.current;
    const target = [x, y, z, pitch, yaw, roll];
    previousTarget.current = target;
    if (previous && (animate || target.every((value, index) => value === previous[index]))) return;

    ref.current.position.set(x, y, z);
    ref.current.rotation.set(pitch, yaw, roll);
    invalidate();
  }, [animate, x, y, z, pitch, yaw, roll, invalidate]);

  useFrame((_state, delta) => {
    const group = ref.current;
    if (!animate || !group) return;
    const step = Math.min(delta, 0.05);
    group.position.set(
      MathUtils.damp(group.position.x, x, 9, step),
      MathUtils.damp(group.position.y, y, 9, step),
      MathUtils.damp(group.position.z, z, 9, step),
    );
    group.rotation.set(
      MathUtils.damp(group.rotation.x, pitch, 9, step),
      MathUtils.damp(group.rotation.y, yaw, 9, step),
      MathUtils.damp(group.rotation.z, roll, 9, step),
    );
  });

  return <group ref={ref}>{children}</group>;
}

function CitationTrace({ engaged, animate }: Action) {
  const flow = engaged ? "#176b58" : "#8ba2a9";

  return (
    <>
      <Plate size={[3.82, 0.17, 2.15]} at={[0, -0.68, 0]} />
      <Plate size={[3.72, 0.055, 2.05]} at={[0, -0.57, 0]} color={ivory} />

      <group position={[-1.28, -0.34, -0.27]} rotation={[0, -0.12, 0]}>
        <Plate size={[0.87, 0.13, 1.08]} color={brass} />
        <Plate size={[0.28, 0.13, 0.28]} at={[0.20, 0, 0.49]} rotation={[0, Math.PI / 4, 0]} color={brass} />
        {[0.21, 0, -0.21].map((x) => (
          <Cylinder key={x} radius={0.057} depth={0.025} at={[x, 0.078, -0.02]} color={ivory} />
        ))}
      </group>

      {[-1, 0, 1].map((index) => (
        <Pose key={index} animate={animate}
          position={[index * (engaged ? 0.15 : 0.055), -0.40 + (index + 1) * (engaged ? 0.30 : 0.09), -0.24 + index * 0.07]}
          rotation={[0, index * (engaged ? 0.26 : 0.025), 0]}>
          <Plate size={[0.80, 0.065, 1.06]} color={ivory} />
          <Plate size={[0.14, 0.026, 1.04]} at={[-0.31, 0.034, 0]} color={index === 0 ? tide : jade} />
          <Plate size={[0.42, 0.014, 0.035]} at={[0.08, 0.04, -0.19]} color={ink} />
          <Plate size={[0.31, 0.014, 0.035]} at={[0.025, 0.04, 0.01]} color={graphite} />
        </Pose>
      ))}

      <Pose animate={animate} position={[1.29, engaged ? -0.12 : -0.38, -0.23]}>
        <Plate size={[0.91, 0.10, 1.22]} color={ivory} />
        <Plate size={[0.61, 0.018, 0.065]} at={[-0.03, 0.06, -0.40]} color={ink} />
        <Plate size={[0.45, 0.018, 0.035]} at={[-0.11, 0.06, -0.21]} color={graphite} />
        {[0.15, 0.39].map((z) => (
          <Plate key={z} size={[0.23, 0.041, 0.13]} at={[0.32, 0.069, z]} color={engaged ? jade : tide} />
        ))}
      </Pose>

      <Tube points={[[-1.27, -0.46, 0.35], [-1.20, -0.51, 0.70], [-0.62, -0.51, 0.80], [-0.04, -0.45, 0.31]]} color={flow} />
      <Tube points={[[0.04, -0.45, 0.31], [0.58, -0.51, 0.80], [1.26, -0.51, 0.73], [1.31, engaged ? -0.20 : -0.48, 0.38]]} color={flow} />
    </>
  );
}

function GenePanels({ engaged, animate }: Action) {
  return (
    <>
      <Plate size={[3.7, 0.15, 2.28]} at={[0, -0.56, 0]} />
      {[-1, 1].map((side) => (
        <Pose key={side} animate={animate}
          position={[engaged ? 0 : 0.29 * side, -0.22, side * (engaged ? 0.60 : 0.80)]}
          rotation={[0, engaged ? 0 : 0.16 * side, 0]}
        >
          <Plate size={[3.11, 0.25, 0.3]} color={side > 0 ? jade : ivory} />
          {[-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].map((x, index) => (
            <Plate key={x} size={[0.24, 0.17, 0.45 + (index % 2) * 0.14]}
              at={[x, 0, -side * (0.27 + (index % 2) * 0.05)]}
              color={index % 3 === 1 ? brass : side > 0 ? tide : ivory}
            />
          ))}
        </Pose>
      ))}
    </>
  );
}

const paperTrace: Point[] = [
  [-1.38, 0.05, 0.07], [-1.02, 0.05, 0.07], [-0.84, 0.05, -0.01],
  [-0.7, 0.05, 0.08], [-0.42, 0.05, 0.08], [-0.31, 0.05, 0.16],
  [-0.20, 0.05, -0.31], [-0.07, 0.05, 0.29], [0.08, 0.05, 0.07],
  [0.34, 0.05, 0.07], [0.53, 0.05, -0.04], [0.74, 0.05, 0.07],
  [1.38, 0.05, 0.07],
];

function PaperScanner({ engaged, animate }: Action) {
  return (
    <>
      <Plate size={[3.68, 0.17, 1.81]} at={[0, -0.28, 0]} />
      <Plate size={[2.98, 0.04, 1.16]} color={ivory} />
      {Array.from({ length: 13 }, (_, index) => (
        <Plate key={index} size={[0.013, 0.006, 1.13]} color="#8eacc5" at={[(index - 6) * 0.24, 0.026, 0]} />
      ))}
      {[-0.48, -0.24, 0, 0.24, 0.48].map((z) => (
        <Plate key={z} size={[2.92, 0.006, 0.015]} at={[0, 0.025, z]} color="#8eacc5" />
      ))}
      <Tube points={paperTrace} color={ink} radius={0.021} />
      {[-0.76, 0.76].map((z) => (
        <Plate key={z} size={[3.46, 0.09, 0.14]} at={[0, -0.09, z]} color={brass} />
      ))}
      <Pose position={[engaged ? 0.91 : -1.33, 0, 0]} animate={animate}>
        <Plate size={[0.42, 0.19, 1.83]} at={[0, 0.32, 0]} color={graphite} />
        {[-0.78, 0.78].map((z) => (
          <Plate key={z} size={[0.37, 0.39, 0.2]} at={[0, 0.12, z]} color={graphite} />
        ))}
        <Plate size={[0.05, 0.027, 1.05]} at={[0, 0.073, 0]} color={engaged ? jade : tide} />
      </Pose>
    </>
  );
}

const molecularTrace: Point[] = [
  [-0.75, -0.34, 0.37], [-0.47, 0.52, 0.46], [0.02, 0.67, 0.17],
  [0.25, -0.03, -0.52], [0.62, -0.35, -0.3], [0.79, 0.35, 0.32],
  [0.43, 0.52, 0.43], [0.22, -0.18, 0.61], [-0.21, -0.47, 0.25],
  [-0.52, -0.03, -0.29], [-0.72, 0.31, -0.37],
];

function FoldHolder({ engaged, animate }: Action) {
  return (
    <>
      <Cylinder radius={1.09} depth={0.16} at={[0, -0.78, 0]} color={ink} />
      <Cylinder radius={0.91} depth={0.08} at={[0, -0.66, 0]} color={brass} />
      <mesh position={[0, 0.04, 0]} rotation={[0.23, 0.12, 0]}>
        <torusGeometry args={[0.95, 0.062, 8, 48]} />
        <meshStandardMaterial color={brass} roughness={0.44} metalness={0.45} />
      </mesh>
      <Pose position={[0, 0.03, 0]} rotation={[0, engaged ? 1.24 : -0.27, engaged ? -0.3 : 0]} animate={animate}>
        <Tube points={molecularTrace} color={jade} radius={0.084} />
        {[0, 2, 4, 6, 8, 10].map((index) => (
          <mesh key={index} position={molecularTrace[index]}>
            <sphereGeometry args={[0.108, 12, 8]} />
            <meshStandardMaterial color={index % 4 ? ivory : tide} roughness={0.36} />
          </mesh>
        ))}
      </Pose>
    </>
  );
}

function LightLens({ engaged, animate }: Action) {
  return (
    <>
      <Plate size={[3.52, 0.17, 1.54]} at={[0, -0.64, 0]} />
      {[-0.86, 0.86].map((x) => {
        const warm = engaged && x > 0;

        return (
          <group key={x} position={[x, -0.44, 0]}>
            <Cylinder radius={0.62} depth={0.2} color={ivory} />
            <Cylinder radius={0.54} depth={0.035} at={[0, 0.11, 0]} color={warm ? "#edbd8a" : "#c8bca4"} />
            {[-0.22, 0.11, 0.26].map((offset, speck) => (
              <mesh key={offset} position={[offset, 0.15, (speck - 1) * 0.19]} rotation={[0, speck * 0.8, 0.25]}>
                <dodecahedronGeometry args={[0.13, 0]} />
                <meshStandardMaterial color={warm ? "#c99062" : "#ab8d79"} roughness={0.58} />
              </mesh>
            ))}
          </group>
        );
      })}
      <Plate size={[3.72, 0.115, 0.12]} at={[0, 0.68, -0.55]} color={brass} />
      {[-1.75, 1.75].map((x) => (
        <Plate key={x} size={[0.11, 1.32, 0.13]} at={[x, 0.02, -0.55]} color={graphite} />
      ))}
      <Pose position={[engaged ? 0.86 : -0.86, 0.44, 0]} animate={animate}>
        <Plate size={[0.24, 0.14, 0.6]} at={[0, 0.16, -0.34]} color={graphite} />
        <Cylinder radius={0.47} depth={0.11} color={brass} />
        <Cylinder radius={0.37} depth={0.047} at={[0, 0.069, 0]} color={engaged ? "#ecd2ab" : tide} />
        <Cylinder radius={0.12} depth={0.018} at={[-0.11, 0.099, -0.09]} color={ivory} />
      </Pose>
    </>
  );
}

const monitorShape: Point[] = [
  [-0.75, 0.23, 0.242], [-0.58, 0.23, 0.242], [-0.41, 0.26, 0.242],
  [-0.30, 0.22, 0.242], [-0.19, 0.37, 0.242], [-0.09, 0.13, 0.242],
  [0.05, 0.23, 0.242], [0.18, 0.23, 0.242], [0.31, 0.27, 0.242], [0.46, 0.23, 0.242],
];

function RhythmMonitor({ engaged }: Action) {
  return (
    <>
      <group position={[-0.56, -0.08, -0.21]} rotation={[0.18, -0.18, -0.05]}>
        <Plate size={[1.84, 1.37, 0.42]} color={ivory} />
        <Plate size={[1.38, 0.66, 0.04]} at={[-0.11, 0.22, 0.218]} color={ink} />
        {engaged ? <Tube points={monitorShape} color={jade} radius={0.024} /> :
          <Plate size={[0.82, 0.024, 0.023]} at={[-0.14, 0.23, 0.246]} color={tide} />}
        {[-0.51, -0.13, 0.26].map((x, index) => (
          <Cylinder key={x} radius={0.089} depth={0.055} at={[x, -0.36, 0.231]}
            color={engaged && index === 1 ? jade : brass} rotation={[Math.PI / 2, 0, 0]}
          />
        ))}
      </group>
      <Tube points={[[0.21, -0.46, -0.06], [0.68, -0.5, 0.09], [1.35, -0.46, 0.32], [1.29, -0.58, 0.83]]}
        color={graphite} radius={0.065} />
      <Cylinder radius={0.31} depth={0.105} at={[1.28, -0.62, 0.83]} color={ivory} />
      <Cylinder radius={0.11} depth={0.058} at={[1.28, -0.54, 0.83]} color={brass} />
    </>
  );
}

function RespiraBellows({ engaged, animate }: Action) {
  return (
    <group rotation={[0, -0.18, 0.14]}>
      <Plate size={[3.7, 0.14, 1.28]} at={[0, -0.71, 0]} />
      <Cylinder radius={0.44} depth={engaged ? 2.69 : 1.6} color={graphite} rotation={[0, 0, Math.PI / 2]} />
      {Array.from({ length: 9 }, (_, index) => (
        <Pose key={index} position={[(index - 4) * (engaged ? 0.33 : 0.20), 0, 0]} animate={animate}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.49, 0.063, 8, 28]} />
            <meshStandardMaterial color={index % 2 ? tide : jade} roughness={0.55} />
          </mesh>
        </Pose>
      ))}
      {[-1, 1].map((side) => (
        <Pose key={side} position={[side * (engaged ? 1.49 : 0.94), 0, 0]} animate={animate}>
          <Cylinder radius={0.56} depth={0.22} color={brass} rotation={[0, 0, Math.PI / 2]} />
          <Cylinder radius={0.24} depth={0.29} at={[side * 0.16, 0, 0]} color={ivory} rotation={[0, 0, Math.PI / 2]} />
        </Pose>
      ))}
    </group>
  );
}

function AssetReader({ engaged, animate }: Action) {
  return (
    <>
      <group position={[-0.77, -0.33, -0.01]}>
        <Plate size={[1.82, 1.06, 1.12]} color={graphite} />
        <Plate size={[1.56, 0.07, 0.88]} at={[0, 0.55, 0]} color={ivory} />
        <Plate size={[0.71, 0.33, 0.058]} at={[0.1, 0.10, 0.59]} color={brass} />
        {[-0.10, 0.06, 0.22, 0.37].map((x, i) => (
          <Plate key={x} size={[i % 2 ? 0.054 : 0.032, 0.17, 0.013]} at={[x, 0.1, 0.625]} color={ink} />
        ))}
      </group>
      <Pose position={[engaged ? 0.59 : 1.26, engaged ? 0.23 : -0.12, engaged ? 0.58 : 0.42]}
        rotation={[0, -0.17, engaged ? 0.20 : -0.38]} animate={animate}
      >
        <Plate size={[0.67, 0.39, 0.61]} color={tide} />
        <Plate size={[0.28, 0.51, 0.31]} at={[0.12, -0.36, 0]} color={ink} />
        <Plate size={[0.056, 0.19, 0.28]} at={[-0.35, 0, 0]} color={engaged ? jade : ivory} />
      </Pose>
      {engaged && <Plate size={[0.40, 0.027, 0.034]} at={[0.05, 0.14, 0.622]} color={jade} />}
    </>
  );
}

function ForecastPointers({ engaged, animate }: Action) {
  return (
    <>
      <Plate size={[3.41, 0.12, 1.86]} at={[0, -0.51, 0]} color={ivory} />
      {[-0.62, -0.31, 0, 0.31, 0.62].map((z) => (
        <Plate key={z} size={[3.22, 0.008, 0.013]} at={[0, -0.44, z]} color="#9aafbc" />
      ))}
      {[-1.24, -0.62, 0, 0.62, 1.24].map((x) => (
        <Plate key={x} size={[0.012, 0.008, 1.64]} at={[x, -0.44, 0]} color="#9aafbc" />
      ))}
      <Tube points={[[-1.45, -0.39, 0.49], [-1.14, -0.39, 0.37], [-0.78, -0.39, 0.34], [-0.48, -0.39, 0.13], [-0.14, -0.39, 0.04]]}
        color={ink} radius={0.033} />
      <Cylinder radius={0.13} depth={0.14} at={[-0.13, -0.29, 0.04]} color={ink} />
      {[jade, brass, coral].map((color, index) => (
        <Pose key={color} position={[-0.13, -0.38 + index * 0.08, 0.04]}
          rotation={[0, engaged ? (index - 1) * 0.41 : (index - 1) * 0.035, 0]} animate={animate}
        >
          <Plate size={[1.29, 0.058, 0.063]} at={[0.66, 0, 0]} color={color} />
          <mesh position={[1.39, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.13, 0.28, 4]} />
            <meshStandardMaterial color={color} metalness={0.22} roughness={0.42} />
          </mesh>
        </Pose>
      ))}
    </>
  );
}

function LanguageTile({ engaged, animate }: Action) {
  const weights = [0.17, 0.68, 0.32, 0.92, 0.45, 0.26];

  return (
    <>
      <Plate size={[3.45, 0.22, 1.8]} at={[0, -0.61, 0]} color={ink} />
      <Plate size={[3.20, 0.09, 1.55]} at={[0, -0.46, 0]} color={ivory} />
      {weights.map((weight, index) => (
        <group key={index} position={[(index - 2.5) * 0.47, -0.36, 0]}>
          <Plate size={[0.28, 0.045, 1.07]} color={graphite} />
          <Plate size={[0.27, 0.064, 0.20]} at={[0, 0.035, 0.47]} color={brass} />
          <Pose position={[0, engaged ? weight * 0.76 : 0, 0.07]} animate={animate}>
            <Plate size={[0.21, 0.34, 0.52]} at={[0, 0.14, 0]} color={index % 2 ? coral : jade} />
          </Pose>
        </group>
      ))}
    </>
  );
}

const instruments = {
  datahub: CitationTrace,
  genomics: GenePanels,
  signal: PaperScanner,
  structure: FoldHolder,
  vision: LightLens,
  rhythm: RhythmMonitor,
  respira: RespiraBellows,
  systems: AssetReader,
  forecast: ForecastPointers,
  language: LanguageTile,
};

export function CaseInstrument({ motif, engaged, animate }: Action & { motif: CaseMotif }) {
  const Instrument = instruments[motif];
  return <Instrument engaged={engaged} animate={animate} />;
}
