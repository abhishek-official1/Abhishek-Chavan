import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { profile } from "@/content/profile";
import CredentialsPage from "./page";

describe("Education", () => {
  it("shows degree facts, official institute links, and relevant coursework", () => {
    render(<CredentialsPage />);

    const degree = screen.getByRole("region", { name: profile.education.degree });
    expect(within(degree).getByText(profile.education.cgpa)).toBeVisible();
    expect(within(degree).getByText(String(profile.education.expectedYear))).toBeVisible();
    expect(screen.getByRole("link", { name: "Institute website" })).toHaveAttribute("href", "https://vit.edu.in/");
    expect(screen.getByRole("link", { name: "Biomedical Engineering department" })).toHaveAttribute("href", "https://vit.edu.in/biomedical-engineering/");
    const coursework = screen.getByRole("region", { name: "Relevant coursework" });
    expect(within(coursework).getAllByRole("listitem")).toHaveLength(profile.education.coursework.length);
  });
});
