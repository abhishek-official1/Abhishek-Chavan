"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import { MathUtils, type Group } from "three";

import type { PageMotif } from "@/content/instruments";

import { CaseInstrument } from "./case-instruments";
import { IndexInstrument, type IndexMotif } from "./index-instruments";

const indexMotifs: Record<IndexMotif, true> = {
  research: true,
  projects: true,
  experience: true,
  education: true,
  about: true,
  notes: true,
  contact: true,
  lost: true,
};

function isIndexMotif(motif: PageMotif): motif is IndexMotif {
  return Object.hasOwn(indexMotifs, motif);
}

function InstrumentPivot({ motif, pointer, animate, engaged }: {
  motif: PageMotif;
  pointer: RefObject<[number, number]>;
  animate: boolean;
  engaged: boolean;
}) {
  const pivot = useRef<Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!animate || !pivot.current) return;
    const step = Math.min(delta, 0.075);
    time.current += step;
    const [x, y] = pointer.current;
    const yaw = Math.sin(time.current * 0.56) * 0.16 + x * 0.32;
    pivot.current.rotation.x = MathUtils.damp(pivot.current.rotation.x, y * 0.2, 5, step);
    pivot.current.rotation.y = MathUtils.damp(pivot.current.rotation.y, yaw, 5, step);
  });

  return (
    <group ref={pivot}>
      {isIndexMotif(motif)
        ? <IndexInstrument motif={motif} engaged={engaged} animate={animate} />
        : <CaseInstrument motif={motif} engaged={engaged} animate={animate} />}
    </group>
  );
}

export function AmbientScene({ motif, pointer, animate, engaged, onReady }: {
  motif: PageMotif;
  pointer: RefObject<[number, number]>;
  animate: boolean;
  engaged: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [4.6, 3.35, 7.8], fov: 26 }}
      dpr={[1, 1.35]}
      frameloop={animate ? "always" : "demand"}
      onCreated={onReady}
    >
      <hemisphereLight args={["#f5f9f5", "#8ba4ac", 1.65]} />
      <directionalLight position={[4, 7, 5]} intensity={2.3} color="#f8fbff" />
      <directionalLight position={[-4, 1, -5]} intensity={1.75} color="#b2dfd0" />
      <InstrumentPivot motif={motif} pointer={pointer} animate={animate} engaged={engaged} />
    </Canvas>
  );
}
