import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OpportunitiesPage from "./page";

describe("Opportunities Page", () => {
  it("renders the Pioneer Group flyer, message, all 6 role headings, and Very high priorities", () => {
    render(<OpportunitiesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Join HUNEZ: Build Your Future While Building a Sustainable World/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByAltText(/Join Our Pioneer Group - HUNEZ volunteer hiring flyer/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Do not just prepare for the future\. Be part of building it\./i),
    ).toBeInTheDocument();

    expect(screen.queryByRole("table")).not.toBeInTheDocument();

    expect(screen.getAllByText("Very high")).toHaveLength(6);

    expect(
      screen.getByRole("heading", {
        name: /Project Development and Grant Writing/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Artificial Intelligence and Machine Learning/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Software and Application Development/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Data Science and Analytics/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Carbon Accounting and Net Zero Research/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Human Resources/i }),
    ).toBeInTheDocument();
  });

  it("keeps the Pioneer Group message minimized by default and expands on click", () => {
    render(<OpportunitiesPage />);

    expect(
      screen.queryByText(/Volunteering with/i),
    ).not.toBeInTheDocument();

    const readMoreButton = screen.getByRole("button", {
      name: /Read Full Message/i,
    });
    fireEvent.click(readMoreButton);

    expect(
      screen.getByText(/more than an opportunity to contribute your time/i),
    ).toBeInTheDocument();
  });

  it("keeps detailed role cards minimized by default and expands on click", () => {
    render(<OpportunitiesPage />);

    expect(
      screen.queryByText(/Key Responsibilities/i),
    ).not.toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", {
      name: /View Details/i,
    });
    expect(detailButtons).toHaveLength(6);

    fireEvent.click(detailButtons[5]);

    expect(screen.getByText(/Key Responsibilities/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Email Directly/i }),
    ).toBeInTheDocument();
  });

  it("includes direct application links for all 6 volunteer roles", () => {
    render(<OpportunitiesPage />);

    const applyLinks = screen.getAllByRole("link", {
      name: /^Apply →$/i,
    });
    expect(applyLinks).toHaveLength(6);
    expect(applyLinks[0]).toHaveAttribute(
      "href",
      "/contact?intent=volunteer&topic=Project%20Development%20and%20Grant%20Writing",
    );
    expect(applyLinks[5]).toHaveAttribute(
      "href",
      "/contact?intent=volunteer&topic=Human%20Resources",
    );
  });
});
