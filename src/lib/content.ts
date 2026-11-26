import { credentials } from "@/content/credentials";
import { notes } from "@/content/notes";
import { researchItems, type ResearchItem } from "@/content/research";

type RouteRecord = {
  slug: string;
  title: string;
  published: boolean;
};

const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateResearch<T extends RouteRecord>(items: readonly T[]): readonly T[] {
  const seen = new Set<string>();

  for (const item of items) {
    if (!safeSlug.test(item.slug)) {
      throw new Error(`Invalid research slug: ${item.slug}`);
    }
    if (!item.title.trim()) {
      throw new Error(`Research title is required for: ${item.slug}`);
    }
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate research slug: ${item.slug}`);
    }
    seen.add(item.slug);
  }

  return items;
}

export function getPublishedResearch(): readonly ResearchItem[] {
  return validateResearch(researchItems).filter((item) => item.published);
}

export function getProjectCaseStudies(): readonly ResearchItem[] {
  return getPublishedResearch().filter((item) => item.kind === "Project");
}

export function getResearchArchive(): readonly ResearchItem[] {
  return getPublishedResearch().filter((item) => item.kind !== "Project");
}

export function getResearchBySlug(slug: string): ResearchItem | undefined {
  return getPublishedResearch().find((item) => item.slug === slug);
}

export function getPublishedNotes() {
  return notes.filter((note) => note.published);
}

export function getNoteBySlug(slug: string) {
  return getPublishedNotes().find((note) => note.slug === slug);
}

export function getPublishedCredentials() {
  return credentials.filter((credential) => credential.published);
}
