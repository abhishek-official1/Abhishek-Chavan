import { describe, expect, it } from "vitest";

import { withBasePath } from "./paths";

describe("withBasePath", () => {
  it("prefixes local assets for a repository Pages site", () => {
    expect(withBasePath("/projects/figure.webp", "/portfolio")).toBe(
      "/portfolio/projects/figure.webp",
    );
  });

  it("leaves root deployments and external URLs unchanged", () => {
    expect(withBasePath("/icon.svg", "")).toBe("/icon.svg");
    expect(withBasePath("https://example.org/evidence", "/portfolio")).toBe(
      "https://example.org/evidence",
    );
  });
});
