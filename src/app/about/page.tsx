import type { Metadata } from "next";

import { PageArt } from "@/components/page-art";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Academic background, research interests, and technical methods of ${profile.name}.`,
};

const researchThemes = [
  {
    title: "Genomics",
    description:
      "Cancer gene panels, heterogeneous molecular measurements, pathway representations, and careful validation.",
  },
  {
    title: "Biological Data",
    description:
      "Microbiome resources, functional annotation, genome quality, and evidence-aware interpretation.",
  },
  {
    title: "Reliable Scientific AI",
    description:
      "Reproducible pipelines, selective prediction, grounded analysis, and explicit failure modes.",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" className="shell" style={{ paddingTop: "clamp(3rem,6vw,5rem)", paddingBottom: "clamp(4rem,8vw,6rem)" }}>
      {/* Header */}
      <header className="art-page-header">
        <div>
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
            Background / Perspective / Methods
          </p>
          <h1 className="heading-1">
            About Abhishek Chavan
          </h1>
          <p
            style={{
              maxWidth: "38rem",
              marginTop: "1.25rem",
              fontSize: "clamp(1rem,1.8vw,1.25rem)",
              lineHeight: 1.55,
              color: "var(--ink-soft)",
            }}
          >
            I am a fourth-year biomedical engineering undergraduate interested in
            computational research that respects both biological context and methodological limits.
          </p>
          <p className="muted mt-3" style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}>
            My work covers genomics, microbiome data systems, medical-signal
            reconstruction, and scientific machine learning.
          </p>
        </div>
        <PageArt motif="about" />
      </header>

      {/* Research themes */}
      <Reveal>
        <section
          className="grid gap-4 md:grid-cols-3"
          aria-label="Research themes"
          style={{ marginTop: "clamp(3rem,5vw,4rem)" }}
        >
          {researchThemes.map((theme, i) => (
            <Reveal delay={i * 0.05} key={theme.title}>
              <article className="card h-full">
                <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                  {theme.title}
                </p>
                <p className="muted" style={{ fontSize: "1rem", lineHeight: 1.65 }}>
                  {theme.description}
                </p>
              </article>
            </Reveal>
          ))}
        </section>
      </Reveal>

      {/* Education */}
      <Reveal>
        <section
          className="card grid gap-7 lg:grid-cols-[0.75fr_1.25fr]"
          aria-labelledby="education-title"
          style={{ marginTop: "clamp(2.5rem,5vw,3.5rem)" }}
        >
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Education</p>
            <h2 className="heading-2" id="education-title">
              {profile.education.degree}
            </h2>
            <p className="accent-text" style={{ marginTop: "0.5rem", fontWeight: 600 }}>
              {profile.education.institution}
            </p>
            <p className="muted" style={{ marginTop: "0.5rem", fontSize: "1rem" }}>
              {profile.education.period} · CGPA {profile.education.cgpa}
            </p>
          </div>
          <div>
            <p style={{ fontWeight: 700, marginBottom: "1rem" }}>Relevant coursework</p>
            <ul className="flex flex-wrap gap-1.5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {profile.education.coursework.map((course) => (
                <li className="pill" key={course}>
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Technical toolkit */}
      <Reveal>
        <section style={{ marginTop: "clamp(3rem,6vw,5rem)" }} aria-labelledby="toolkit-title">
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Technical working set</p>
          <h2 className="heading-2" id="toolkit-title">
            Tools in Context
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {profile.skills.map((group, i) => (
              <Reveal delay={i * 0.04} key={group.label}>
                <article
                  style={{
                    borderTop: "1px solid var(--line-strong)",
                    paddingTop: "1.25rem",
                  }}
                >
                  <p className="accent-text" style={{ fontWeight: 700 }}>
                    {group.label}
                  </p>
                  <p
                    className="muted"
                    style={{ marginTop: "0.75rem", fontSize: "1rem", lineHeight: 1.65 }}
                  >
                    {group.items.join(" · ")}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
