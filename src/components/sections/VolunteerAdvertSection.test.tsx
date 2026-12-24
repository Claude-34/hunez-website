import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VolunteerAdvertSection } from "./VolunteerAdvertSection";

describe("VolunteerAdvertSection", () => {
  it("renders the advert banner and links to both volunteer roles", () => {
    render(<VolunteerAdvertSection />);

    expect(
      screen.getByRole("heading", {
        name: /We're Hiring Volunteers to Join Our Mission/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /View Full Advert & Apply/i }),
    ).toHaveAttribute("href", "/opportunities");

    expect(
      screen.getByRole("link", { name: /Project Writing Volunteer/i }),
    ).toHaveAttribute("href", "/opportunities#project-writing");

    expect(
      screen.getByRole("link", { name: /AI Model Development Volunteer/i }),
    ).toHaveAttribute("href", "/opportunities#ai-model-development");
  });
});

