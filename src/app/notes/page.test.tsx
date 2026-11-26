import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/reveal", () => ({
  Reveal: ({ children, className }: { children: ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
}));

import NotesPage from "./page";

describe("NotesPage", () => {
  it("shows a deliberate empty state when no notes are published", () => {
    render(<NotesPage />);

    expect(
      screen.getByText(/no notes published/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/a future research note/i)).not.toBeInTheDocument();
  });
});
