import { render, screen } from "@testing-library/react";
import type { ComponentProps, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { Reveal } from "./reveal";

vi.mock("motion/react", () => ({
  motion: {
    div: ({
      children,
      className,
    }: ComponentProps<"div"> & {
      children: ReactNode;
      initial?: unknown;
      whileInView?: unknown;
      viewport?: unknown;
      transition?: unknown;
    }) => <div className={className}>{children}</div>,
  },
  useReducedMotion: () => true,
}));

describe("Reveal", () => {
  it("keeps its content in the accessible document", () => {
    render(
      <Reveal>
        <h2>Selected work</h2>
      </Reveal>,
    );

    expect(screen.getByRole("heading", { name: "Selected work" })).toBeVisible();
  });

  it("renders children visibly with reduced motion", () => {
    render(<Reveal delay={0.1}>Methods</Reveal>);

    expect(screen.getByText("Methods")).toBeVisible();
  });
});
