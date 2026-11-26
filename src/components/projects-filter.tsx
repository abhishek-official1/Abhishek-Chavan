"use client";

import Link from "next/link";

import type { GitHubProject } from "@/content/projects";
import type { ResearchItem } from "@/content/research";

import { ArchiveSearch, matchesArchiveQuery, updateArchiveParams, useArchiveParams } from "./archive-search";
import { ResearchCard } from "./research-card";

type ProjectListItem = Pick<GitHubProject, "slug" | "title" | "repository" | "summary" | "topics">;
type ProjectGroup = { id: string; title: string; projects: readonly ProjectListItem[] };

export function ProjectsFilter({
  caseStudies,
  groups,
}: {
  caseStudies: readonly ResearchItem[];
  groups: readonly ProjectGroup[];
}) {
  const query = useArchiveParams().get("q") ?? "";
  const matchingCaseStudies = caseStudies.filter((item) =>
    matchesArchiveQuery(query, [item.title, item.summary, item.status, ...item.topics, ...item.methods]),
  );
  const matchingGroups = groups.map((group) => ({
    ...group,
    projects: group.projects.filter((item) =>
      matchesArchiveQuery(query, [item.title, item.repository, item.summary, ...item.topics]),
    ),
  })).filter((group) => group.projects.length > 0);

  const total = caseStudies.length + groups.reduce((sum, group) => sum + group.projects.length, 0);
  const count = matchingCaseStudies.length + matchingGroups.reduce((sum, group) => sum + group.projects.length, 0);

  return (
    <>
      <ArchiveSearch
        label="Search projects"
        placeholder="Search by project, topic, or tool…"
        query={query}
        onQueryChange={(q) => updateArchiveParams({ q })}
        result={count ? `Showing ${count} of ${total} projects` : "No projects match your search."}
        onClear={query ? () => updateArchiveParams({ q: null }) : undefined}
      />

      {matchingCaseStudies.length > 0 && (
        <section className="project-page-section" aria-labelledby="project-case-studies">
          <h2 className="heading-2" id="project-case-studies">Selected case studies</h2>
          <div className="archive-grid">
            {matchingCaseStudies.map((item) => (
              <ResearchCard key={item.slug} item={item} featured showRepository />
            ))}
          </div>
        </section>
      )}

      {matchingGroups.map((group) => (
        <section className="project-page-section" key={group.id} aria-labelledby={group.id}>
          <h2 className="heading-2" id={group.id}>{group.title}</h2>
          <div className="archive-grid">
            {group.projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <h3 className="project-title">
                  <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
                </h3>
                <p className="project-summary project-repository-summary">{project.summary}</p>
                <ul className="project-topics" aria-label="Project topics">
                  {project.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
