export const RECENT_SEARCHES_LIMIT = 6;
export const MAX_RECENT_SEARCH_LENGTH = 120;
export const MIN_RECENT_SEARCH_LENGTH = 3;

export function normalizeRecentSearchQuery(query: string) {
  return query
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_RECENT_SEARCH_LENGTH)
    .trim();
}

export function addRecentSearch(recentSearches: string[], query: string) {
  const normalizedQuery = normalizeRecentSearchQuery(query);

  if (normalizedQuery.length < MIN_RECENT_SEARCH_LENGTH) {
    return recentSearches;
  }

  return [
    normalizedQuery,
    ...recentSearches.filter(
      (search) => search.toLowerCase() !== normalizedQuery.toLowerCase(),
    ),
  ].slice(0, RECENT_SEARCHES_LIMIT);
}

export function parseRecentSearches(value: string | null) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    const searches: string[] = [];

    for (const item of parsed) {
      if (typeof item !== "string") {
        continue;
      }

      const normalizedItem = normalizeRecentSearchQuery(item);

      if (
        normalizedItem.length < MIN_RECENT_SEARCH_LENGTH ||
        searches.some(
          (search) => search.toLowerCase() === normalizedItem.toLowerCase(),
        )
      ) {
        continue;
      }

      searches.push(normalizedItem);
    }

    return searches.slice(0, RECENT_SEARCHES_LIMIT);
  } catch {
    return [];
  }
}
