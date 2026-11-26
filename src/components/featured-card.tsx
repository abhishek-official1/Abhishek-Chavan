"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useCallback, useState } from "react";

export function FeaturedCard({
  slug,
  title,
  summary,
  status,
  topics,
  primary,
}: {
  slug: string;
  title: string;
  summary: string;
  status: string;
  topics: readonly string[];
  primary?: boolean;
}) {
  const [style, setStyle] = useState({});
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setStyle({
      "--mouse-x": `${x}px`,
      "--mouse-y": `${y}px`,
    });
  }, []);

  return (
    <article
      className={`card card-lift card-3d group relative flex flex-col ${primary ? "h-full" : ""} spotlight-card transition-colors duration-300`}
      style={{
        ...style,
        background: "var(--bg-elevated)",
        borderColor: isHovered ? "rgba(74,227,192,0.3)" : "var(--line)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mb-5 flex flex-wrap items-center gap-3 relative z-10">
        <span className="pill" style={{ background: "var(--accent-soft)", color: "var(--accent)", border: "1px solid rgba(74,227,192,0.2)" }}>{status}</span>
        <span className="meta" style={{ color: "var(--ink-soft)" }}>{topics[0]}</span>
      </div>
      <h3 className={`${primary ? "heading-2" : "heading-3"} relative z-10 text-shadow-sm`}>{title}</h3>
      <p className="muted mt-4 flex-1 leading-relaxed relative z-10" style={{ fontSize: "1rem", color: "var(--ink-soft)" }}>
        {summary}
      </p>
      <div className="mt-6 flex flex-wrap gap-2 relative z-10">
        {topics.map((topic) => (
          <span className="pill" key={topic} style={{ background: "var(--bg-subtle)", border: "1px solid var(--line-strong)" }}>
            {topic}
          </span>
        ))}
      </div>
      <Link href={`/research/${slug}/`} className="absolute inset-0 z-20" aria-label={`View project ${title}`}>
        <span className="sr-only">View project {title}</span>
      </Link>
      <span
        className="text-link mt-6 w-fit relative z-10 font-medium"
        style={{ color: isHovered ? "var(--accent)" : "var(--ink)" }}
      >
        View project <ArrowRight size={15} aria-hidden="true" />
      </span>
    </article>
  );
}
