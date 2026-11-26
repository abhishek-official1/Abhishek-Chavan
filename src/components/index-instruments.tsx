"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CatmullRomCurve3, MathUtils, Vector3, type Group } from "three";

export type IndexMotif =
  | "research"
  | "projects"
  | "experience"
  | "education"
  | "about"
  | "notes"
  | "contact"
  | "lost";

type Vec3 = [number, number, number];
type PresetProps = { engaged: boolean; animate: boolean };
type Surface = "metal" | "edge" | "ceramic" | "brass" | "jade" | "lamp";

const materials = {
  metal: { color: "#203b62", roughness: 0.52, metalness: 0.25 },
  edge: { color: "#548479", roughness: 0.46, metalness: 0.32 },
  ceramic: { color: "#f0f2e7", roughness: 0.65 },
  brass: { color: "#294ccd", roughness: 0.4, metalness: 0.28 },
  jade: { color: "#4a9b83", roughness: 0.53 },
  lamp: { color: "#69d1a7", emissive: "#237b67", emissiveIntensity: 0.72, roughness: 0.38 },
} satisfies Record<Surface, object>;

const origin: Vec3 = [0, 0, 0];

function Block({
  size,
  at = origin,
  rotation = origin,
  surface,
}: {
  size: Vec3;
  at?: Vec3;
  rotation?: Vec3;
  surface: Surface;
}) {
  return (
    <mesh position={at} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial {...materials[surface]} />
    </mesh>
  );
}

function Disc({
  radius,
  height,
  at = origin,
  rotation = origin,
  surface,
  sides = 32,
}: {
  radius: number;
  height: number;
  at?: Vec3;
  rotation?: Vec3;
  surface: Surface;
  sides?: number;
}) {
  return (
    <mesh position={at} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, height, sides]} />
      <meshStandardMaterial {...materials[surface]} />
    </mesh>
  );
}

function Part({
  position = origin,
  rotation = origin,
  animate,
  children,
}: {
  position?: Vec3;
  rotation?: Vec3;
  animate: boolean;
  children: ReactNode;
}) {
  const group = useRef<Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const [initial] = useState(() => ({ position, rotation }));
  const lastTarget = useRef(initial);

  useLayoutEffect(() => {
    const previous = lastTarget.current;
    const targetChanged = position.some((value, index) => value !== previous.position[index]) ||
      rotation.some((value, index) => value !== previous.rotation[index]);
    lastTarget.current = { position, rotation };

    if (animate || !targetChanged || !group.current) return;

    group.current.position.set(...position);
    group.current.rotation.set(...rotation);
    invalidate();
  }, [animate, position, rotation, invalidate]);

  useFrame((_, delta) => {
    if (!animate || !group.current) return;

    const { position: currentPosition, rotation: currentRotation } = group.current;
    const step = Math.min(delta, 0.05);
    currentPosition.x = MathUtils.damp(currentPosition.x, position[0], 7, step);
    currentPosition.y = MathUtils.damp(currentPosition.y, position[1], 7, step);
    currentPosition.z = MathUtils.damp(currentPosition.z, position[2], 7, step);
    currentRotation.x = MathUtils.damp(currentRotation.x, rotation[0], 7, step);
    currentRotation.y = MathUtils.damp(currentRotation.y, rotation[1], 7, step);
    currentRotation.z = MathUtils.damp(currentRotation.z, rotation[2], 7, step);
  });

  return (
    <group ref={group} position={initial.position} rotation={initial.rotation}>
      {children}
    </group>
  );
}

function SpecimenDrawer({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, 0, -0.24]}>
      <Block size={[3.74, 0.15, 2.05]} at={[0, -0.48, -0.12]} surface="metal" />
      <Block size={[3.74, 0.68, 0.14]} at={[0, -0.06, -1.1]} surface="edge" />
      {[-1.77, 1.77].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Block size={[0.18, 0.68, 2.04]} at={[0, -0.06, -0.12]} surface="metal" />
          <Block size={[0.05, 0.05, 1.88]} at={[0, 0.16, -0.06]} surface="brass" />
        </group>
      ))}
      <Part position={[0, -0.19, engaged ? 0.89 : 0.03]} animate={animate}>
        <Block size={[3.32, 0.2, 1.77]} surface="jade" />
        <Block size={[3.32, 0.59, 0.18]} at={[0, 0, 0.9]} surface="metal" />
        <Block size={[1.13, 0.11, 0.16]} at={[0, 0.04, 1.07]} surface="brass" />
        {[-1.11, 0, 1.11].map((x, index) => (
          <group key={x} position={[x, 0.12, -0.17]}>
            <Block size={[0.83, 0.07, 1.03]} surface="metal" />
            <Block size={[0.62, 0.035, 0.82]} at={[0, 0.053, 0]} surface="ceramic" />
            <Disc radius={0.18} height={0.045} at={[0, 0.09, 0.09]} surface={index === 1 ? "brass" : "jade"} />
            <Block size={[0.28, 0.023, 0.065]} at={[0, 0.085, -0.26]} surface="edge" />
          </group>
        ))}
      </Part>
    </group>
  );
}

const trayAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

function ProjectCarousel({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, -0.35, 0]}>
      <Disc radius={1.67} height={0.22} surface="metal" sides={48} />
      <Disc radius={1.58} height={0.063} at={[0, 0.13, 0]} surface="brass" sides={48} />
      <Part rotation={[0, engaged ? 1.86 : -0.24, 0]} animate={animate}>
        <Disc radius={1.48} height={0.14} at={[0, 0.21, 0]} surface="edge" sides={48} />
        {trayAngles.map((angle, index) => (
          <group key={angle} position={[Math.cos(angle) * 0.98, 0.3, Math.sin(angle) * 0.98]} rotation={[0, -angle, 0]}>
            <Disc radius={0.42} height={0.105} surface="metal" sides={6} />
            <Disc radius={0.33} height={0.052} at={[0, 0.06, 0]} surface="ceramic" sides={6} />
            {index === 0 && (
              <mesh position={[0, 0.31, 0]}>
                <icosahedronGeometry args={[0.25, 0]} />
                <meshStandardMaterial {...materials.jade} flatShading />
              </mesh>
            )}
            {index === 1 && (
              <group rotation={[0.58, 0, 0]} position={[0, 0.19, 0]}>
                <Block size={[0.44, 0.12, 0.43]} surface="brass" />
                <Block size={[0.38, 0.045, 0.34]} at={[0, 0.078, 0]} surface="jade" />
              </group>
            )}
            {index === 2 && (
              <group position={[0, 0.23, 0]}>
                <Disc radius={0.153} height={0.31} surface="jade" sides={10} />
                <Disc radius={0.174} height={0.08} at={[0, 0.18, 0]} surface="brass" sides={10} />
              </group>
            )}
          </group>
        ))}
        <Disc radius={0.16} height={0.57} at={[0, 0.43, 0]} surface="metal" sides={12} />
        <Disc radius={0.26} height={0.12} at={[0, 0.72, 0]} surface="brass" sides={12} />
      </Part>
      <Block size={[0.19, 0.13, 0.45]} at={[0, 0.12, 1.58]} surface="lamp" />
    </group>
  );
}

function TimelineCarriage({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, -0.28, 0]}>
      <Block size={[4.04, 0.19, 1.16]} surface="metal" />
      {[-0.38, 0.38].map((z) => (
        <Block key={z} size={[3.92, 0.065, 0.064]} at={[0, 0.13, z]} surface="brass" />
      ))}
      {[-1.4, 0, 1.4].map((x, index) => (
        <group key={x} position={[x, 0.17, -0.17]}>
          <Block size={[0.055, 0.35, 0.05]} at={[0, 0.18, 0]} surface="edge" />
          <Disc radius={0.13} height={0.075} at={[0, 0.36, 0]} surface={index === (engaged ? 2 : 0) ? "lamp" : "ceramic"} />
        </group>
      ))}
      <Part position={[engaged ? 1.4 : -1.4, 0.24, 0.18]} animate={animate}>
        <Block size={[0.67, 0.21, 0.82]} surface="edge" />
        <Block size={[0.44, 0.22, 0.48]} at={[0, 0.2, 0]} surface="jade" />
        {[-0.21, 0.21].map((x) => (
          <Disc key={x} radius={0.09} height={0.08} at={[x, 0.01, 0.41]} rotation={[Math.PI / 2, 0, 0]} surface="brass" sides={13} />
        ))}
      </Part>
    </group>
  );
}

const facing: Vec3 = [Math.PI / 2, 0, 0];
const dialTicks = Array.from({ length: 11 }, (_, index) => -1.18 + index * 0.236);

