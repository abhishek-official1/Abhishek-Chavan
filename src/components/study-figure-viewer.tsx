"use client";

import { RotateCcw, RotateCw, Undo2 } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useRef, useState, type PointerEvent } from "react";

import type { StudyFigureId } from "@/content/study-figures";
import { getDatahubExample } from "@/content/datahub-example";

import { DatahubFigureResults, DatahubFlatChart } from "./datahub-figure-results";
import { SceneBoundary } from "./scene-boundary";
import { useSceneMotion, useSceneVisibility } from "./scene-motion";

const StudyScene = dynamic(() => import("./study-scene").then((module) => module.StudyScene), { ssr: false });

type FigureDescription = {
  title: string;
  alt: string;
  note: string;
  views: readonly { label: string; description: string }[];
  source?: string;
};

export function StudyFigureViewer({
  study,
  figure,
  preview,
}: {
  study: StudyFigureId;
  figure: FigureDescription;
  preview: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [view, setView] = useState(0);
  const [rotation, setRotation] = useState<[number, number]>([0, 0]);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const motion = useSceneMotion();
  const { visible, seen } = useSceneVisibility(stage);
  const animate = visible && motion === "playing" && !dragging;
  const datahubExample = study === "microbiome-datahub-analysis" ? getDatahubExample(view) : undefined;

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (status !== "ready" || !event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    const dx = (event.clientX - start.x) * 0.01;
    const dy = (event.clientY - start.y) * 0.01;
    drag.current = { id: start.id, x: event.clientX, y: event.clientY };
    setRotation(([x, y]) => [Math.max(-1.15, Math.min(1.15, x + dy)), y + dx]);
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  return (
    <figure className="study-figure" aria-label={figure.title} data-status={status} data-motion={animate ? "playing" : "paused"}>
      <div
        ref={stage}
        className="study-figure-stage"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onLostPointerCapture={stopDrag}
      >
        {status !== "ready" && (
          datahubExample ? <DatahubFlatChart example={datahubExample} /> :
            <Image className="study-figure-preview" src={preview} alt={figure.alt} width={960} height={640} unoptimized />
        )}
        {seen && status !== "unavailable" && (
          <div className="study-figure-canvas" aria-hidden="true">
            <SceneBoundary onUnavailable={() => setStatus("unavailable")}>
              <StudyScene
                study={study}
                view={view}
                rotation={rotation}
                animate={animate}
                onReady={() => setStatus((current) => current === "loading" ? "ready" : current)}
              />
            </SceneBoundary>
          </div>
        )}
      </div>
      <figcaption className="study-figure-caption">
        <div className="study-figure-title"><strong>{figure.title}</strong></div>
        {(status === "ready" || datahubExample) && (
          <div className="study-figure-controls">
            <div className="filter-bar" role="group" aria-label="Figure view">
              {figure.views.map(({ label }, index) => (
                <button
                  key={label}
                  className={`filter-btn${view === index ? " filter-btn-active" : ""}`}
                  type="button"
                  aria-pressed={view === index}
                  onClick={() => setView(index)}
                >
                  {label}
                </button>
              ))}
            </div>
            {status === "ready" && <>
            <div className="study-figure-rotation" role="group" aria-label="Rotation controls">
              <button type="button" aria-label="Rotate left" onClick={() => setRotation(([x, y]) => [x, y - Math.PI / 8])}>
                <RotateCcw size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Rotate right" onClick={() => setRotation(([x, y]) => [x, y + Math.PI / 8])}>
                <RotateCw size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Reset rotation" onClick={() => setRotation([0, 0])}>
                <Undo2 size={18} aria-hidden="true" />
              </button>
            </div>
            <span className="meta">Drag to rotate</span>
            </>}
          </div>
        )}
        <p className="study-figure-explanation" role={datahubExample ? undefined : "status"}>
          {seen && status === "loading" ? "Loading 3D view…" :
            status === "unavailable" && !datahubExample ? "3D is unavailable on this device. The still preview is shown above." :
            figure.views[view].description}
        </p>
        {datahubExample && <DatahubFigureResults example={datahubExample} />}
        <p className="study-figure-note">
          {figure.note} {figure.source && <a href={figure.source}>View PDB 2OCJ</a>}
        </p>
      </figcaption>
    </figure>
  );
}
