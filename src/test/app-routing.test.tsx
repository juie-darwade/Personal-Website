import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/projects", "/articles"])("matches the %s content page", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.pathname).toBe(path);
  });

  it("has a concrete not-found route for static hosting", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/404");

    expect(matches.at(-1)?.routeId).toBe("/404");
  });

  it("matches Markdown article slugs with the article detail route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/articles/testing-markdown");

    expect(matches.at(-1)?.routeId).toBe("/articles_/$slug");
    expect(matches.at(-1)?.params).toEqual({ slug: "testing-markdown" });
  });
});
