import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("provides the primary academic portfolio routes", () => {
    render(<SiteHeader />);

    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Research" })).toHaveAttribute(
      "href",
      "/research",
    );
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "href",
      "/experience",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("links the name to the home page", () => {
    render(<SiteHeader />);

    expect(
      screen.getByRole("link", { name: /abhishek chavan/i }),
    ).toHaveAttribute("href", "/");
  });

  it("lists CV immediately after Contact", () => {
    render(<SiteHeader />);
    const contact = screen.getByRole("link", { name: "Contact" });
    const cv = screen.getByRole("link", { name: "CV" });
    expect(contact.parentElement?.nextElementSibling).toBe(cv.parentElement);
    expect(cv.getAttribute("href")).toMatch(/^\/cv\/?$/);
  });
});
