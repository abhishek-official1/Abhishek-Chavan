import type { Metadata } from "next";

import { PageArt } from "@/components/page-art";
import { ResearchFilter } from "@/components/research-filter";
import { getResearchArchive } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research archive",
  description: "Research experience and manuscripts by Abhishek Chavan.",
};

export default function ResearchPage() {
  return (
    <main id="main-content" className="shell portfolio-page">
      <header className="portfolio-page-header art-page-header">
        <div className="art-page-copy">
          <h1 className="heading-1">Research archive</h1>
          <p>Research experience and manuscripts in genomics, microbiome informatics, and scientific machine learning.</p>
        </div>
        <PageArt motif="research" />
      </header>
      <ResearchFilter items={getResearchArchive()} />
    </main>
  );
}
