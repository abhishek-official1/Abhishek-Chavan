import { ArrowUpRight, BookOpen, Briefcase, GraduationCap, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

import { PageArt } from "@/components/page-art";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for research collaborations, academic discussions, and graduate opportunities.`,
};

const interests = [
  {
    icon: BookOpen,
    title: "Research Collaborations",
    description:
      "I'm particularly interested in projects involving genomics, microbiome data infrastructure, and scientific machine learning pipelines.",
  },
  {
    icon: GraduationCap,
    title: "Graduate Opportunities",
    description:
      "Actively exploring PhD and Master's programs in computational biology, bioinformatics, and biomedical data science for Fall 2027.",
  },
  {
    icon: Briefcase,
    title: "Scientific Software",
    description:
      "Open to contributing to open-source bioinformatics tools, research software engineering, and reproducible analysis platforms.",
  },
  {
    icon: MessageCircle,
    title: "Academic Conversations",
    description:
      "Happy to discuss methodology, reproducibility, open science, or anything at the intersection of biology and computation.",
  },
] as const;

export default function ContactPage() {
  return (
    <main id="main-content" className="shell" style={{ paddingTop: "clamp(3rem,6vw,5rem)", paddingBottom: "clamp(4rem,8vw,6rem)" }}>
      {/* Header */}
      <header className="art-page-header">
        <div className="art-page-copy">
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Reach Out</p>
          <h1 className="heading-1">Let&apos;s Work Together</h1>
          <p>Whether you have a research question, a collaboration idea, or just want to connect — I&apos;d love to hear from you.</p>
        </div>
        <PageArt motif="contact" />
      </header>

      {/* Primary contact actions */}
      <Reveal>
        <div
          className="grid gap-5 md:grid-cols-2"
          style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}
        >
          {/* Email card — primary */}
          <a
            href={`mailto:${profile.email}`}
            className="card group relative flex flex-col justify-between"
            style={{
              background: "var(--accent)",
              borderColor: "var(--accent)",
              color: "var(--bg-elevated)",
              textDecoration: "none",
              minHeight: "14rem",
            }}
          >
            <div>
              <Mail size={28} aria-hidden="true" style={{ opacity: 0.7 }} />
              <p style={{ fontWeight: 700, fontSize: "1.25rem", marginTop: "1.5rem" }}>
                Send an Email
              </p>
              <p style={{ fontSize: "1rem", marginTop: "0.5rem", opacity: 0.85, lineHeight: 1.55 }}>
                The fastest way to reach me. I typically respond within 24 hours.
              </p>
            </div>
            <p
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                marginTop: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                opacity: 0.9,
                transition: "gap 200ms var(--ease-out)",
              }}
              className="group-hover:gap-2.5"
            >
              {profile.email} <ArrowUpRight size={16} aria-hidden="true" />
            </p>
          </a>

          {/* GitHub card */}
          <a
            href={profile.github}
            rel="noreferrer"
            target="_blank"
            className="card card-lift group relative flex flex-col justify-between"
            style={{ textDecoration: "none", minHeight: "14rem" }}
          >
            <div>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={{ width: "28px", height: "28px", color: "var(--ink)" }}
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <p style={{ fontWeight: 700, fontSize: "1.25rem", marginTop: "1.5rem", color: "var(--ink)" }}>
                GitHub
              </p>
              <p style={{ fontSize: "1rem", marginTop: "0.5rem", color: "var(--muted)", lineHeight: 1.55 }}>
                Browse my research code, reproducible pipelines, and open-source contributions.
              </p>
            </div>
            <p
              className="text-link"
              style={{ marginTop: "1.5rem", fontSize: "1rem" }}
            >
              abhishek-official1 <ArrowUpRight size={16} aria-hidden="true" />
            </p>
          </a>
        </div>
      </Reveal>



      {/* What I'm interested in */}
      <Reveal>
        <section style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>What I&apos;m Looking For</p>
          <h2 className="heading-2">Areas of Interest</h2>

          <div
            className="grid gap-5 md:grid-cols-2"
            style={{ marginTop: "clamp(2rem, 4vw, 2.5rem)" }}
          >
            {interests.map((item, i) => (
              <Reveal delay={i * 0.05} key={item.title}>
                <article className="card h-full">
                  <item.icon size={22} aria-hidden="true" style={{ color: "var(--accent)", marginBottom: "1rem" }} />
                  <h3 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--ink)" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "1rem", color: "var(--muted)", marginTop: "0.5rem", lineHeight: 1.65 }}>
                    {item.description}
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
