"use client";

import { Scan } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import { instruments, type InstrumentMotif } from "@/content/instruments";

import { SceneBoundary } from "./scene-boundary";
import { useSceneMotion, useSceneVisibility } from "./scene-motion";

const AmbientScene = dynamic(() => import("./ambient-scene").then((module) => module.AmbientScene), { ssr: false });
const HeroScene = dynamic(() => import("./hero-scene").then((module) => module.HeroScene), { ssr: false });

export function InstrumentViewer({
  motif,
  layout,
  assetRoot,
}: {
  motif: InstrumentMotif;
  layout: "hero" | "header" | "compact";
  assetRoot: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef<[number, number]>([0, 0]);
  const [engaged, setEngaged] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const motion = useSceneMotion();
  const { visible, seen } = useSceneVisibility(stage);
  const animate = visible && motion === "playing";
  const instrument = instruments[motif];
  const hero = layout === "hero";
  const playLabel = engaged ? instrument.active : instrument.rest;
  const onReady = () => setStatus("ready");

  return (
    <figure
      className={hero ? "hero-art instrument" : `page-art instrument${layout === "compact" ? " page-art-compact" : ""}`}
      aria-label={instrument.title}
      data-motif={motif}
      data-status={status}
      data-engaged={engaged}
      data-motion={animate ? "playing" : "paused"}
    >
      <div
        ref={stage}
        className={hero ? "hero-art-stage instrument-stage" : "page-art-stage instrument-stage"}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          pointer.current = [
            (event.clientX - bounds.left) / bounds.width - 0.5,
            (event.clientY - bounds.top) / bounds.height - 0.5,
          ];
        }}
        onPointerLeave={() => { pointer.current = [0, 0]; }}
      >
        {status !== "ready" && (
          <span
            className="instrument-still"
            style={{ backgroundImage: `url("${assetRoot}${motif}${engaged ? "-active" : ""}.webp")` }}
            aria-hidden="true"
          />
        )}
        {seen && status !== "unavailable" && (
          <div className="instrument-canvas" aria-hidden="true">
            <SceneBoundary onUnavailable={() => setStatus("unavailable")}>
              {motif === "specimen"
                ? <HeroScene animate={animate} pointer={pointer} engaged={engaged} onReady={onReady} />
                : <AmbientScene motif={motif} animate={animate} pointer={pointer} engaged={engaged} onReady={onReady} />}
            </SceneBoundary>
          </div>
        )}
        <button className="instrument-interaction" type="button" aria-pressed={engaged} onClick={() => setEngaged((current) => !current)}>
          <span className="instrument-action"><Scan size={15} aria-hidden="true" />{instrument.action}</span>
        </button>
      </div>
      <figcaption className="instrument-caption">
        <span className="instrument-title">{instrument.title}</span>
        <span className={layout === "compact" ? "sr-only" : "instrument-description"} aria-live="polite">{playLabel}</span>
      </figcaption>
    </figure>
  );
}
