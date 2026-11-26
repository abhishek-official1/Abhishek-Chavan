import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/reveal", () => ({
  Reveal: ({ children, className }: { children: ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
}));

vi.mock("@/components/text-reveal", () => ({
  TextReveal: ({ children, className }: { children: string; className?: string }) => (
    <span className={className}>{children}</span>
  ),
}));

import ContactPage from "./page";

describe("ContactPage", () => {
  it("offers professional contact without exposing a phone number", () => {
    render(<ContactPage />);

    expect(screen.getByRole("link", { name: /send an email/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:/),
    );
    expect(document.body).not.toHaveTextContent(/\b(?:\+?91[\s-]?)?[6-9]\d{9}\b/);
  });

  it("presents the page heading and areas of interest", () => {
    render(<ContactPage />);

    expect(screen.getByRole("heading", { name: /work together/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /research collaborations/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /graduate opportunities/i })).toBeInTheDocument();
  });
});
