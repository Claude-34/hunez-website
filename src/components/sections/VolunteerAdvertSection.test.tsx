import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VolunteerAdvertSection } from "./VolunteerAdvertSection";

describe("VolunteerAdvertSection", () => {
  it("renders the flyer, Pioneer Group headline, and links to all 6 volunteer areas", () => {
    render(<VolunteerAdvertSection />);

    expect(
      screen.getByRole("heading", {
        name: /Join HUNEZ: Build Your Future While Building a Sustainable World/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByAltText(/Join Our Pioneer Group - HUNEZ volunteer hiring flyer/i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /View Full Advert & Apply/i }),
    ).toHaveAttribute("href", "/opportunities");

    expect(
      screen.getByRole("link", {
        name: /Project Development and Grant Writing/i,
      }),
    ).toHaveAttribute(
      "href",
      "/opportunities#project-development-and-grant-writing",
    );
    expect(
      screen.getByRole("link", {
        name: /Artificial Intelligence and Machine Learning/i,
      }),
    ).toHaveAttribute(
      "href",
      "/opportunities#artificial-intelligence-and-machine-learning",
    );
    expect(
      screen.getByRole("link", {
        name: /Software and Application Development/i,
      }),
    ).toHaveAttribute(
      "href",
      "/opportunities#software-and-application-development",
    );
    expect(
      screen.getByRole("link", { name: /Data Science and Analytics/i }),
    ).toHaveAttribute("href", "/opportunities#data-science-and-analytics");
    expect(
      screen.getByRole("link", {
        name: /Carbon Accounting and Net Zero Research/i,
      }),
    ).toHaveAttribute(
      "href",
      "/opportunities#carbon-accounting-and-net-zero-research",
    );
    expect(
      screen.getByRole("link", { name: /Human Resources/i }),
    ).toHaveAttribute("href", "/opportunities#human-resources");
  });
});
