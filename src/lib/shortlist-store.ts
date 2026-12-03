import { menu } from "@/data/menu";
import { sanitize } from "./menu-selection";

/**
 * The menu shortlist, kept in localStorage so it survives reloads and can be
 * picked up by /enquire. A tiny external store for useSyncExternalStore:
 * the server (and first client render) sees an empty list, then the saved one.
 * Storage can throw (private mode, quota, disabled), so every access is guarded.
 */
const KEY = "kashas-events:menu-shortlist";
const EMPTY: string[] = [];

let current: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? sanitize(menu, JSON.parse(raw)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY) return;
  current = read(); // another tab changed it
  listeners.forEach((l) => l());
}

export const shortlistStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): string[] {
    if (current === null) current = read();
    return current;
  },
  getServerSnapshot(): string[] {
    return EMPTY;
  },
  set(next: string[]) {
    current = next.length ? next : EMPTY;
    try {
      if (next.length) window.localStorage.setItem(KEY, JSON.stringify(next));
      else window.localStorage.removeItem(KEY);
    } catch {
      // Not saved, but the page still works for this visit.
    }
    listeners.forEach((l) => l());
  },
};
