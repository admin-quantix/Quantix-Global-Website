"use client";

import { useSyncExternalStore } from "react";

/** The year the static HTML was built: shown before JavaScript runs, and to crawlers. */
const BUILD_YEAR = new Date().getFullYear();

const subscribe = () => () => {};

/**
 * The current year, read from the visitor's clock. The site is a static export, so a year computed
 * at build time would stay stale until the next deploy; this swaps in the live year after hydration.
 */
export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR
  );
  return <>{year}</>;
}
