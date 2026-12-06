import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArticleList } from "@/components/ArticleList";

describe("ArticleList", () => {
  it("renders an intentional empty state when no articles are published", () => {
    render(<ArticleList items={[]} />);
    expect(screen.getByRole("heading", { name: "No articles published yet" })).toBeInTheDocument();
    expect(
      screen.getByText("New writing will appear here as soon as it is published."),
    ).toBeInTheDocument();
  });
});
