"use client";

import type { ResearchItem, ResearchTopic } from "@/content/research";

import { ArchiveSearch, matchesArchiveQuery, updateArchiveParams, useArchiveParams } from "./archive-search";
import { ResearchCard } from "./research-card";

const topics: readonly (ResearchTopic | "All")[] = [
  "All",
  "Genomics",
  "Microbiomics",
  "Medical imaging",
  "Scientific AI",
  "Bioinformatics",
  "Biomedical engineering",
];

export function ResearchFilter({ items }: { items: readonly ResearchItem[] }) {
  const params = useArchiveParams();
  const query = params.get("q") ?? "";
  const requestedTopic = params.get("topic")?.toLowerCase();
  const availableTopics = topics.filter((topic) => topic === "All" || items.some((item) => item.topics.includes(topic)));
  const activeTopic = availableTopics.find((topic) => topic.toLowerCase() === requestedTopic) ?? "All";
  const filtered = items.filter((item) =>
    (activeTopic === "All" || item.topics.includes(activeTopic)) &&
    matchesArchiveQuery(query, [item.title, item.summary, item.status, ...item.topics, ...item.methods]),
  );

  return (
    <div>
      <ArchiveSearch
        label="Search research"
        placeholder="Search by title, topic, or method…"
        query={query}
        onQueryChange={(q) => updateArchiveParams({ q })}
        result={filtered.length ? `Showing ${filtered.length} of ${items.length} research records` : "No research records match these filters."}
        onClear={activeTopic !== "All" || query ? () => updateArchiveParams({ topic: null, q: null }) : undefined}
      >
        <div className="filter-bar" role="group" aria-label="Filter research by topic">
          {availableTopics.map((topic) => (
            <button
              className={`filter-btn${activeTopic === topic ? " filter-btn-active" : ""}`}
              key={topic}
              type="button"
              aria-pressed={activeTopic === topic}
              onClick={() => updateArchiveParams({ topic: topic === "All" ? null : topic })}
            >
              {topic}
            </button>
          ))}
        </div>
      </ArchiveSearch>
      <div className="archive-grid">
        {filtered.map((item) => <ResearchCard item={item} key={item.slug} />)}
      </div>
    </div>
  );
}