function CalibrationGauge({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, 0.02, 0]} rotation={[-0.13, -0.16, 0]}>
      <Block size={[2.61, 0.13, 1.42]} at={[0, -1.16, -0.15]} surface="metal" />
      <Disc radius={1.12} height={0.46} rotation={facing} surface="metal" sides={42} />
      <Disc radius={1.08} height={0.073} at={[0, 0, 0.26]} rotation={facing} surface="brass" sides={42} />
      <Disc radius={0.975} height={0.071} at={[0, 0, 0.312]} rotation={facing} surface="ceramic" sides={42} />
      {dialTicks.map((angle, index) => (
        <group key={angle} rotation={[0, 0, angle]}>
          <Block size={[index % 5 === 0 ? 0.047 : 0.026, 0.13, 0.025]} at={[0, 0.79, 0.36]} surface={index === 5 ? "jade" : "metal"} />
        </group>
      ))}
      <Part rotation={[0, 0, engaged ? 0 : -0.93]} animate={animate}>
        <Block size={[0.055, 0.76, 0.05]} at={[0, 0.28, 0.415]} surface={engaged ? "jade" : "brass"} />
      </Part>
      <Disc radius={0.104} height={0.12} at={[0, 0, 0.395]} rotation={facing} surface="metal" />
      <Block size={[0.72, 0.11, 0.036]} at={[0, -0.55, 0.37]} surface="edge" />
      <Block size={[0.39, 0.047, 0.039]} at={[0, -0.55, 0.389]} surface={engaged ? "lamp" : "metal"} />
      <Disc radius={0.165} height={0.16} at={[0, -0.93, 0.38]} rotation={facing} surface="brass" sides={12} />
    </group>
  );
}

const microscopeArm = new CatmullRomCurve3([
  new Vector3(-0.88, -0.8, -0.06),
  new Vector3(-1.05, -0.36, -0.06),
  new Vector3(-0.92, 0.48, -0.06),
  new Vector3(-0.61, 0.92, -0.06),
  new Vector3(-0.04, 1.02, -0.06),
]);

function Microscope({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, -0.1, 0]} rotation={[0, -0.15, 0]}>
      <Block size={[2.66, 0.22, 1.61]} at={[0, -0.96, 0]} surface="metal" />
      <Block size={[2.2, 0.075, 1.23]} at={[0.04, -0.83, 0.02]} surface="edge" />
      <mesh>
        <tubeGeometry args={[microscopeArm, 30, 0.165, 12, false]} />
        <meshStandardMaterial {...materials.ceramic} />
      </mesh>
      <Block size={[1.84, 0.12, 1.27]} at={[0.23, -0.5, 0]} surface="metal" />
      <Block size={[0.9, 0.05, 0.44]} at={[0.29, -0.412, 0.06]} surface={engaged ? "lamp" : "jade"} />
      {[-0.24, 0.76].map((x) => (
        <Block key={x} size={[0.17, 0.08, 0.29]} at={[x, -0.38, 0.07]} surface="brass" />
      ))}
      <Part animate={animate} position={[0.27, engaged ? 0.43 : 0.67, -0.03]}>
        <Disc radius={0.29} height={0.42} surface="ceramic" />
        <Disc radius={0.21} height={0.19} at={[0, 0.29, 0]} surface="metal" />
        <Disc radius={0.17} height={0.23} at={[0, -0.31, 0]} surface="brass" />
        <Disc radius={0.116} height={0.063} at={[0, -0.45, 0]} surface="jade" />
      </Part>
      <group position={[-0.75, -0.13, 0.15]}>
        <Part animate={animate} rotation={[0, 0, engaged ? 1.22 : 0]}>
          <Disc radius={0.24} height={0.16} rotation={facing} surface="brass" sides={12} />
          <Block size={[0.11, 0.032, 0.041]} rotation={[0, 0, 0.42]} at={[0.116, 0.056, 0.09]} surface="metal" />
        </Part>
      </group>
    </group>
  );
}

const notebookRows = [-0.56, -0.38, -0.2, -0.02, 0.16, 0.34, 0.52];

