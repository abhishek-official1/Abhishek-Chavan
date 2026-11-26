import { getPublishedResearch } from "./content";

export function getResearchStaticParams() {
  return getPublishedResearch().map(({ slug }) => ({ slug }));
}
