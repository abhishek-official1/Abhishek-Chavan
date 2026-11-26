import type { Metadata } from "next";
import Link from "next/link";

import { PageArt } from "@/components/page-art";
import { experienceItems } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Research, scientific software, and biomedical engineering experience of Abhishek Chavan.",
};

export default function ExperiencePage() {
  return (
    <main id="main-content" className="shell portfolio-page">
      <header className="portfolio-page-header art-page-header">
        <div className="art-page-copy">
          <h1 className="heading-1">Experience</h1>
          <p>Research in microbiome data, software for Python education, and clinical engineering.</p>
        </div>
        <PageArt motif="experience" />
      </header>

      <ol className="experience-records">
        {experienceItems.map((item) => (
          <li className="experience-record" key={item.slug} id={item.slug}>
            <div className="experience-record-meta">
              <p>{item.period}</p>
              <p className="meta">{item.location}</p>
            </div>
            <article>
              <p className="home-role">{item.role}</p>
              <h2 className="heading-2">{item.organization}</h2>
              <p className="experience-summary">{item.summary}</p>
              <ul className="experience-highlights">
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              {item.researchSlug && (
                <Link className="text-link" href={`/research/${item.researchSlug}/`}>
                  Read the Microbiome Datahub case study
                </Link>
              )}
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}