function HingedNotebook({ engaged, animate }: PresetProps) {
  return (
    <group position={[-0.19, -0.53, 0]} rotation={[0, -0.26, 0]}>
      <Block size={[2.12, 0.12, 2.04]} at={[0.39, 0, 0]} surface="metal" />
      <Block size={[1.91, 0.2, 1.87]} at={[0.48, 0.16, 0]} surface="ceramic" />
      {notebookRows.map((z, index) => (
        <Block key={z} size={[index === 1 ? 1.15 : 1.6, 0.013, 0.015]} at={[0.47, 0.266, z]} surface={index === 1 ? "jade" : "edge"} />
      ))}
      <Block size={[0.015, 0.015, 1.45]} at={[-0.08, 0.267, 0]} surface="jade" />
      <Block size={[0.14, 0.34, 2.04]} at={[-0.61, 0.16, 0]} surface="brass" />
      <Part position={[-0.61, 0.3, 0]} rotation={[0, 0, engaged ? 1.63 : 0]} animate={animate}>
        <Block size={[2.03, 0.095, 2.04]} at={[1.02, 0.01, 0]} surface="jade" />
        <Block size={[1.85, 0.023, 1.86]} at={[1.04, 0.068, 0]} surface="metal" />
        <Block size={[0.9, 0.018, 0.37]} at={[1.12, 0.086, 0.02]} surface="ceramic" />
        <Block size={[0.57, 0.02, 0.043]} at={[1.12, 0.102, 0.02]} surface="edge" />
      </Part>
    </group>
  );
}

const contactWave = new CatmullRomCurve3([
  new Vector3(-1.52, -0.04, 0.47), new Vector3(-0.8, -0.04, 0.47), new Vector3(-0.54, -0.04, 0.31),
  new Vector3(-0.35, -0.04, 0.64), new Vector3(-0.05, -0.04, 0.16), new Vector3(0.26, -0.04, 0.63),
  new Vector3(0.44, -0.04, 0.43), new Vector3(1.40, -0.04, 0.43),
]);

function PulseTerminal({ engaged, animate }: PresetProps) {
  return (
    <group position={[0, -0.25, 0]}>
      <Block size={[3.58, 0.23, 1.73]} at={[0, -0.23, 0]} surface="metal" />
      <Block size={[3.36, 0.05, 1.51]} at={[0, -0.087, 0]} surface="edge" />
      <Block size={[3.08, 0.026, 0.55]} at={[0, -0.052, 0.47]} surface="metal" />
      <mesh>
        <tubeGeometry args={[contactWave, 64, 0.024, 6, false]} />
        <meshStandardMaterial {...materials[engaged ? "lamp" : "jade"]} />
      </mesh>
      {[-1.13, 1.13].map((x) => (
        <group key={x} position={[x, 0.115, -0.26]}>
          <Disc radius={0.26} height={0.29} surface="metal" sides={6} />
          <Disc radius={0.18} height={0.10} at={[0, 0.18, 0]} surface={engaged ? "lamp" : "brass"} sides={6} />
        </group>
      ))}
      <Part position={[-1.13, 0.41, -0.26]} rotation={[0, 0, engaged ? 0 : 0.61]} animate={animate}>
        <Block size={[2.29, 0.09, 0.26]} at={[1.125, 0, 0]} surface="brass" />
        <Block size={[0.74, 0.22, 0.32]} at={[1.55, 0.10, 0]} surface="ceramic" />
      </Part>
    </group>
  );
}

function ReturnRing({ engaged, animate }: PresetProps) {
  return (
    <group rotation={[-0.33, 0.02, -0.04]}>
      <Block size={[3.06, 0.15, 1.43]} at={[0, -1.18, -0.14]} surface="metal" />
      <group rotation={[0, 0, Math.PI / 4]}>
        <mesh>
          <torusGeometry args={[0.97, 0.131, 10, 58, Math.PI * 1.6]} />
          <meshStandardMaterial {...materials.brass} />
        </mesh>
        <mesh position={[0, 0, 0.125]}>
          <torusGeometry args={[0.97, 0.029, 8, 58, Math.PI * 1.6]} />
          <meshStandardMaterial {...materials.jade} />
        </mesh>
      </group>
      <Part position={engaged ? [0.02, 0.04, 0.09] : [1.48, 0.32, 0.09]} rotation={[0, 0, engaged ? 0 : -0.34]} animate={animate}>
        <Block size={[0.67, 0.128, 0.125]} at={[0.15, 0, 0]} surface="jade" />
        <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.245, 0.43, 4]} />
          <meshStandardMaterial {...materials[engaged ? "lamp" : "ceramic"]} />
        </mesh>
      </Part>
    </group>
  );
}

const instruments: Record<IndexMotif, (props: PresetProps) => ReactNode> = {
  research: SpecimenDrawer,
  projects: ProjectCarousel,
  experience: TimelineCarriage,
  education: CalibrationGauge,
  about: Microscope,
  notes: HingedNotebook,
  contact: PulseTerminal,
  lost: ReturnRing,
};

export function IndexInstrument({ motif, engaged, animate }: PresetProps & { motif: IndexMotif }) {
  const Instrument = instruments[motif];

  return <Instrument engaged={engaged} animate={animate} />;
}

