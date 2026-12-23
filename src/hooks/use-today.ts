"use client";

import { useMemo, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const clientDay = () => new Date().toDateString();
const serverDay = () => "";

/**
 * Today's date in the visitor's browser. Null while the page is prerendered,
 * so a month name is never frozen at build time.
 */
export function useToday(): Date | null {
  const day = useSyncExternalStore(subscribe, clientDay, serverDay);
  return useMemo(() => (day ? new Date(day) : null), [day]);
}
