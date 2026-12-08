"use client";

import { useSyncExternalStore } from "react";

const subscribe = (): (() => void) => () => {};

/** Mengembalikan `true` hanya setelah komponen berjalan di browser (aman untuk portal). */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
