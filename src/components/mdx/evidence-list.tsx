import { ArrowUpRight, FileSearch } from "lucide-react";

import type { EvidenceLink } from "@/content/research";

export function EvidenceList({ links }: { links: readonly EvidenceLink[] }) {
  if (links.length === 0) {
    return (
      <div
        className="my-7 rounded-xl border border-dashed p-5"
        style={{ borderColor: "var(--line-strong)", background: "var(--bg-subtle)" }}
      >
        <FileSearch size={22} aria-hidden="true" style={{ color: "var(--accent)", marginBottom: "0.75rem" }} />
        <p style={{ fontWeight: 700, color: "var(--ink)" }}>Public evidence will be added here.</p>
        <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.875rem", lineHeight: 1.65 }}>
          Repositories, manuscripts, figures, posters, datasets, or demos have not yet been attached to this public record.
        </p>
      </div>
    );
  }

  return (
    <ul className="my-7 grid gap-3" style={{ listStyle: "none", padding: 0 }}>
      {links.map((link) => (
        <li key={link.url}>
          <a
            className="card flex items-center justify-between gap-4 no-underline"
            href={link.url}
            rel="noreferrer"
            target="_blank"
            style={{ padding: "1rem 1.25rem" }}
          >
            <span>
              <span className="eyebrow" style={{ display: "block" }}>{link.type}</span>
              <span style={{ display: "block", marginTop: "0.25rem", fontWeight: 700, color: "var(--ink)" }}>
                {link.label}
              </span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" style={{ color: "var(--accent)", flexShrink: 0 }} />
          </a>
        </li>
      ))}
    </ul>
  );
}
