import { describe, expect, it } from "vite-plus/test";
import {
  addRecentSearch,
  normalizeRecentSearchQuery,
  parseRecentSearches,
  RECENT_SEARCHES_LIMIT,
} from "./recent-searches";

describe("normalizeRecentSearchQuery", () => {
  it("trims whitespace and collapses repeated whitespace", () => {
    expect(normalizeRecentSearchQuery("  fix   the\n\tdrawer  ")).toBe(
      "fix the drawer",
    );
  });
});

describe("addRecentSearch", () => {
  it("adds a normalized query to the front", () => {
    expect(addRecentSearch(["older search"], "  newer   search  ")).toEqual([
      "newer search",
      "older search",
    ]);
  });

  it("moves an existing query to the front without duplicating it", () => {
    expect(
      addRecentSearch(["first search", "second search"], "second search"),
    ).toEqual(["second search", "first search"]);
  });

  it("deduplicates queries case-insensitively", () => {
    expect(addRecentSearch(["Fix Drawer"], "fix drawer")).toEqual([
      "fix drawer",
    ]);
  });

  it("ignores queries shorter than three characters", () => {
    expect(addRecentSearch(["existing search"], "ab")).toEqual([
      "existing search",
    ]);
  });

  it("keeps only the most recent searches", () => {
    const result = Array.from({ length: RECENT_SEARCHES_LIMIT + 2 }).reduce(
      (searches: string[], _, index) =>
        addRecentSearch(searches, `search ${index}`),
      [],
    );

    expect(result).toHaveLength(RECENT_SEARCHES_LIMIT);
    expect(result[0]).toBe(`search ${RECENT_SEARCHES_LIMIT + 1}`);
  });
});

describe("parseRecentSearches", () => {
  it("returns an empty list for missing or invalid stored values", () => {
    expect(parseRecentSearches(null)).toEqual([]);
    expect(parseRecentSearches("not json")).toEqual([]);
    expect(parseRecentSearches(JSON.stringify({ query: "task" }))).toEqual([]);
  });

  it("normalizes, deduplicates, and filters stored queries", () => {
    expect(
      parseRecentSearches(
        JSON.stringify([
          "  Fix   drawer ",
          "ab",
          42,
          "fix drawer",
          "another search",
        ]),
      ),
    ).toEqual(["Fix drawer", "another search"]);
  });
});
