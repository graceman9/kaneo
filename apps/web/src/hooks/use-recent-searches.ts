import { useCallback, useEffect, useState } from "react";
import {
  addRecentSearch as addRecentSearchToList,
  parseRecentSearches,
} from "@/lib/recent-searches";

const RECENT_SEARCHES_STORAGE_PREFIX = "kaneo:recent-searches";

function getRecentSearchesStorageKey(userId: string) {
  return `${RECENT_SEARCHES_STORAGE_PREFIX}:${userId}`;
}

export function useRecentSearches(userId: string | null | undefined) {
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    if (!userId) {
      setRecentSearches([]);
      return;
    }

    setRecentSearches(
      parseRecentSearches(
        window.localStorage.getItem(getRecentSearchesStorageKey(userId)),
      ),
    );
  }, [userId]);

  const addRecentSearch = useCallback(
    (query: string) => {
      if (!userId) {
        return;
      }

      setRecentSearches((currentSearches) => {
        const nextSearches = addRecentSearchToList(currentSearches, query);

        try {
          window.localStorage.setItem(
            getRecentSearchesStorageKey(userId),
            JSON.stringify(nextSearches),
          );
        } catch {}

        return nextSearches;
      });
    },
    [userId],
  );

  return { recentSearches, addRecentSearch };
}
