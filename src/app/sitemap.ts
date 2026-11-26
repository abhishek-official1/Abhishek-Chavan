import type { MetadataRoute } from "next";

import { githubProjects } from "@/content/projects";
import { getPublishedNotes, getPublishedResearch } from "@/lib/content";
import { toAbsoluteUrl } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "research/", "projects/", "experience/", "about/", "credentials/", "notes/", "contact/", "cv/"];

  return [
    ...routes.map((route) => ({ url: toAbsoluteUrl(route) })),
    ...getPublishedResearch().map((item) => ({
      url: toAbsoluteUrl(`research/${item.slug}/`),
    })),
    ...githubProjects.map((item) => ({
      url: toAbsoluteUrl(`projects/${item.slug}/`),
    })),
    ...getPublishedNotes().map((note) => ({
      url: toAbsoluteUrl(`notes/${note.slug}/`),
      lastModified: note.date,
    })),
  ];
}
