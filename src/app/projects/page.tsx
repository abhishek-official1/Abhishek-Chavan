import type { Metadata } from "next";

import { PageArt } from "@/components/page-art";
import { ProjectsFilter } from "@/components/projects-filter";
import { githubProjectGroups } from "@/content/projects";
import { profile } from "@/content/profile";
import { getProjectCaseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Biomedical engineering case studies and public software projects by Abhishek Chavan.",
};

export default function ProjectsPage() {
  const groups = githubProjectGroups.map((group) => ({
    ...group,
    projects: group.projects.map(({ slug, title, repository, summary, topics }) => ({
      slug, title, repository, summary, topics,
    })),
  }));

  return (
    <main id="main-content" className="shell portfolio-page">
      <header className="portfolio-page-header art-page-header">
        <div className="art-page-copy">
          <h1 className="heading-1">Projects</h1>
          <p>Case studies and software in biomedical engineering, data analysis, and machine learning.</p>
          <a className="btn btn-outline mt-4" href={profile.github}>GitHub profile</a>
        </div>
        <PageArt motif="projects" />
      </header>

      <ProjectsFilter caseStudies={getProjectCaseStudies()} groups={groups} />
    </main>
  );
}
