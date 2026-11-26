import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { getPublishedResearch } from "@/lib/content";
import { ResearchFilter } from "./research-filter";

describe("ResearchFilter", () => {
  it("filters research by topic and restores the complete archive", async () => {
    const user = userEvent.setup();
    render(<ResearchFilter items={getPublishedResearch()} />);

    await user.click(screen.getByRole("button", { name: "Genomics" }));

    expect(screen.getByRole("heading", { name: /federated learning framework/i })).toBeVisible();
    expect(screen.queryByText(/ecg image digitization/i)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Genomics" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "All" }));

    expect(screen.getByText(/ecg image digitization/i)).toBeVisible();
  });

  it("combines shareable keyword search with the topic filter and can reset both", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/research/?topic=Medical+imaging&q=PTB-XL");

    try {
      render(<ResearchFilter items={getPublishedResearch()} />);
      const search = screen.getByRole("searchbox", { name: "Search research" });

      expect(search).toHaveValue("PTB-XL");
      expect(screen.getByText(/ecg image digitization/i)).toBeVisible();
      expect(screen.queryByRole("heading", { name: /federated learning framework/i })).not.toBeInTheDocument();

      await user.clear(search);
      await user.type(search, "Random Forest");
      expect(screen.getByText(/no research records match/i)).toBeVisible();
      expect(new URLSearchParams(window.location.search).get("q")).toBe("Random Forest");

      await user.click(screen.getByRole("button", { name: "Clear filters" }));
      expect(search).toHaveValue("");
      expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("heading", { name: /federated learning framework/i })).toBeVisible();
      expect(window.location.search).toBe("");
    } finally {
      window.history.replaceState(null, "", "/");
    }
  });
});
