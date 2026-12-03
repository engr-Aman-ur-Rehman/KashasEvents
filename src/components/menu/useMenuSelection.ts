"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { menu } from "@/data/menu";
import { findItem, toggle as toggleRule, type ToggleResult } from "@/lib/menu-selection";
import { shortlistStore } from "@/lib/shortlist-store";

/**
 * The Menu Builder's state: the saved selection plus what to tell the guest.
 * All the rules live in lib/menu-selection.ts; this only wires them to storage.
 */
export function useMenuSelection() {
  const selection = useSyncExternalStore(
    shortlistStore.subscribe,
    shortlistStore.getSnapshot,
    shortlistStore.getServerSnapshot,
  );
  /** For the polite live region. A trailing space flips so a repeated message is still read out. */
  const [announcement, setAnnouncement] = useState("");
  /** The friendly "that's your three starters" note, shown in its course. */
  const [notice, setNotice] = useState<{ courseId: string; message: string } | null>(null);
  /** Increments on every add, to replay the count's pulse. */
  const [pulse, setPulse] = useState(0);

  const say = useCallback((message: string) => {
    setAnnouncement((prev) => (prev === message ? `${message} ` : message));
  }, []);

  const toggle = useCallback(
    (id: string): ToggleResult => {
      const result = toggleRule(menu, shortlistStore.getSnapshot(), id);
      if (result.outcome !== "blocked") shortlistStore.set(result.selection);
      if (result.outcome === "added") setPulse((n) => n + 1);
      const courseId = findItem(menu, id)?.course.id;
      setNotice(result.outcome === "blocked" && courseId ? { courseId, message: result.message } : null);
      say(result.message);
      return result;
    },
    [say],
  );

  const clear = useCallback(() => {
    shortlistStore.set([]);
    setNotice(null);
    say("Your menu has been cleared.");
  }, [say]);

  return { selection, toggle, clear, announcement, notice, pulse };
}
