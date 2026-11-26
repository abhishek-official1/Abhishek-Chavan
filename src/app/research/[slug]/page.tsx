import { ArrowLeft, CalendarDays, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageArt, type PageMotif } from "@/components/page-art";
import { hasStudyFigure } from "@/content/study-figures";
import { getResearchBySlug } from "@/lib/content";
import { researchDocuments } from "@/lib/research-documents";
import { getResearchStaticParams } from "@/lib/research-routes";

export const dynamicParams = false;

const researchMotifs: Partial<Record<string, PageMotif>> = {
  "microbiome-datahub-analysis": "datahub",
  "federated-cancer-gene-panels": "genomics",
  "ecg-image-digitization": "signal",
  "lentil-spoilage-detection": "vision",
  "proteinstellar-p53": "structure",
};

export function generateStaticParams() {
  return getResearchStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getResearchBySlug(slug);
  if (!item) return { title: "Research record not found" };
  return { title: item.title, description: item.summary };
}

export default async function ResearchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getResearchBySlug(slug);
  const Document = researchDocuments[slug];
  if (!item || !Document) notFound();
  const isDatahub = slug === "microbiome-datahub-analysis";
  const isProject = item.kind === "Project";

  return (
    <main id="main-content">
      <header
        className="shell atlas-case-header"
        style={{
          paddingTop: "clamp(2.5rem,5vw,4rem)",
          paddingBottom: "clamp(2.5rem,5vw,4rem)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <Link className="text-link" href={isProject ? "/projects/" : "/research/"} style={{ marginBottom: "2rem", display: "inline-flex" }}>
          <ArrowLeft size={15} aria-hidden="true" /> {isProject ? "Back to Projects" : "Research archive"}
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_16rem] lg:items-end">
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              {item.kind === item.status ? item.kind : `${item.kind} / ${item.status}`}
            </p>
            <h1 className="heading-1" style={{ maxWidth: "48rem" }}>{item.title}</h1>
            <p
              className="muted"
              style={{ marginTop: "1rem", maxWidth: "42rem", fontSize: "1rem", lineHeight: 1.65 }}
            >
              {item.summary}
            </p>
          </div>

          <div className="research-header-aside">
            <PageArt motif={researchMotifs[slug] ?? "research"} compact />
            <dl
              className="card grid grid-cols-2 gap-4 lg:grid-cols-1"
              style={{ padding: "1.25rem" }}
            >
              <div>
                <dt
                  className="meta flex items-center gap-1.5"
                  style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
                >
                  <CalendarDays size={13} aria-hidden="true" /> Period
                </dt>
                <dd style={{ marginTop: "0.35rem", fontWeight: 700, fontSize: "0.9375rem" }}>
                  {item.date}
                </dd>
              </div>
              <div>
                <dt
                  className="meta flex items-center gap-1.5"
                  style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
                >
                  <FlaskConical size={13} aria-hidden="true" /> Status
                </dt>
                <dd
                  className="accent-text"
                  style={{ marginTop: "0.35rem", fontWeight: 700, fontSize: "0.9375rem" }}
                >
                  {item.status}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div
        className="shell research-detail-grid"
        style={{
          paddingTop: "clamp(2.5rem,5vw,3.5rem)",
          paddingBottom: "clamp(3rem,6vw,5rem)",
        }}
      >
        <aside className="sidebar">
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>On this page</p>
          <nav className="sidebar-nav" aria-label="Case study sections">
            <ol>
              {[
                ["question", "Research question"],
                ["role", "My role"],
                ["methods", isDatahub ? "How the system works" : "Methods"],
                ...(hasStudyFigure(slug) ? [["interactive-figure", "Interactive figure"]] : []),
                ...(isDatahub ? [["walkthrough", "Query walkthrough"]] : []),
                ["results", isDatahub ? "What the prototype delivered" : "Results"],
                ["limitations", isDatahub ? "Limitations and next steps" : "Limitations"],
                ["availability", "Data & evidence"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {item.topics.map((topic) => (
              <span className="pill" key={topic}>
                {topic}
              </span>
            ))}
          </div>
        </aside>

        <article className="prose min-w-0">
          <Document />
        </article>
      </div>
    </main>
  );
}
