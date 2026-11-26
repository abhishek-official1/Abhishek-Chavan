import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EvidenceList } from "@/components/mdx/evidence-list";
import { MetricGrid } from "@/components/mdx/metric-grid";
import { PageArt, type PageMotif } from "@/components/page-art";
import { profile } from "@/content/profile";
import { githubProjects } from "@/content/projects";

const sections = [
  ["question", "Project question"],
  ["approach", "Approach"],
  ["outcome", "What it delivered"],
  ["limitations", "Limitations"],
  ["source", "Source and artifacts"],
] as const;

type ProjectParams = { params: Promise<{ slug: string }> };

const projectMotifs: Partial<Record<string, PageMotif>> = {
  "ecg-cross-hospital-af": "rhythm",
  respira: "respira",
  "biomedical-inventory": "systems",
  "amr-sentinel": "forecast",
  "sentiment-studio": "language",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return githubProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const project = githubProjects.find((item) => item.slug === slug);
  return project
    ? { title: project.title, description: project.summary }
    : { title: "Project not found" };
}

export default async function ProjectDetailPage({ params }: ProjectParams) {
  const { slug } = await params;
  const project = githubProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main id="main-content">
      <header className="shell project-detail-header">
        <Link className="text-link" href="/projects/">
          <ArrowLeft size={15} aria-hidden="true" /> Back to Projects
        </Link>
        <div className="art-page-header">
          <div className="art-page-copy">
            <h1 className="heading-1">{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <PageArt motif={projectMotifs[slug] ?? "projects"} compact />
        </div>
      </header>

      <div className="shell research-detail-grid project-detail-body">
        <aside className="sidebar">
          <p className="eyebrow mb-4">On this page</p>
          <nav className="sidebar-nav" aria-label="Case study sections">
            <ol>
              {sections.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ol>
          </nav>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Project topics">
            {project.topics.map((topic) => <li className="pill" key={topic}>{topic}</li>)}
          </ul>
        </aside>

        <article className="prose min-w-0">
          <h2 id="question">Project question</h2>
          <p>{project.question}</p>

          <h2 id="approach">Approach</h2>
          <ul>
            {project.approach.map((step) => <li key={step}>{step}</li>)}
          </ul>

          <h2 id="outcome">What it delivered</h2>
          <p>{project.outcome}</p>
          {project.metrics && <MetricGrid metrics={project.metrics} />}

          <h2 id="limitations">Limitations</h2>
          <p>{project.limitations}</p>

          <h2 id="source">Source and artifacts</h2>
          <EvidenceList links={[
            { label: `${project.title} on GitHub`, type: "Repository", url: `${profile.github}/${project.repository}` },
            ...(project.artifacts ?? []),
          ]} />
        </article>
      </div>
    </main>
  );
}
