import { render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

vi.mock("@/components/hero-name", () => ({
  HeroName: ({ words, className }: { words: string[]; className?: string }) => (
    <h1 className={className} aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <span key={i}>{w}</span>
      ))}
    </h1>
  ),
}));

vi.mock("@/components/reveal", () => ({
  Reveal: ({ children, className }: { children: ReactNode; className?: string }) => (
    <div className={className} data-reveal="">
      {children}
    </div>
  ),
}));

vi.mock("@/components/text-reveal", () => ({
  TextReveal: ({ children, className }: { children: string; className?: string }) => (
    <span className={className}>{children}</span>
  ),
}));

vi.mock("@/components/hero-scene", () => ({
  HeroScene: () => <div data-testid="hero-scene-mock" />,
}));

describe("Home", () => {
  it("introduces Abhishek and points directly to his work", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: "Abhishek Chavan" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /view research/i }),
    ).toHaveAttribute("href", "/research");
    expect(screen.getAllByRole("link", { name: "About" })[0]).toHaveAttribute(
      "href",
      "/about",
    );
  });

  it("gives featured research and project case studies their own sections", () => {
    render(<Home />);

    const research = within(screen.getByRole("region", { name: "Selected research" }));
    const projects = within(screen.getByRole("region", { name: "Projects" }));
    expect(research.getByRole("heading", { name: /federated learning framework/i })).toBeInTheDocument();
    expect(projects.getByRole("heading", { name: /ecg image digitization/i })).toBeInTheDocument();
    expect(projects.getByRole("heading", { name: /proteinstellar/i })).toBeInTheDocument();
  });
});
