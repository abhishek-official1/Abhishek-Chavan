import { describe, expect, it } from "vitest";

import { getPublishedResearch } from "@/lib/content";
import { getResearchStaticParams } from "@/lib/research-routes";

describe("research detail routes", () => {
  it("generates every published research slug", () => {
    expect(getResearchStaticParams()).toEqual(
      getPublishedResearch().map(({ slug }) => ({ slug })),
    );
  });
});
