"use client";

import dynamic from "next/dynamic";

import { StaticHelix } from "./static-helix";

const DnaScene = dynamic(() => import("./dna-scene"), {
  ssr: false,
});

export function DnaCanvas() {
  return (
    <div className="relative h-full min-h-80 overflow-hidden rounded-[1.4rem]" aria-label="Interactive DNA visualization">
      <div className="absolute inset-0 opacity-70" data-testid="dna-static-fallback">
        <StaticHelix />
      </div>
      <div className="absolute inset-0 hidden supports-[display:grid]:block" aria-hidden="true">
        <DnaScene />
      </div>
      <div className="pointer-events-none absolute inset-x-6 bottom-5 flex justify-between font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#83a1aa]">
        <span>Structure 01</span>
        <span>Drag to inspect</span>
      </div>
    </div>
  );
}
