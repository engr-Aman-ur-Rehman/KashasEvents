"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * The page's query string as a tiny external store. Unlike useSearchParams,
 * it doesn't opt the component out of static rendering: the server (and the
 * hydrating client) see "", then the real query. Back/forward fire popstate;
 * our own pushState calls must call notifySearch().
 */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

export const notifySearch = () => listeners.forEach((l) => l());

export function useSearch(): URLSearchParams {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  return useMemo(() => new URLSearchParams(search), [search]);
}
