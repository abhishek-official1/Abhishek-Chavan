import Link from "next/link";

import type { ResearchItem } from "@/content/research";
import { hasStudyFigure, studyFigures } from "@/content/study-figures";

export function ResearchCard({
  item,
  featured = false,
  showRepository = false,
}: {
  item: ResearchItem;
  featured?: boolean;
  showRepository?: boolean;
}) {
  const Heading = featured ? "h3" : "h2";
  const repository = showRepository && item.evidence.find((link) => link.type === "Repository");

  return (
    <article className="project-card">
      <div className="project-meta">
        <span className="project-status">{item.status}</span>
        <span className="meta">{item.date}</span>
      </div>
      <Heading className="project-title">
        <Link href={`/research/${item.slug}/`}>{item.title}</Link>
      </Heading>
      <p className="project-summary">{item.summary}</p>
      <p className="project-outcome">{item.outcome}</p>
      <ul className="project-topics" aria-label="Research topics">
        {item.topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
      {hasStudyFigure(item.slug) && (
        <Link className="text-link project-repository" href={`/research/${item.slug}/#interactive-figure`} aria-label={`Explore 3D figure: ${studyFigures[item.slug].title}`}>
          Explore 3D figure
        </Link>
      )}
      {repository && <a className="text-link project-repository" href={repository.url}>{repository.label}</a>}
    </article>
  );
}
