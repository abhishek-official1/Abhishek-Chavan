import { describe, expect, it } from "vitest";

import { researchItems } from "@/content/research";
import { getPublishedResearch, validateResearch } from "./content";

describe("research content", () => {
  it("returns only published records", () => {
    const published = getPublishedResearch();

    expect(published).toHaveLength(5);
    expect(published.every((item) => item.published)).toBe(true);
    expect(published.map((item) => item.slug)).toContain(
      "federated-cancer-gene-panels",
    );
  });

  it("rejects duplicate slugs", () => {
    expect(() =>
      validateResearch([
        { slug: "same", title: "One", published: true },
        { slug: "same", title: "Two", published: true },
      ]),
    ).toThrow(/duplicate research slug: same/i);
  });

  it("rejects slugs that cannot form stable static routes", () => {
    expect(() =>
      validateResearch([
        { slug: "Not A Route", title: "Invalid", published: true },
      ]),
    ).toThrow(/invalid research slug/i);
  });

  it("validates the supplied resume-derived records", () => {
    expect(validateResearch(researchItems)).toBe(researchItems);
  });
});
