import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DnaCanvas } from "./dna-canvas";

vi.mock("next/dynamic", () => ({
  default: () => () => null,
}));

describe("DnaCanvas", () => {
  it("renders an accessible static molecular fallback", () => {
    render(<DnaCanvas />);

    expect(
      screen.getByRole("img", { name: /stylized dna double helix/i }),
    ).toBeInTheDocument();
  });
});
