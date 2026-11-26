import Link from "next/link";

import { HeroArt } from "@/components/hero-art";
import { ResearchCard } from "@/components/research-card";
import { experienceItems } from "@/content/experience";
import { profile } from "@/content/profile";
import { getProjectCaseStudies, getResearchArchive } from "@/lib/content";

export default function Home() {
  const featured = getResearchArchive().filter((item) => item.featured);
  const projects = getProjectCaseStudies().slice(0, 2);

  return (
    <main id="main-content">
      <section className="shell home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="home-discipline">Biomedical engineering · Computational biology</p>
          <h1 id="home-title">{profile.name}</h1>
          <p className="home-intro">{profile.intro}</p>
          <div className="home-actions">
            <Link className="btn" href="/research/">View research</Link>
            <Link className="btn btn-outline" href="/about/">About</Link>
          </div>
          <p className="meta home-affiliation">{profile.education.institution} · {profile.location}</p>
        </div>
        <HeroArt />
      </section>

      <section className="shell home-section" aria-labelledby="selected-research">
        <header className="home-section-header">
          <h2 id="selected-research">Selected research</h2>
          <Link className="text-link" href="/research/">Research archive</Link>
        </header>
        <div className="home-projects">
          {featured.map((item) => <ResearchCard item={item} key={item.slug} featured />)}
        </div>
      </section>

      <section className="shell home-section" aria-labelledby="projects-home">
        <header className="home-section-header">
          <h2 id="projects-home">Projects</h2>
          <Link className="text-link" href="/projects/">All projects</Link>
        </header>
        <div className="archive-grid">
          {projects.map((item) => <ResearchCard key={item.slug} item={item} featured />)}
        </div>
      </section>

      <section className="shell home-section" aria-labelledby="experience-home">
        <header className="home-section-header">
          <h2 id="experience-home">Experience</h2>
          <Link className="text-link" href="/experience/">Full experience</Link>
        </header>
        <ul className="home-experience">
          {experienceItems.map((item) => (
            <li key={item.slug}>
              <div>
                <p className="home-role">{item.role}</p>
                <h3><Link href={`/experience/#${item.slug}`}>{item.organization}</Link></h3>
              </div>
              <p className="home-experience-summary">{item.summary}</p>
              <p className="meta home-experience-date">{item.period}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell home-section home-education" aria-labelledby="education-home">
        <div>
          <h2 id="education-home">Education</h2>
          <p className="home-degree">{profile.education.degree}</p>
          <p className="meta">{profile.education.institution} · Expected {profile.education.expectedYear}</p>
        </div>
        <Link className="text-link" href="/credentials/">Education and credentials</Link>
      </section>
    </main>
  );
}
