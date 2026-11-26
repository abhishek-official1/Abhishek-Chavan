import { ArrowRight, BookOpenText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageArt } from "@/components/page-art";
import { Reveal } from "@/components/reveal";
import { getPublishedNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research notes",
  description: "Methods notes, literature reflections, and project updates by Abhishek Chavan.",
};

export default function NotesPage() {
  const notes = getPublishedNotes();

  return (
    <main id="main-content" className="shell" style={{ paddingTop: "clamp(3rem,6vw,5rem)", paddingBottom: "clamp(4rem,8vw,6rem)" }}>
      <header className="art-page-header" style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}>
        <div className="art-page-copy">
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Methods / Literature / Project Updates</p>
          <h1 className="heading-1">Research Notes</h1>
          <p>Methods, reading notes, and project updates.</p>
        </div>
        <PageArt motif="notes" />
      </header>

      {notes.length === 0 ? (
        <Reveal>
          <section
            className="card grid place-items-center text-center"
            style={{ minHeight: "16rem", padding: "3rem" }}
          >
            <div>
              <BookOpenText
                size={32}
                aria-hidden="true"
                style={{ color: "var(--accent)", marginInline: "auto", marginBottom: "1.25rem" }}
              />
              <h2 className="heading-3">No notes published yet</h2>
              <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.9375rem", maxWidth: "24rem" }}>
                This section will hold methods and project notes as research progresses.
              </p>
            </div>
          </section>
        </Reveal>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {notes.map((note, i) => (
            <Reveal delay={i * 0.05} key={note.slug}>
              <article className="card">
                <time className="eyebrow">{note.date}</time>
                <h2 className="heading-3" style={{ marginTop: "0.75rem" }}>
                  {note.title}
                </h2>
                <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                  {note.excerpt}
                </p>
                <Link className="text-link" href={`/notes/${note.slug}/`} style={{ marginTop: "1rem", display: "inline-flex" }}>
                  Read note <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </main>
  );
}
