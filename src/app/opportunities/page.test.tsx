import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OpportunitiesPage from "./page";

describe("Opportunities Page", () => {
  it("renders the volunteer recruitment heading and both open roles", () => {
    render(<OpportunitiesPage />);

    expect(
      screen.getByRole("heading", {
        name: /Volunteer With HUNEZ/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Project Writing Volunteer/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /AI Model Development Volunteer/i }),
    ).toBeInTheDocument();
  });

  it("includes direct application links for each volunteer role", () => {
    render(<OpportunitiesPage />);

    const applyLinks = screen.getAllByRole("link", {
      name: /Apply for This Role/i,
    });
    expect(applyLinks).toHaveLength(2);
    expect(applyLinks[0]).toHaveAttribute(
      "href",
      "/contact?intent=volunteer&topic=Project%20Writing%20Volunteer",
    );
    expect(applyLinks[1]).toHaveAttribute(
      "href",
      "/contact?intent=volunteer&topic=AI%20Model%20Development%20Volunteer",
    );
  });
});

