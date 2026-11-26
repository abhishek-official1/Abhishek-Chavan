import { datahubViews } from "./datahub-example";

export const studyFigures = {
  "microbiome-datahub-analysis": {
    title: "Explore genome completeness",
    alt: "Three columns showing the distribution of genome completeness in the selected example records.",
    note: "Fictional genome records illustrate the prototype’s workflow. Completeness is an estimated genome-quality measure.",
    views: datahubViews,
  },
  "ecg-image-digitization": {
    title: "Paper ECG capture and reconstruction",
    alt: "A red-brown trace on a paper grid sits above a green reconstructed waveform.",
    note: "Synthetic signal and illustrative capture effects.",
    views: [
      { label: "Clean", description: "The upper grid represents the capture, and the lower grid represents a recovered signal aligned to a regular time axis." },
      { label: "Rotated", description: "The captured paper is tilted. A digitizer needs to recover the axes before it can map positions to signal samples." },
      { label: "Shadowed", description: "A dark band obscures part of the capture. The gap in the lower trace illustrates where recovery could remain uncertain." },
    ],
  },
  "proteinstellar-p53": {
    title: "Human p53 core domain",
    alt: "A three-dimensional green trace of the experimental human p53 core domain backbone.",
    note: "Cα backbone of chain A from PDB 2OCJ, an experimental structure of the core domain without DNA.",
    views: [
      { label: "Backbone", description: "Rotate the resolved Cα trace to see how parts of the chain that are far apart in sequence can sit close together in space." },
      { label: "Chain direction", description: "Blue marks the first resolved residue and forest green marks the last. The colors between them follow the sequence order." },
    ],
    source: "https://www.rcsb.org/structure/2OCJ",
  },
} as const;

export type StudyFigureId = keyof typeof studyFigures;

export function hasStudyFigure(slug: string): slug is StudyFigureId {
  return Object.hasOwn(studyFigures, slug);
}
